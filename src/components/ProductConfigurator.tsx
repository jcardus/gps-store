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
  Anchor,
  Wifi,
} from "lucide-react";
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
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

interface ProductConfiguratorProps {
  modelId: ModelId;
  onModelChange: (modelId: ModelId) => void;
}

export function ProductConfigurator({
  modelId,
  onModelChange,
}: ProductConfiguratorProps) {
  const { addItem } = useCart();
  const { t } = useLanguage();
  const c = t.configurator;

  const [kitId, setKitId] = useState<KitOption["id"]>("immobilizer");
  const [planId, setPlanId] = useState<PlanOption["id"]>("personal");
  const [regionId, setRegionId] = useState<RegionOption["id"]>("americas");
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const model = PRODUCT_MODELS[modelId];
  const kits = getModelKits(modelId);
  const plans = getModelPlans(modelId);

  const selectedKit = kits.find((k) => k.id === kitId) ?? kits[0];
  const selectedPlan = plans.find((p) => p.id === planId) ?? plans[0];

  const discountRate = getVolumeDiscountRate(quantity);
  const hardwareSubtotal = selectedKit.price * quantity;
  const discountAmount = Math.round(hardwareSubtotal * discountRate * 100) / 100;
  const hardwareDueToday = hardwareSubtotal - discountAmount;
  const monthlyRecurring = selectedPlan.monthlyPrice * quantity;
  const formattedDue = hardwareDueToday.toFixed(2).replace(/\.00$/, "");

  const isMarine = modelId === "s1";

  const handleAddToCart = () => {
    addItem({ modelId, kitId, planId, regionId, quantity });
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
            {c.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-3 text-base text-zinc-400">{c.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: configuration steps */}
          <div className="space-y-10 lg:col-span-7">
            {/* Step 0: Tracker Model Selector */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  {c.modelStepTitle}
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  {c.modelStepNote}
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {(["v1", "s1"] as ModelId[]).map((id) => {
                  const active = modelId === id;
                  const tab = c.modelTabs[id];
                  const isS1 = id === "s1";
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onModelChange(id)}
                      className={`rounded-2xl border p-5 text-left transition cursor-pointer ${
                        active
                          ? isS1
                            ? "border-sky-400/70 bg-sky-500/[0.08] shadow-[0_0_0_1px_rgba(56,189,248,0.25)]"
                            : "border-emerald-400/70 bg-emerald-500/[0.07] shadow-[0_0_0_1px_rgba(52,211,153,0.25)]"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-semibold text-white">
                          {tab.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            isS1
                              ? "bg-sky-500/15 text-sky-300"
                              : "bg-emerald-500/15 text-emerald-300"
                          }`}
                        >
                          {isS1 && <Anchor className="h-3 w-3" />}
                          {tab.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                        {tab.tagline}
                      </p>
                      <div className="mt-3 font-mono text-xs font-semibold text-white">
                        {tab.priceLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 1: Hardware Kit */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  {c.step1Title}
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  {c.oneTime}
                </span>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {kits.map((kit) => {
                  const active = kit.id === kitId;
                  const kitCopy = c.kitsByModel[modelId][kit.id];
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
                            {kitCopy.name}
                          </span>
                          <span className="font-mono text-base font-semibold text-white">
                            ${kit.price}
                          </span>
                        </div>
                        {kitCopy.badge && (
                          <span className="mt-2 inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                            {kitCopy.badge}
                          </span>
                        )}
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                          {kitCopy.tagline}
                        </p>
                      </div>
                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs text-zinc-300">
                        {kitCopy.includes.map((item) => (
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

            {/* Step 2: Regional LTE Variant (V1) OR Global Wi-Fi Marine Notice (S1) */}
            {model.requiresCellularRegion ? (
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                    {c.step2Title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                    <Globe className="h-3.5 w-3.5" />
                    {c.fallbackNote}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {REGION_OPTIONS.map((region) => {
                    const active = region.id === regionId;
                    const regionCopy = c.regions[region.id];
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
                            {regionCopy.label}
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
                          {regionCopy.bands}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  {c.globalMarineTitle}
                </h3>
                <div className="mt-4 flex items-start gap-3.5 rounded-2xl border border-sky-400/35 bg-sky-500/[0.07] p-4">
                  <Wifi className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
                  <p className="text-xs leading-relaxed text-zinc-300">
                    {c.globalMarineNote}
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Connectivity / Cloud Plan */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                  {c.step3Title}
                </h3>
                <span className="font-mono text-xs text-zinc-500">
                  {c.noContracts}
                </span>
              </div>
              <div className="mt-4 space-y-3">
                {plans.map((plan) => {
                  const active = plan.id === planId;
                  const planCopy = c.plansByModel[modelId][plan.id];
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
                            {planCopy.name}
                          </span>
                          {planCopy.badge && (
                            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                              {planCopy.badge}
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-sm font-semibold text-white">
                          {c.perMonth(plan.monthlyPrice)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-400">
                        {planCopy.tagline}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-zinc-300">
                        {planCopy.features.map((f) => (
                          <span
                            key={f}
                            className="inline-flex items-center gap-1.5"
                          >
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
                  {c.step4Title}
                </h3>
                {discountRate > 0 && (
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-xs font-medium text-emerald-300">
                    {c.fleetDiscountActive(Math.round(discountRate * 100))}
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.03]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={t.cart.decreaseAria}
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
                    aria-label={t.cart.increaseAria}
                    className="p-3 text-zinc-300 hover:text-white transition cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {c.presets.map((preset) => (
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
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
                      isMarine ? "text-sky-400" : "text-emerald-400"
                    }`}
                  >
                    {isMarine ? (
                      <Anchor className="h-3.5 w-3.5" />
                    ) : (
                      <Cpu className="h-3.5 w-3.5" />
                    )}
                    {c.inStock}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-white">
                    {model.name}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-bold text-white">
                    ${formattedDue}
                  </div>
                  <div className="text-xs text-zinc-400">{c.dueToday}</div>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-400">{c.modelLabel}</dt>
                  <dd className="font-medium text-white text-right">
                    {model.name}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-400">{c.hardwareKitLabel}</dt>
                  <dd className="font-medium text-white text-right">
                    {c.kitsByModel[modelId][kitId].name} × {quantity}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-400">{c.cellularVariantLabel}</dt>
                  <dd className="font-medium text-white text-right">
                    {model.requiresCellularRegion
                      ? c.regions[regionId].label
                      : c.globalMarineSummary}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-zinc-400">{c.connectivityPlanLabel}</dt>
                  <dd className="font-medium text-white text-right">
                    {c.plansByModel[modelId][planId].name}
                  </dd>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <dt>{c.fleetSavingsLabel(Math.round(discountRate * 100))}</dt>
                    <dd className="font-mono font-medium">
                      -${discountAmount.toFixed(2)}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between border-t border-white/10 pt-3">
                  <dt className="text-zinc-400">{c.estimatedShipping}</dt>
                  <dd className="font-medium text-emerald-400">
                    {hardwareDueToday >= 120 ? c.freeExpress : c.standardShipping}
                  </dd>
                </div>

                {monthlyRecurring > 0 && (
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5 text-xs">
                    <div className="flex justify-between gap-2 font-medium text-emerald-200">
                      <span>{c.optionalPlanTitle}</span>
                      <span className="font-mono">
                        {c.after30Days(monthlyRecurring)}
                      </span>
                    </div>
                    <p className="mt-1 text-zinc-400">{c.optionalPlanNote}</p>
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
                  ? c.addedToCart
                  : c.addToCart(quantity, formattedDue)}
              </button>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs text-zinc-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{c.warranty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{c.freeShippingNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
