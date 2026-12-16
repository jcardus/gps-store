"use client";

import { useState } from "react";
import {
  X,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Lock,
} from "lucide-react";
import { useCart, getCartItemDetails } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    hardwareSubtotal,
    volumeDiscountRate,
    volumeDiscountAmount,
    hardwareTotal,
    monthlyTotal,
  } = useCart();
  const { t } = useLanguage();
  const ct = t.cart;
  const cfg = t.configurator;

  const [step, setStep] = useState<"cart" | "checkout" | "confirmed">("cart");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  if (!isOpen) return null;

  const shippingCost = hardwareTotal === 0 || hardwareTotal >= 120 ? 0 : 9;
  const grandTotal = hardwareTotal + shippingCost;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(`KST-${randomCode}`);
    clearCart();
    setStep("confirmed");
  };

  const handleClose = () => {
    closeCart();
    if (step === "confirmed") {
      setTimeout(() => setStep("cart"), 200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0E1117] text-zinc-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-emerald-400" />
            <h2 className="text-base font-semibold text-white">
              {step === "cart" && ct.titleCart}
              {step === "checkout" && ct.titleCheckout}
              {step === "confirmed" && ct.titleConfirmed}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={ct.closeAria}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === "confirmed" ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">
                {ct.thankYou(customerName || ct.defaultCustomer)}
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                {ct.confirmedSubtitle}{" "}
                <span className="text-zinc-200">{customerEmail}</span>.
              </p>
              <div className="mt-6 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left font-mono text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>{ct.orderIdLabel}</span>
                  <span className="text-emerald-400 font-semibold">
                    {orderNumber}
                  </span>
                </div>
                <div className="mt-2 flex justify-between text-zinc-400">
                  <span>{ct.dispatchLabel}</span>
                  <span className="text-zinc-200">{ct.dispatchValue}</span>
                </div>
              </div>
              <p className="mt-4 text-xs text-zinc-500">{ct.demoNote}</p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-8 w-full rounded-full bg-white py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition cursor-pointer"
              >
                {ct.continueExploring}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-500">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <p className="mt-4 text-sm font-medium text-white">
                {ct.emptyTitle}
              </p>
              <p className="mt-1 text-xs text-zinc-400">{ct.emptySubtitle}</p>
              <a
                href="#shop"
                onClick={handleClose}
                className="mt-6 rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-300 transition"
              >
                {ct.emptyCta}
              </a>
            </div>
          ) : step === "cart" ? (
            <div className="space-y-4">
              {items.map((item) => {
                const { model, kit, plan } = getCartItemDetails(item);
                const kitCopy = cfg.kitsByModel[item.modelId][item.kitId];
                const regionCopy = cfg.regions[item.regionId];
                const planCopy = cfg.plansByModel[item.modelId][item.planId];
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-white">
                            {model.name} — {kitCopy.name}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs text-zinc-400">
                          {model.requiresCellularRegion
                            ? regionCopy.label
                            : cfg.globalMarineSummary}{" "}
                          • {planCopy.name}
                        </p>
                        {plan.monthlyPrice > 0 && (
                          <p className="mt-1 font-mono text-[11px] text-emerald-400">
                            {ct.perUnitMonth(plan.monthlyPrice)}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={ct.removeAria}
                        className="text-zinc-500 hover:text-red-400 transition cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-white/10 bg-black/30">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-2 text-zinc-400 hover:text-white cursor-pointer"
                          aria-label={ct.decreaseAria}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-2 text-zinc-400 hover:text-white cursor-pointer"
                          aria-label={ct.increaseAria}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-semibold text-white">
                        ${(kit.price * item.quantity).toFixed(2).replace(/\.00$/, "")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  {ct.fullNameLabel}
                </label>
                <input
                  required
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={ct.fullNamePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  {ct.emailLabel}
                </label>
                <input
                  required
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder={ct.emailPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-300">
                  {ct.addressLabel}
                </label>
                <textarea
                  required
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder={ct.addressPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400 focus:outline-none"
                />
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-xs text-zinc-400">
                <div className="flex items-center gap-2 font-medium text-zinc-200">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  {ct.previewTitle}
                </div>
                <p className="mt-1">{ct.previewNote}</p>
              </div>
            </form>
          )}
        </div>

        {/* Footer totals & action */}
        {items.length > 0 && step !== "confirmed" && (
          <div className="border-t border-white/10 bg-[#0B0E13] px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-zinc-400">
                <span>{ct.subtotalLabel}</span>
                <span className="font-mono text-zinc-200">
                  ${hardwareSubtotal.toFixed(2)}
                </span>
              </div>
              {volumeDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>
                    {ct.fleetDiscountLabel(Math.round(volumeDiscountRate * 100))}
                  </span>
                  <span className="font-mono">
                    -${volumeDiscountAmount.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>{ct.shippingLabel}</span>
                <span className="font-mono text-emerald-400">
                  {shippingCost === 0
                    ? ct.freeLabel
                    : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-sm font-semibold text-white">
                <span>{ct.dueTodayLabel}</span>
                <span className="font-mono">${grandTotal.toFixed(2)}</span>
              </div>
              {monthlyTotal > 0 && (
                <div className="flex justify-between text-[11px] text-zinc-400">
                  <span>{ct.optionalRecurringLabel}</span>
                  <span className="font-mono">${monthlyTotal}/mo</span>
                </div>
              )}
            </div>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 cursor-pointer"
              >
                {ct.proceedCheckout}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep("cart")}
                  className="rounded-full border border-white/15 px-4 py-3 text-xs font-semibold text-zinc-300 hover:bg-white/5 cursor-pointer"
                >
                  {ct.back}
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 rounded-full bg-emerald-400 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 cursor-pointer"
                >
                  {ct.placeOrder(grandTotal.toFixed(2))}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
