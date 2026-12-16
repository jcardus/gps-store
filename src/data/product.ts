export type ModelId = "v1" | "s1";

export interface ProductModel {
  id: ModelId;
  name: string;
  startingPrice: number;
  image: string;
  kits: KitOption[];
  plans: PlanOption[];
}

export interface KitOption {
  id: "essential" | "immobilizer";
  name: string;
  tagline: string;
  price: number;
  badge?: string;
  includes: string[];
}

export interface PlanOption {
  id: "byo" | "personal" | "fleet";
  name: string;
  monthlyPrice: number;
  tagline: string;
  badge?: string;
  features: string[];
}

export interface RegionOption {
  id: "americas" | "europe";
  label: string;
  bands: string;
}

export const BRAND = {
  name: "Kestrel",
  productName: "Kestrel V1",
  tagline: "Precision 4G LTE & Satellite Vehicle Telemetry",
  supportEmail: "support@kestrelgps.com",
  warranty: "2-Year Hardware Warranty",
  shippingThreshold: 120,
};

export const KIT_OPTIONS: KitOption[] = [
  {
    id: "essential",
    name: "Essential Kit",
    tagline: "Hardwired 4G tracker ready for concealed installation",
    price: 79,
    includes: [
      "Kestrel V1 4G LTE Tracker",
      "4-Pin Power & ACC Ignition Harness",
      "3M VHB High-Temp Mounting Pads",
      "Quick-Start Wiring Guide",
    ],
  },
  {
    id: "immobilizer",
    name: "Immobilizer Pro Kit",
    tagline: "Adds remote fuel & power cut-off relay for anti-theft lockouts",
    price: 94,
    badge: "Most Popular",
    includes: [
      "Everything in Essential Kit",
      "12V/24V Automotive Cut-Off Relay & Socket",
      "Tamper-Resistant Splice Connectors",
      "Priority Installation Support",
    ],
  },
];

export const S1_KIT_OPTIONS: KitOption[] = [
  {
    id: "essential",
    name: "Overland Essential Kit",
    tagline: "Dual-mode Starlink + 4G LTE tracker with external sky-view antenna",
    price: 199,
    includes: [
      "Kestrel S1 Starlink + 4G LTE Tracker (IP67)",
      "External Low-Profile Sky-View Satellite/GNSS Antenna",
      "4-Pin Power (9–90V) & ACC Ignition Harness",
      "Starlink Mini / Dish Wi-Fi Bridge Setup Guide",
    ],
  },
  {
    id: "immobilizer",
    name: "Satellite Immobilizer Pro Kit",
    tagline: "Adds remote cut-off relay & waterproof overland splice kit",
    price: 229,
    badge: "Most Popular",
    includes: [
      "Everything in Overland Essential Kit",
      "12V/24V Heavy-Duty Cut-Off Relay & Sealed Socket",
      "IP67 Heat-Shrink Waterproof Splice Kit",
      "Priority Fleet & Expedition Support",
    ],
  },
];

export const PLAN_OPTIONS: PlanOption[] = [
  {
    id: "byo",
    name: "Hardware Only (BYO SIM)",
    monthlyPrice: 0,
    tagline: "Unlocked device. Bring your own Nano SIM & tracking server.",
    features: [
      "No monthly fees or lock-in",
      "Open protocol (Traccar, Plaspy, GPS-Server)",
      "USB-C & SMS configuration",
    ],
  },
  {
    id: "personal",
    name: "Kestrel Personal SIM + App",
    monthlyPrice: 9,
    badge: "First 30 Days Free",
    tagline: "Pre-installed multi-carrier Nano SIM & iOS/Android app.",
    features: [
      "10-second live tracking & trip history",
      "Instant tow, impact & power-cut alerts",
      "One-tap remote engine immobilizer",
      "Cancel anytime — no annual contract",
    ],
  },
  {
    id: "fleet",
    name: "Kestrel Fleet Pro",
    monthlyPrice: 15,
    tagline: "Multi-vehicle dispatch, driver scoring & API access.",
    features: [
      "5-second live updates & geofence automation",
      "Harsh braking, cornering & idle analytics",
      "Dual-server redundancy & webhook/REST API",
      "Consolidated billing & fleet admin roles",
    ],
  },
];

export const S1_PLAN_OPTIONS: PlanOption[] = [
  {
    id: "byo",
    name: "Hardware Only (BYO SIM / Starlink Wi-Fi)",
    monthlyPrice: 0,
    tagline: "Connect via your own Starlink Mini/Dish Wi-Fi or unlocked Nano SIM.",
    features: [
      "Zero monthly fees — uses your Starlink dish or SIM",
      "Open protocol (Traccar, Plaspy, custom MQTT/TCP)",
      "USB-C & local Wi-Fi configuration",
    ],
  },
  {
    id: "personal",
    name: "Kestrel Satellite Personal",
    monthlyPrice: 24,
    badge: "First 30 Days Free",
    tagline: "4G LTE + Starlink Direct-to-Cell roaming SIM & iOS/Android app.",
    features: [
      "Automatic cellular-to-Starlink LEO failover",
      "Off-grid SOS, tow & power-cut satellite alerts",
      "Remote engine immobilizer over LTE or Starlink",
      "Cancel anytime — no annual contract",
    ],
  },
  {
    id: "fleet",
    name: "Kestrel Satellite Fleet Pro",
    monthlyPrice: 35,
    tagline: "Remote fleet dispatch, satellite ping failover & API webhooks.",
    features: [
      "Continuous 5s LTE + off-grid Starlink satellite pings",
      "6-axis IMU harsh driving & rollover detection",
      "Dual-server redundancy & REST/webhook telemetry",
      "Consolidated billing for remote & mixed fleets",
    ],
  },
];

export const PRODUCT_MODELS: Record<ModelId, ProductModel> = {
  v1: {
    id: "v1",
    name: "Kestrel V1",
    startingPrice: 79,
    image: "/images/kestrel-v1-hero.jpg",
    kits: KIT_OPTIONS,
    plans: PLAN_OPTIONS,
  },
  s1: {
    id: "s1",
    name: "Kestrel S1",
    startingPrice: 199,
    image: "/images/kestrel-s1-hero.jpg",
    kits: S1_KIT_OPTIONS,
    plans: S1_PLAN_OPTIONS,
  },
};

export const REGION_OPTIONS: RegionOption[] = [
  {
    id: "americas",
    label: "Americas & Global",
    bands: "4G LTE Cat 1 (B2/B4/B5/B7/B12/B13/B28/B66) + 2G/3G fallback",
  },
  {
    id: "europe",
    label: "Europe, UK & EMEA",
    bands: "4G LTE Cat 1 (B1/B3/B7/B8/B20/B28A) + 2G/3G fallback",
  },
];

export function getVolumeDiscountRate(quantity: number): number {
  if (quantity >= 20) return 0.2;
  if (quantity >= 5) return 0.12;
  return 0;
}

export function getModelKits(modelId: ModelId): KitOption[] {
  return PRODUCT_MODELS[modelId].kits;
}

export function getModelPlans(modelId: ModelId): PlanOption[] {
  return PRODUCT_MODELS[modelId].plans;
}
