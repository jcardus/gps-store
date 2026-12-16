export type ModelId = "v1" | "s1";

export interface ProductModel {
  id: ModelId;
  name: string;
  startingPrice: number;
  image: string;
  requiresCellularRegion: boolean;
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
  tagline: "Precision 4G LTE Vehicle & Starlink Marine Telemetry",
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
    name: "Marine Essential Kit",
    tagline: "Starlink Wi-Fi + GPS boat tracker with tinned marine harness",
    price: 129,
    includes: [
      "Kestrel S1 Marine Wi-Fi + Dual-Band GNSS Tracker (IP68)",
      "Tinned-Copper 12V/24V/48V Power & Sensor Harness",
      "316 Stainless Mounting Bracket & Pads",
      "Starlink Mini / Dish Wi-Fi Quick-Setup Guide",
    ],
  },
  {
    id: "immobilizer",
    name: "Offshore Pro Kit",
    tagline: "Adds high-water bilge float sensor & external IP68 deck GNSS antenna",
    price: 159,
    badge: "Most Popular",
    includes: [
      "Everything in Marine Essential Kit",
      "External IP68 Deck-Mount GNSS Antenna (3m Marine Cable)",
      "High-Water Bilge Float Switch Sensor",
      "Marine Adhesive Heat-Shrink Butt Connectors",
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
    name: "Hardware Only — Open Server",
    monthlyPrice: 0,
    tagline: "Uses your boat's Starlink or marina Wi-Fi. Zero monthly fees.",
    features: [
      "$0/mo forever — no SIM card required",
      "Open protocol (Traccar, Signal K, MQTT, Home Assistant)",
      "BLE & local Wi-Fi portal setup",
    ],
  },
  {
    id: "personal",
    name: "Kestrel Marine Cloud",
    monthlyPrice: 7,
    badge: "First 30 Days Free",
    tagline: "Offshore voyage map, anchor-drag & bilge alerts over your Starlink.",
    features: [
      "Live offshore SOG/COG tracking & shareable voyage link",
      "Instant anchor-drag, bilge high-water & shore-power alerts",
      "House battery voltage history & low-voltage warnings",
      "Cancel anytime — no annual contract",
    ],
  },
  {
    id: "fleet",
    name: "Kestrel Charter & Fleet",
    monthlyPrice: 12,
    tagline: "Multi-vessel live chart, cruising zones & maintenance logs.",
    features: [
      "Live fleet chart for charter boats & workboats",
      "Restricted reef/boundary geofence alerts",
      "Engine-hour tracking & REST/webhook API",
      "Consolidated vessel billing & captain roles",
    ],
  },
];

export const PRODUCT_MODELS: Record<ModelId, ProductModel> = {
  v1: {
    id: "v1",
    name: "Kestrel V1",
    startingPrice: 79,
    image: "/images/kestrel-v1-hero.jpg",
    requiresCellularRegion: true,
    kits: KIT_OPTIONS,
    plans: PLAN_OPTIONS,
  },
  s1: {
    id: "s1",
    name: "Kestrel S1 Marine",
    startingPrice: 129,
    image: "/images/kestrel-s1-hero.jpg",
    requiresCellularRegion: false,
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
