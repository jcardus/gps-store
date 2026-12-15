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
} from "lucide-react";

type Mode = "personal" | "fleet";

export function UseCaseShowcase() {
  const [mode, setMode] = useState<Mode>("personal");
  const [immobilized, setImmobilized] = useState(false);

  return (
    <section
      id="solutions"
      className="border-t border-white/10 bg-[#090B0E] py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              One Hardware Platform
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Engineered for personal security &amp; commercial fleets
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-white/[0.03] p-1 self-start">
            <button
              type="button"
              onClick={() => setMode("personal")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "personal"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Personal Anti-Theft
            </button>
            <button
              type="button"
              onClick={() => setMode("fleet")}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition cursor-pointer ${
                mode === "fleet"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Commercial Fleets
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Benefits */}
          <div className="space-y-6 lg:col-span-6">
            {mode === "personal" ? (
              <>
                <h3 className="text-2xl font-semibold text-white">
                  Invisible protection for cars, motorcycles &amp; e-bikes.
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  At just 90 × 33.8 × 16.6 mm and 54 grams with an IP66 sealed
                  enclosure, Kestrel V1 vanishes inside motorcycle fairings,
                  under dashboards, or inside high-voltage e-bike frames (9V–90V).
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: ShieldAlert,
                      title: "Instant Tow & Impact Alerts",
                      desc: "3D accelerometer detects vibration, tilt, or unauthorized movement the second it happens.",
                    },
                    {
                      icon: Lock,
                      title: "Remote Engine Cut-Off",
                      desc: "Safely disable fuel or starter power from your phone if your vehicle is stolen.",
                    },
                    {
                      icon: Zap,
                      title: "Battery Tamper Backup",
                      desc: "Internal 120 mAh backup battery fires an immediate power-cut alert if wires are severed.",
                    },
                    {
                      icon: Navigation,
                      title: "Multi-GNSS Precision",
                      desc: "GPS + BeiDou + GLONASS + QZSS locks fast even in dense urban canyons.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <item.icon className="h-5 w-5 text-emerald-400" />
                      <h4 className="mt-3 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <h3 className="text-2xl font-semibold text-white">
                  Standardize every asset from 12V vans to 72V machinery.
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Eliminate mixed hardware inventories. Kestrel V1 handles 9–90V
                  DC natively, logs routes offline in 16 MB flash memory, and
                  streams to Kestrel Fleet Pro or your existing Traccar/ERP server
                  via dual-server redundancy.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      icon: Gauge,
                      title: "Driver Behavior Scoring",
                      desc: "Automatic alerts for harsh acceleration, hard braking, sharp cornering, speeding & idling.",
                    },
                    {
                      icon: Truck,
                      title: "ACC Ignition & Hours",
                      desc: "Accurate engine-on/off runtime tracking for maintenance schedules and fuel audits.",
                    },
                    {
                      icon: Activity,
                      title: "Dual-Server & FOTA",
                      desc: "Simultaneous backup server reporting and zero-touch over-the-air firmware updates.",
                    },
                    {
                      icon: BellRing,
                      title: "Automated Geofencing",
                      desc: "Instant yard arrival/departure timestamps and after-hours movement rules.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                    >
                      <item.icon className="h-5 w-5 text-emerald-400" />
                      <h4 className="mt-3 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right: Interactive Live Telemetry Preview Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-[#10141B] p-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {mode === "personal"
                        ? "2024 Porsche Macan S"
                        : "Fleet Unit #042 — Sprinter 2500"}
                    </p>
                    <p className="font-mono text-[11px] text-zinc-400">
                      KESTREL V1 • 4G LTE (-68 dBm) • 14 SATELLITES
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                    immobilized
                      ? "bg-amber-500/20 text-amber-300"
                      : "bg-emerald-500/15 text-emerald-300"
                  }`}
                >
                  {immobilized ? "IMMOBILIZED" : "ARMED"}
                </span>
              </div>

              {/* Stylized telemetry grid */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="text-[11px] text-zinc-500">Voltage Input</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-white">
                    {mode === "personal" ? "13.8 V" : "27.4 V"}
                  </div>
                  <div className="mt-0.5 text-[11px] text-emerald-400">
                    9–90V Nominal
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3.5">
                  <div className="text-[11px] text-zinc-500">ACC Ignition</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-white">
                    {immobilized ? "LOCKED" : mode === "personal" ? "OFF" : "ON"}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    {mode === "personal" ? "Parked securely" : "58 km/h • Route 9"}
                  </div>
                </div>
                <div className="col-span-2 rounded-xl border border-white/10 bg-black/30 p-3.5 sm:col-span-1">
                  <div className="text-[11px] text-zinc-500">Backup Cell</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-white">
                    100%
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-400">
                    120 mAh Ready
                  </div>
                </div>
              </div>

              {/* Recent telemetry events */}
              <div className="mt-5 space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Live Telemetry Feed
                </div>
                {(mode === "personal"
                  ? [
                      {
                        time: "Just now",
                        event: "GNSS Fix: GPS + GLONASS + Galileo/BDS (1.8m CEP)",
                      },
                      {
                        time: "12m ago",
                        event: "Geofence Armed — Home Garage (50m radius)",
                      },
                      {
                        time: "2h ago",
                        event: "ACC Ignition OFF — Trip logged (18.4 km)",
                      },
                    ]
                  : [
                      {
                        time: "Just now",
                        event: "Driver Score: 97/100 — Zero harsh braking events",
                      },
                      {
                        time: "18m ago",
                        event: "Entered Geofence — West Logistics Hub Dock 4",
                      },
                      {
                        time: "1h ago",
                        event: "16 MB Offline Buffer synced (0 dropped packets)",
                      },
                    ]
                ).map((log) => (
                  <div
                    key={log.event}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5 text-xs"
                  >
                    <span className="flex items-center gap-2 text-zinc-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      {log.event}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                      {log.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive Immobilizer Demo Button */}
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div>
                  <div className="text-xs font-semibold text-white">
                    Interactive Relay Preview
                  </div>
                  <div className="text-[11px] text-zinc-400">
                    Test the remote fuel/power cut-off command
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setImmobilized((v) => !v)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    immobilized
                      ? "bg-emerald-400 text-zinc-950 hover:bg-emerald-300"
                      : "bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30"
                  }`}
                >
                  {immobilized ? "Restore Power" : "Cut Fuel / Power"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
