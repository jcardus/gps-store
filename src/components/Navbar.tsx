"use client";

import { ShoppingBag, Radio } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const { totalUnits, openCart } = useCart();
  const { locale, setLocale, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 transition group-hover:bg-emerald-500/25">
            <Radio className="h-4 w-4" />
          </span>
          <span className="text-base font-semibold tracking-[0.18em] text-white uppercase">
            Kestrel
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
          <a href="#models" className="hover:text-white transition">
            {t.nav.models}
          </a>
          <a href="#features" className="hover:text-white transition">
            {t.nav.capabilities}
          </a>
          <a href="#solutions" className="hover:text-white transition">
            {t.nav.solutions}
          </a>
          <a href="#specs" className="hover:text-white transition">
            {t.nav.specs}
          </a>
          <a href="#faq" className="hover:text-white transition">
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] p-0.5 text-[11px] font-semibold"
          >
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                locale === "en"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("fr")}
              aria-pressed={locale === "fr"}
              className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                locale === "fr"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              FR
            </button>
          </div>

          <a
            href="#shop"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
          >
            {t.nav.configureCta}
          </a>
          <button
            type="button"
            onClick={openCart}
            aria-label={t.nav.openCartAria}
            className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/10 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {totalUnits > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[11px] font-bold text-zinc-950">
                {totalUnits}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
