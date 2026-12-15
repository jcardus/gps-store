"use client";

import Image from "next/image";
import {
  ArrowRight,
  Radio,
  Satellite,
  Droplets,
  Zap,
  HardDrive,
  RefreshCw,
  Check,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { UseCaseShowcase } from "@/components/UseCaseShowcase";
import { ProductConfigurator } from "@/components/ProductConfigurator";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BRAND } from "@/data/product";
import { useLanguage } from "@/context/LanguageContext";

const PILLAR_ICONS = [
  Radio,
  Satellite,
  Zap,
  Droplets,
  HardDrive,
  RefreshCw,
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-[#090B0E] text-zinc-100">
      <Navbar />
      <CartDrawer />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-telemetry-grid">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t.hero.badge}
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-6xl leading-[1.08]">
                {t.hero.titleStart}{" "}
                <span className="text-zinc-400">{t.hero.titleMuted}</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
                >
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#specs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            {/* Hero Product Showcase */}
            <div className="mt-14 overflow-hidden rounded-3xl border border-white/15 bg-[#090B0E] shadow-2xl">
              <div className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/kestrel-v1-hero.jpg"
                  alt={t.hero.imageAlt}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0E] via-transparent to-transparent opacity-70" />
              </div>

              {/* Spec strip */}
              <div className="grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 bg-[#0D1015] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                {t.hero.stats.map((stat) => (
                  <div key={stat.label} className="px-6 py-4 text-center">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {stat.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-white">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HARDWARE CAPABILITIES */}
        <section
          id="features"
          className="border-t border-white/10 bg-[#0D1015] py-24 scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                {t.features.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {t.features.title}
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                {t.features.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.features.pillars.map((item, idx) => {
                const Icon = PILLAR_ICONS[idx];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-emerald-500/30 hover:bg-white/[0.04]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PERSONAL & FLEET INTERACTIVE SHOWCASE */}
        <UseCaseShowcase />

        {/* WHAT'S IN THE BOX */}
        <section className="border-t border-white/10 bg-[#0D1015] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-zinc-200 shadow-2xl">
                  <Image
                    src="/images/kestrel-v1-kit.jpg"
                    alt={t.inBox.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                  {t.inBox.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {t.inBox.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {t.inBox.subtitle}
                </p>

                <ul className="mt-7 space-y-3.5 text-sm text-zinc-200">
                  {t.inBox.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-6 text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <span>{t.inBox.warranty}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-emerald-400" />
                    <span>{t.inBox.unlocked}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PRODUCT CONFIGURATOR */}
        <ProductConfigurator />

        {/* TECHNICAL SPECIFICATIONS */}
        <section
          id="specs"
          className="border-t border-white/10 bg-[#090B0E] py-24 scroll-mt-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                {t.specs.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {t.specs.title}
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {t.specs.groups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-7"
                >
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                    {group.category}
                  </h3>
                  <dl className="mt-5 divide-y divide-white/10 text-sm">
                    {group.items.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                      >
                        <dt className="text-zinc-400">{spec.label}</dt>
                        <dd className="font-medium text-white sm:text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section
          id="faq"
          className="border-t border-white/10 bg-[#0D1015] py-24 scroll-mt-16"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                {t.faq.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {t.faq.title}
              </h2>
            </div>

            <div className="mt-10">
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#07090C] py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                <Radio className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-semibold tracking-[0.18em] text-white uppercase">
                {BRAND.name}
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-500">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#features" className="hover:text-white transition">
              {t.nav.capabilities}
            </a>
            <a href="#solutions" className="hover:text-white transition">
              {t.nav.solutions}
            </a>
            <a href="#shop" className="hover:text-white transition">
              {t.footer.orderV1}
            </a>
            <a href="#specs" className="hover:text-white transition">
              {t.nav.specs}
            </a>
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="hover:text-white transition"
            >
              {BRAND.supportEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
