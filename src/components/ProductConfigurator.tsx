"use client";

import { useState } from "react";
import {
  Check,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
  ShoppingBag,
  Globe,
  Cpu,
} from "lucide-react";
import {
  KIT_OPTIONS,
  PLAN_OPTIONS,
  REGION_OPTIONS,
  getVolumeDiscountRate,
  type KitOption,
  type PlanOption,
  type RegionOption,
} from "@/data/product";
import { useCart } from "@/context/CartContext";

export function ProductConfigurator() {
  const { addItem } = useCart();
  const [kitId, setKitId] = useState<KitOption["id"]>("immobilizer");
  const [planId, setPlanId] = useState<PlanOption["id"]>("personal");
  const [regionId, setRegionId] = useState<RegionOption["id"]>("americas");
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedKit = KIT_OPTIONS.find((k) => k.id === kitId)!;
  const selectedPlan = PLAN_OPTIONS.find((p) => p.id === planId)!;
  const selectedRegion = REGION_OPTIONS.find((r) => r.id === regionId)!;

  const discountRate = getVolumeDiscountRate(quantity);
  const hardwareSubtotal = selectedKit.price * quantity;
  const discountAmount = Math.round(hardwareSubtotal * discountRate * 100) / 100;
  const hardwareDueToday = hardwareSubtotal - discountAmount;
  const monthlyRecurring = selectedPlan.monthlyPrice * quantity;

  const handleAddToCart = () => {
    addItem({ kitId, planId, regionId, quantity });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section
      id="shop"
      className="relative border-t border-white/10 bg-[#0D1015] py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Configure &amp; Order
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Build your Kestrel V1 setup
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Start with one vehicle or outfit an entire commercial fleet. Every
            unit ships carrier-unlocked with a 2-year hardware warranty.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: configuration steps */}
          <div className="space-y-10 lg:col-span-7">
            {/* Step 1: Hardware Kit */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  1. Choose Hardware Kit
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  One-time purchase
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {KIT_OPTIONS.map((kit) => {
                  const active = kit.id === kitId;
                  return (
                    <button
                      key={kit.id}
                      type="button"
                      onClick={() => setKitId(kit.id)}
                      className={`relative flex flex-col justify-between rounded-2xl border p-5 text-left transition cursor-pointer ${
                        active
                          ? "border-emerald-400/70 bg-emerald-500/[0.07] shadow-[0_0_0_1px_rgba(52,211,153,0.25)]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-base font-semibold text-white">
                            {kit.name}
                          </span>
                          <span className="font-mono text-base font-semibold text-white">
                            ${kit.price}
                          </span>
                        </div>
                        {kit.badge && (
                          <span className="mt-2 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                            {kit.badge}
                          </span>
                        )}
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                          {kit.tagline}
                        </p>
                      </div>
                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-zinc-300">
                        {kit.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Regional LTE Variant */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  2. Cellular Region
                </h3>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                  <Globe className="h-3.5 w-3.5" />
                  4G LTE + 2G/3G fallback
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {REGION_OPTIONS.map((region) => {
                  const active = region.id === regionId;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => setRegionId(region.id)}
                      className={`rounded-xl border p-4 text-left transition cursor-pointer ${
                        active
                          ? "border-emerald-400/70 bg-emerald-500/[0.07]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">
                          {region.label}
                        </span>
                        <span
                          className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                            active
                              ? "border-emerald-400 bg-emerald-400"
                              : "border-zinc-600"
                          }`}
                        >
                          {active && (
                            <span className="h-1.5 w-1.5 rounded-full bg-zinc-950" />
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                        {region.bands}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Connectivity Plan */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  3. Connectivity &amp; Tracking App (Optional)
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  No contracts
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {PLAN_OPTIONS.map((plan) => {
                  const active = plan.id === planId;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setPlanId(plan.id)}
                      className={`w-full rounded-2xl border p-5 text-left transition cursor-pointer ${
                        active
                          ? "border-emerald-400/70 bg-emerald-500/[0.07]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-sm font-semibold text-white">
                            {plan.name}
                          </span>
                          {plan.badge && (
                            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-sm font-semibold text-white">
                          {plan.monthlyPrice === 0
                            ? "$0 / mo"
                            : `$${plan.monthlyPrice} / mo`}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-400">
                        {plan.tagline}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-zinc-300">
                        {plan.features.map((f) => (
                          <span key={f} className="inline-flex items-center gap-1.5">
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            {f}
                          </span>
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Quantity & Fleet Volume Pricing */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  4. Quantity &amp; Fleet Volume Savings
                </h3>
                {discountRate > 0 && (
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-300">
                    {Math.round(discountRate * 100)}% Fleet Discount Active
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.03]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-3 text-zinc-300 hover:text-white transition cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center font-mono text-sm font-semibold text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="p-3 text-zinc-300 hover:text-white transition cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {[
                  { qty: 1, label: "1 unit" },
                  { qty: 5, label: "5+ units (12% off)" },
                  { qty: 20, label: "20+ units (20% off)" },
                ].map((preset) => (
                  <button
                    key={preset.qty}
                    type="button"
                    onClick={() => setQuantity(preset.qty)}
                    className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium transition cursor-pointer ${
                      quantity === preset.qty
                        ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: sticky order summary card */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#12161D] p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400">
                    <Cpu className="h-3.5 w-3.5" />
                    In Stock — Ships in 24h
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    Kestrel V1
                  </h3>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-bold text-white">
                    ${hardwareDueToday.toFixed(2).replace(/\.00$/, "")}
                  </div>
                  <div className="text-xs text-zinc-400">due today</div>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-zinc-400">Hardware Kit</dt>
                  <dd className="font-medium text-white">
                    {selectedKit.name} × {quantity}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-400">Cellular Variant</dt>
                  <dd className="font-medium text-white">
                    {selectedRegion.label}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-400">Connectivity Plan</dt>
                  <dd className="font-medium text-white">
                    {selectedPlan.name}
                  </dd>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <dt>Fleet Volume Savings ({Math.round(discountRate * 100)}%)</dt>
                    <dd className="font-mono font-medium">
                      -${discountAmount.toFixed(2)}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between border-t border-white/10 pt-3">
                  <dt className="text-zinc-400">Estimated Shipping</dt>
                  <dd className="font-medium text-emerald-400">
                    {hardwareDueToday >= 120 ? "Free Express" : "$9 Standard"}
                  </dd>
                </div>

                {monthlyRecurring > 0 && (
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5 text-xs">
                    <div className="flex justify-between font-medium text-emerald-200">
                      <span>Optional SIM + App Plan</span>
                      <span className="font-mono">${monthlyRecurring}/mo after 30 days</span>
                    </div>
                    <p className="mt-1 text-zinc-400">
                      First 30 days included free. Activate only when installed —
                      pause or cancel anytime.
                    </p>
                  </div>
                )}
              </dl>

              <button
                type="button"
                onClick={handleAddToCart}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-4 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 active:scale-[0.99] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                {addedFeedback
                  ? "Added to Cart"
                  : `Add ${quantity} to Cart — $${hardwareDueToday.toFixed(2).replace(/\.00$/, "")}`}
              </button>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>2-Year Warranty</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>Free Shipping $120+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
