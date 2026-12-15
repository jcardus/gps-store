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
  tagline: "Precision 4G LTE Vehicle Telemetry",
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

export const TECH_SPECS = [
  {
    category: "Connectivity",
    items: [
      { label: "Cellular Network", value: "4G LTE Cat 1 with automatic 2G/3G fallback" },
      { label: "SIM Interface", value: "Internal Nano SIM slot (unlocked)" },
      { label: "Antennas", value: "Built-in high-gain ceramic GNSS & FPC cellular" },
      { label: "Firmware Updates", value: "Over-the-Air (FOTA / OTA) & USB Type-C" },
    ],
  },
  {
    category: "Positioning & Memory",
    items: [
      { label: "GNSS Constellations", value: "GPS, BeiDou (BDS), GLONASS & QZSS" },
      { label: "Tracking Modes", value: "Real-time, time interval & distance interval" },
      { label: "Offline Data Buffer", value: "16 MB Flash memory (auto-syncs on reconnect)" },
      { label: "Server Redundancy", value: "Dual-server simultaneous reporting support" },
    ],
  },
  {
    category: "Power & Protection",
    items: [
      { label: "Operating Voltage", value: "DC 9V – 90V / 1.5A (cars, e-bikes, trucks, machinery)" },
      { label: "Backup Battery", value: "Built-in 120 mAh Li-Ion (~30 min tamper backup)" },
      { label: "Ingress Protection", value: "IP66 dust-tight & high-pressure water-jet resistant" },
      { label: "Dimensions & Weight", value: "90 × 33.8 × 16.6 mm  |  54 g" },
    ],
  },
  {
    category: "Sensors & I/O",
    items: [
      { label: "Motion Sensor", value: "Integrated 3D accelerometer (impact, tow, harsh driving)" },
      { label: "Inputs", value: "Configurable digital input (ACC ignition / door status)" },
      { label: "Outputs", value: "Remote fuel/power cut-off relay output + optional buzzer" },
      { label: "Service Port", value: "Sealed USB Type-C configuration interface" },
    ],
  },
];

export const FAQS = [
  {
    q: "Do I have to pay a monthly subscription to use the Kestrel V1?",
    a: "No. Every Kestrel V1 ships carrier-unlocked. You can pair it with our plug-and-play Kestrel SIM + App plan (first 30 days free, cancel anytime), or insert your own Nano SIM and point the device to Traccar, Plaspy, GPS-Server, or your own backend.",
  },
  {
    q: "What vehicles work with the 9V – 90V wide voltage input?",
    a: "Virtually anything with a battery: 12V passenger cars and motorcycles, 24V commercial trucks and buses, and 36V–72V e-bikes, golf carts, forklifts, and heavy construction equipment — no external step-down converter required.",
  },
  {
    q: "How does remote immobilization work safely?",
    a: "When wired with our Immobilizer Pro Relay, sending a cut-off command from the Kestrel app waits until the vehicle slows below a safe speed threshold before disabling the fuel pump or starter circuit, preventing theft without risking highway safety.",
  },
  {
    q: "What happens if a thief disconnects the vehicle battery or drives underground?",
    a: "If main power is cut, Kestrel V1 instantly triggers a Power-Cut Tamper Alert and switches to its built-in 120 mAh backup battery (~30 minutes of emergency reporting). In underground garages or cellular dead zones, the 16 MB Flash memory logs every waypoint and uploads automatically once signal returns.",
  },
  {
    q: "How long does installation take?",
    a: "Basic 2-wire power + ACC ignition installation takes about 15–20 minutes and tucks invisibly behind a dashboard panel or motorcycle fairing thanks to the 90 × 33.8 × 16.6 mm IP66 sealed body. Adding the optional cut-off relay typically takes 30–45 minutes.",
  },
];
