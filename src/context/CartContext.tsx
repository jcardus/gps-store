"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  PRODUCT_MODELS,
  REGION_OPTIONS,
  getModelKits,
  getModelPlans,
  getVolumeDiscountRate,
  type KitOption,
  type ModelId,
  type PlanOption,
  type RegionOption,
} from "@/data/product";

export interface CartItem {
  id: string;
  modelId: ModelId;
  kitId: KitOption["id"];
  planId: PlanOption["id"];
  regionId: RegionOption["id"];
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "id">) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalUnits: number;
  hardwareSubtotal: number;
  volumeDiscountRate: number;
  volumeDiscountAmount: number;
  hardwareTotal: number;
  monthlyTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "kestrel_gps_cart_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          // Backwards-compatible normalization for carts created before S1
          const normalized: CartItem[] = parsed.map((raw) => ({
            ...raw,
            modelId: raw.modelId === "s1" ? "s1" : "v1",
          }));
          setItems(normalized);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (incoming: Omit<CartItem, "id">) => {
    const id = `${incoming.modelId}-${incoming.kitId}-${incoming.planId}-${incoming.regionId}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + incoming.quantity } : i
        );
      }
      return [...prev, { ...incoming, id }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity } : i))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = () => setItems([]);

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const hardwareSubtotal = items.reduce((sum, item) => {
    const kits = getModelKits(item.modelId);
    const kit = kits.find((k) => k.id === item.kitId);
    return sum + (kit?.price ?? 0) * item.quantity;
  }, 0);

  const volumeDiscountRate = getVolumeDiscountRate(totalUnits);
  const volumeDiscountAmount =
    Math.round(hardwareSubtotal * volumeDiscountRate * 100) / 100;
  const hardwareTotal = Math.max(0, hardwareSubtotal - volumeDiscountAmount);

  const monthlyTotal = items.reduce((sum, item) => {
    const plans = getModelPlans(item.modelId);
    const plan = plans.find((p) => p.id === item.planId);
    return sum + (plan?.monthlyPrice ?? 0) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalUnits,
        hardwareSubtotal,
        volumeDiscountRate,
        volumeDiscountAmount,
        hardwareTotal,
        monthlyTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function getCartItemDetails(item: CartItem) {
  const model = PRODUCT_MODELS[item.modelId] ?? PRODUCT_MODELS.v1;
  const kits = getModelKits(model.id);
  const plans = getModelPlans(model.id);
  const kit = kits.find((k) => k.id === item.kitId) ?? kits[0];
  const plan = plans.find((p) => p.id === item.planId) ?? plans[0];
  const region =
    REGION_OPTIONS.find((r) => r.id === item.regionId) ?? REGION_OPTIONS[0];
  return { model, kit, plan, region };
}
