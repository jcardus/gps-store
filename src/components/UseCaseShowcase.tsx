"use client";

import { useState } from "react";
import {
  ShieldAlert,
  Lock,
  Activity,
  Navigation,
  Truck,
  Gauge,
  BellRing,
  Zap,
  CheckCircle2,
  Anchor,
  Droplets,
  BatteryCharging,
  HardDrive,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type Mode = "personal" | "fleet" | "marine";

const PERSONAL_ICONS = [ShieldAlert, Lock, Zap, Navigation];
const FLEET_ICONS = [Gauge, Truck, Activity, BellRing];
const MARINE_ICONS = [Anchor, Droplets, BatteryCharging, HardDrive];

export function UseCaseShowcase() {
  const [mode, setMode] = useState<Mode>("marine");
  const [immobilized, setImmobilized] = useState(false);
  const [anchorAlarm, setAnchorAlarm] = useState(false);
  const { t } = useLanguage();

  const content =
    mode === "personal"
      ? t.solutions.personal
      : mode === "fleet"
        ? t.solutions.fleet
        : t.solutions.marine;

  const icons =
    mode === "personal"
      ? PERSONAL_ICONS
      : mode === "fleet"
        ? FLEET_ICONS
        : MARINE_ICONS;

  const hud = t.solutions.hud;
  const isMarine = mode === "marine";

  return (
    <section
      id="solutions"
      className="border-t border-white/10 bg-[#090B0E] py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              {t.solutions.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.solutions.title}
            </h2>
          </div>

          <div className="inline-flex flex-wrap rounded-full border border-white/15 bg-white/[0.03] p-1 self-start">
            <button
              type="button"
              onClick={() => setMode("personal")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "personal"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {t.solutions.personalTab}
            </button>
            <button
              type="button"
              onClick={() => setMode("fleet")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "fleet"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {t.solutions.fleetTab}
            </button>
            <button
              type="button"
              onClick={() => setMode("marine")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "marine"
                  ? "bg-sky-400 text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {t.solutions.marineTab}
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Benefits */}
          <div className="space-y-6 lg:col-span-6">
            <h3 className="text-2xl font-semibold text-white">
              {content.heading}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              {content.desc}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {content.cards.map((item, idx) => {
                const Icon = icons[idx];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        isMarine ? "text-sky-400" : "text-emerald-400"
                      }`}
                    />
                    <h4 className="mt-3 text-sm font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Live Telemetry Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-[#10141B] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                        isMarine ? "bg-sky-400" : "bg-emerald-400"
                      }`}
                    />
                    <span
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                        isMarine ? "bg-sky-400" : "bg-emerald-400"
                      }`}
                    />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {content.vehicleName}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      {content.telemetrySubtitle}
                    </p>
                  </div>
                </div>
                {isMarine ? (
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                      anchorAlarm
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-sky-500/15 text-sky-300"
                    }`}
                  >
                    {anchorAlarm ? hud.anchorAlarm : hud.anchorWatch}
                  </span>
                ) : (
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                      immobilized
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-emerald-500/15 text-emerald-300"
                    }`}
                  >
                    {immobilized ? hud.immobilized : hud.armed}
                  </span>
                )}
              </div>

              {/* Stylized telemetry grid */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="text-[11px] text-zinc-500">
                    {isMarine ? hud.houseBankLabel : hud.voltageLabel}
                  </div>
                  <div className="mt-1 font-mono text-lg font-semibold text-white">
                    {mode === "personal"
                      ? "13.8 V"
                      : mode === "fleet"
                        ? "27.4 V"
                        : "26.2 V"}
                  </div>
                  <div
                    className={`mt-0.5 text-[11px] ${
                      isMarine ? "text-sky-400" : "text-emerald-400"
                    }`}
                  >
                    {isMarine ? hud.houseBankSub : hud.voltageSub}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="text-[11px] text-zinc-500">
                    {isMarine ? hud.bilgeLabel : hud.ignitionLabel}
                  </div>
                  <div className="mt-1 font-mono text-lg font-semibold text-white">
                    {isMarine
                      ? hud.bilgeDry
                      : immobilized
                        ? hud.locked
                        : mode === "personal"
                          ? hud.off
                          : hud.on}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    {content.accSubtitle}
                  </div>
                </div>
                <div className="col-span-2 rounded-xl border border-white/10 bg-black/30 p-3.5 sm:col-span-1">
                  <div className="text-[11px] text-zinc-500">
                    {hud.backupLabel}
                  </div>
                  <div className="mt-1 font-mono text-lg font-semibold text-white">
                    100%
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    {hud.backupSub}
                  </div>
                </div>
              </div>

              {/* Recent telemetry events */}
              <div className="mt-5 space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {hud.feedHeading}
                </div>
                {content.feed.map((log) => (
                  <div
                    key={log.event}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-xs"
                  >
                    <span className="flex items-center gap-2 text-zinc-300">
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isMarine ? "text-sky-400" : "text-emerald-400"
                        }`}
                      />
                      {log.event}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                      {log.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive Control Preview */}
              <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <div className="text-xs font-semibold text-white">
                    {isMarine ? hud.anchorTitle : hud.relayTitle}
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    {isMarine ? hud.anchorSubtitle : hud.relaySubtitle}
                  </div>
                </div>
                {isMarine ? (
                  <button
                    type="button"
                    onClick={() => setAnchorAlarm((v) => !v)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      anchorAlarm
                        ? "bg-sky-400 text-zinc-950 hover:bg-sky-300"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                    }`}
                  >
                    {anchorAlarm ? hud.clearAnchor : hud.testAnchor}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setImmobilized((v) => !v)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      immobilized
                        ? "bg-emerald-400 text-zinc-950 hover:bg-emerald-300"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                    }`}
                  >
                    {immobilized ? hud.restorePower : hud.cutPower}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
