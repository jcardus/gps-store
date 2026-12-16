import type { KitOption, ModelId, PlanOption, RegionOption } from "./product";

export type Locale = "en" | "fr";

export interface ModelLineupCardCopy {
  id: ModelId;
  badge: string;
  name: string;
  tagline: string;
  priceFrom: string;
  imageAlt: string;
  highlights: string[];
  cta: string;
}

export interface TranslationBundle {
  nav: {
    models: string;
    capabilities: string;
    solutions: string;
    specs: string;
    faq: string;
    configureCta: string;
    cart: string;
    openCartAria: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleMuted: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    stats: { label: string; value: string }[];
  };
  lineup: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: ModelLineupCardCopy[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: { title: string; desc: string }[];
  };
  solutions: {
    eyebrow: string;
    title: string;
    personalTab: string;
    fleetTab: string;
    marineTab: string;
    personal: {
      heading: string;
      desc: string;
      cards: { title: string; desc: string }[];
      vehicleName: string;
      telemetrySubtitle: string;
      accSubtitle: string;
      feed: { time: string; event: string }[];
    };
    fleet: {
      heading: string;
      desc: string;
      cards: { title: string; desc: string }[];
      vehicleName: string;
      telemetrySubtitle: string;
      accSubtitle: string;
      feed: { time: string; event: string }[];
    };
    marine: {
      heading: string;
      desc: string;
      cards: { title: string; desc: string }[];
      vehicleName: string;
      telemetrySubtitle: string;
      accSubtitle: string;
      feed: { time: string; event: string }[];
    };
    hud: {
      armed: string;
      immobilized: string;
      anchorWatch: string;
      anchorAlarm: string;
      voltageLabel: string;
      voltageSub: string;
      houseBankLabel: string;
      houseBankSub: string;
      ignitionLabel: string;
      bilgeLabel: string;
      bilgeDry: string;
      locked: string;
      on: string;
      off: string;
      backupLabel: string;
      backupSub: string;
      feedHeading: string;
      relayTitle: string;
      relaySubtitle: string;
      restorePower: string;
      cutPower: string;
      anchorTitle: string;
      anchorSubtitle: string;
      clearAnchor: string;
      testAnchor: string;
    };
  };
  inBox: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    items: string[];
    warranty: string;
    unlocked: string;
  };
  configurator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modelStepTitle: string;
    modelStepNote: string;
    modelTabs: Record<
      ModelId,
      { name: string; badge: string; tagline: string; priceLabel: string }
    >;
    step1Title: string;
    oneTime: string;
    step2Title: string;
    fallbackNote: string;
    globalMarineTitle: string;
    globalMarineNote: string;
    globalMarineSummary: string;
    step3Title: string;
    noContracts: string;
    step4Title: string;
    fleetDiscountActive: (pct: number) => string;
    presets: { qty: number; label: string }[];
    inStock: string;
    dueToday: string;
    modelLabel: string;
    hardwareKitLabel: string;
    cellularVariantLabel: string;
    connectivityPlanLabel: string;
    fleetSavingsLabel: (pct: number) => string;
    estimatedShipping: string;
    freeExpress: string;
    standardShipping: string;
    optionalPlanTitle: string;
    after30Days: (monthly: number) => string;
    optionalPlanNote: string;
    addedToCart: string;
    addToCart: (qty: number, total: string) => string;
    warranty: string;
    freeShippingNote: string;
    perMonth: (price: number) => string;
    kitsByModel: Record<
      ModelId,
      Record<
        KitOption["id"],
        { name: string; tagline: string; badge?: string; includes: string[] }
      >
    >;
    regions: Record<RegionOption["id"], { label: string; bands: string }>;
    plansByModel: Record<
      ModelId,
      Record<
        PlanOption["id"],
        { name: string; tagline: string; badge?: string; features: string[] }
      >
    >;
  };
  specs: {
    eyebrow: string;
    title: string;
    tabs: Record<ModelId, string>;
    byModel: Record<
      ModelId,
      {
        category: string;
        items: { label: string; value: string }[];
      }[]
    >;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  cart: {
    titleCart: string;
    titleCheckout: string;
    titleConfirmed: string;
    closeAria: string;
    emptyTitle: string;
    emptySubtitle: string;
    emptyCta: string;
    perUnitMonth: (price: number) => string;
    removeAria: string;
    decreaseAria: string;
    increaseAria: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    previewTitle: string;
    previewNote: string;
    subtotalLabel: string;
    fleetDiscountLabel: (pct: number) => string;
    shippingLabel: string;
    freeLabel: string;
    dueTodayLabel: string;
    optionalRecurringLabel: string;
    proceedCheckout: string;
    back: string;
    placeOrder: (total: string) => string;
    thankYou: (name: string) => string;
    defaultCustomer: string;
    confirmedSubtitle: string;
    orderIdLabel: string;
    dispatchLabel: string;
    dispatchValue: string;
    demoNote: string;
    continueExploring: string;
  };
  footer: {
    tagline: string;
    orderNow: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  en: {
    nav: {
      models: "Models",
      capabilities: "Capabilities",
      solutions: "Land & Marine",
      specs: "Tech Specs",
      faq: "FAQ",
      configureCta: "Configure",
      cart: "Cart",
      openCartAria: "Open shopping cart",
    },
    hero: {
      badge: "Kestrel V1 (4G LTE Vehicles) & New Kestrel S1 Marine (Starlink Wi-Fi Boats)",
      titleStart: "Track every vehicle and vessel.",
      titleMuted: "On land and offshore.",
      subtitle:
        "Industrial-grade 4G LTE tracking for cars and fleets, plus our new Wi-Fi + GPS marine tracker that connects straight to your boat's Starlink — with zero SIM cards required.",
      primaryCta: "Compare Models",
      secondaryCta: "Configure & Order",
      imageAlt: "Kestrel V1 compact matte-black 4G LTE GPS vehicle tracker",
      stats: [
        { label: "Land & Sea", value: "4G LTE & Starlink Wi-Fi" },
        { label: "Voltage Range", value: "DC 9V – 90V" },
        { label: "Weather Seal", value: "IP66 / IP68 Marine" },
        { label: "Starting From", value: "$79 USD" },
      ],
    },
    lineup: {
      eyebrow: "Hardware Lineup",
      title: "Two purpose-built trackers for road and sea",
      subtitle:
        "Choose Kestrel V1 for 24/7 cellular anti-theft and road fleets, or Kestrel S1 Marine for offshore boats running Starlink Mini, Roam, or Maritime — with zero cellular SIM fees.",
      cards: [
        {
          id: "v1",
          badge: "4G LTE • Land Vehicles",
          name: "Kestrel V1",
          tagline:
            "Ultra-compact IP66 4G LTE tracker for cars, motorcycles, e-bikes, and commercial road fleets.",
          priceFrom: "From $79",
          imageAlt: "Kestrel V1 4G LTE vehicle GPS tracker",
          highlights: [
            "4G LTE Cat 1 + automatic 2G/3G fallback",
            "IP66 weatherproof • 90 × 33.8 × 16.6 mm (54 g)",
            "Multi-GNSS (GPS, BDS, GLONASS, QZSS) + 16 MB Flash",
            "Remote fuel/power cut-off + 120 mAh tamper backup",
          ],
          cta: "Configure Kestrel V1",
        },
        {
          id: "s1",
          badge: "NEW • Starlink Wi-Fi Boats",
          name: "Kestrel S1 Marine",
          tagline:
            "Pure Wi-Fi + dual-band GPS boat tracker built for Starlink Mini, Roam & Maritime. Zero SIM card, zero roaming fees offshore.",
          priceFrom: "From $129",
          imageAlt: "Kestrel S1 Marine Starlink Wi-Fi and GPS boat tracker",
          highlights: [
            "Direct Wi-Fi uplink to Starlink Mini/Dish & marina Wi-Fi ($0 SIM)",
            "IP68 salt-spray sealed + conformal-coated PCB (one global SKU)",
            "Anchor-drag alarm, house bank (9–90V) & bilge float inputs",
            "32 MB offline passage logger + 450 mAh LiFePO4 backup",
          ],
          cta: "Configure Kestrel S1 Marine",
        },
      ],
    },
    features: {
      eyebrow: "Hardware Engineering",
      title: "Built for engine bays and salt water, not desk drawers.",
      subtitle:
        "Every Kestrel device combines wide-voltage surge protection, multi-constellation GNSS, offline Flash memory, and open-protocol freedom.",
      pillars: [
        {
          title: "4G LTE on Land, Starlink Wi-Fi at Sea",
          desc: "Kestrel V1 keeps cars and trucks online over 4G LTE; Kestrel S1 Marine rides your boat's onboard Starlink Wi-Fi offshore with zero cellular SIMs.",
        },
        {
          title: "Multi-Constellation GNSS",
          desc: "Simultaneous GPS, Galileo, BeiDou, GLONASS, and QZSS reception delivers rapid locks in urban canyons and open ocean.",
        },
        {
          title: "9V – 90V Wide Voltage",
          desc: "Wire directly to 12V cars, 24V trucks, 48V marine house banks, or 72V electric craft with zero external converters.",
        },
        {
          title: "IP66 Automotive / IP68 Marine",
          desc: "Sealed enclosures built for pressure washes, salt spray, bilge humidity, and extreme under-hood temperatures.",
        },
        {
          title: "Offline Flash + Tamper Backup",
          desc: "Up to 32 MB Flash logs routes in tunnels or when Starlink is turned off, auto-syncing the moment connectivity returns.",
        },
        {
          title: "Open Protocol & Zero Lock-In",
          desc: "Use Kestrel Cloud or stream directly to Traccar, Signal K, Home Assistant, Plaspy, or your own MQTT/TCP server.",
        },
      ],
    },
    solutions: {
      eyebrow: "Land & Marine Telemetry",
      title: "Built for personal cars, commercial fleets & offshore boats",
      personalTab: "Personal Anti-Theft",
      fleetTab: "Commercial Fleets",
      marineTab: "Boats & Marine",
      personal: {
        heading: "Invisible 4G LTE protection for cars, motorcycles & e-bikes.",
        desc: "At just 90 × 33.8 × 16.6 mm and 54 grams, Kestrel V1 vanishes inside motorcycle fairings, under dashboards, or inside high-voltage e-bike frames (9V–90V).",
        cards: [
          {
            title: "Instant Tow & Impact Alerts",
            desc: "3D accelerometer detects vibration, tilt, or unauthorized movement the second it happens.",
          },
          {
            title: "Remote Engine Cut-Off",
            desc: "Safely disable fuel or starter power from your phone if your vehicle is stolen.",
          },
          {
            title: "Battery Tamper Backup",
            desc: "Internal 120 mAh backup battery fires an immediate power-cut alert if wires are severed.",
          },
          {
            title: "Multi-GNSS Precision",
            desc: "GPS + BeiDou + GLONASS + QZSS locks fast even in dense urban canyons.",
          },
        ],
        vehicleName: "2024 Porsche Macan S",
        telemetrySubtitle: "KESTREL V1 • 4G LTE (-68 dBm) • 14 SATELLITES",
        accSubtitle: "Parked securely",
        feed: [
          {
            time: "Just now",
            event: "GNSS Fix: GPS + GLONASS + BDS/QZSS (1.8m CEP)",
          },
          {
            time: "12m ago",
            event: "Geofence Armed — Home Garage (50m radius)",
          },
          {
            time: "2h ago",
            event: "ACC Ignition OFF — Trip logged (18.4 km)",
          },
        ],
      },
      fleet: {
        heading: "Standardize every road asset from 12V vans to 72V machinery.",
        desc: "Eliminate mixed hardware inventories. Kestrel V1 handles 9–90V DC natively, logs routes offline in 16 MB flash memory, and streams to Kestrel Fleet Pro or your existing Traccar/ERP server.",
        cards: [
          {
            title: "Driver Behavior Scoring",
            desc: "Automatic alerts for harsh acceleration, hard braking, sharp cornering, speeding & idling.",
          },
          {
            title: "ACC Ignition & Hours",
            desc: "Accurate engine-on/off runtime tracking for maintenance schedules and fuel audits.",
          },
          {
            title: "Dual-Server & FOTA",
            desc: "Simultaneous backup server reporting and zero-touch over-the-air firmware updates.",
          },
          {
            title: "Automated Geofencing",
            desc: "Instant yard arrival/departure timestamps and after-hours movement rules.",
          },
        ],
        vehicleName: "Fleet Unit #042 — Sprinter 2500",
        telemetrySubtitle: "KESTREL V1 • 4G LTE (-68 dBm) • 14 SATELLITES",
        accSubtitle: "58 km/h • Route 9",
        feed: [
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
        ],
      },
      marine: {
        heading: "Offshore boat tracking over your Starlink — zero SIM card.",
        desc: "Cell towers vanish 10 miles offshore. Kestrel S1 Marine connects straight to your boat's Starlink Mini, Roam, or Maritime Wi-Fi to stream live SOG/COG, anchor watch, house battery voltage, and bilge alerts anywhere on earth.",
        cards: [
          {
            title: "Anchor-Drag Watch",
            desc: "Set your swing radius when anchored and receive an instant push alert if your vessel drifts.",
          },
          {
            title: "Bilge & Shore-Power Alerts",
            desc: "Dedicated marine inputs monitor high-water float switches and dock shore-power loss.",
          },
          {
            title: "12V / 24V / 48V House Bank",
            desc: "Continuous battery bank voltage telemetry warns you before a low-voltage shutdown.",
          },
          {
            title: "32 MB Passage Logger",
            desc: "Turn Starlink off overnight to save amps — S1 logs every mile and auto-uploads when Wi-Fi returns.",
          },
        ],
        vehicleName: "S/V Albatross — Lagoon 42",
        telemetrySubtitle: "KESTREL S1 MARINE • STARLINK MINI WI-FI (-52 dBm) • 18 SAT",
        accSubtitle: "Dry • Float OK",
        feed: [
          {
            time: "Just now",
            event: "Starlink Wi-Fi Active — 37.804°N, 122.465°W • SOG 0.2 kn",
          },
          {
            time: "14m ago",
            event: "Anchor Watch Armed — 35m swing radius (0m drift)",
          },
          {
            time: "3h ago",
            event: "Passage synced via Starlink (42.6 nm logged, 0 dropped)",
          },
        ],
      },
      hud: {
        armed: "ARMED",
        immobilized: "IMMOBILIZED",
        anchorWatch: "ANCHOR WATCH",
        anchorAlarm: "DRAG ALERT",
        voltageLabel: "Voltage Input",
        voltageSub: "9–90V Nominal",
        houseBankLabel: "House Bank",
        houseBankSub: "24V LiFePO4 OK",
        ignitionLabel: "ACC Ignition",
        bilgeLabel: "Bilge Sensor",
        bilgeDry: "DRY",
        locked: "LOCKED",
        on: "ON",
        off: "OFF",
        backupLabel: "Backup Cell",
        backupSub: "Ready",
        feedHeading: "Live Telemetry Feed",
        relayTitle: "Interactive Relay Preview",
        relaySubtitle: "Test the remote fuel/power cut-off command",
        restorePower: "Restore Power",
        cutPower: "Cut Fuel / Power",
        anchorTitle: "Interactive Anchor Watch",
        anchorSubtitle: "Simulate an offshore anchor-drag alert over Starlink",
        clearAnchor: "Reset Anchor Watch",
        testAnchor: "Simulate Drift Alert",
      },
    },
    inBox: {
      eyebrow: "Ready to Install",
      title: "Everything you need in one compact kit",
      subtitle:
        "Install Kestrel V1 in 15 minutes with the color-coded 4-pin harness, or wire Kestrel S1 Marine to your boat's 12V/24V/48V panel and join your Starlink Wi-Fi in 30 seconds.",
      imageAlt:
        "Kestrel hardware kit flat-lay including tracker, wiring harness, cut-off relay, and Nano SIM",
      items: [
        "Kestrel V1 (4G LTE IP66) or Kestrel S1 Marine (Starlink Wi-Fi IP68)",
        "Power (9–90V), Ground & Digital Sensor Harness (Tinned Marine on S1)",
        "Optional Cut-Off Relay (V1) or Bilge Float Switch & Deck GNSS Antenna (S1)",
        "3M VHB Mounting Pads / 316 Stainless Marine Bracket",
        "Open-Protocol Setup Guide (Kestrel Cloud, Traccar & Signal K)",
      ],
      warranty: "2-Year Hardware Warranty",
      unlocked: "Open Protocol • Zero Lock-In",
    },
    configurator: {
      eyebrow: "Configure & Order",
      title: "Build your Kestrel setup",
      subtitle:
        "Choose Kestrel V1 (4G LTE for vehicles) or Kestrel S1 Marine (Wi-Fi + GPS for boats with Starlink). Mix and match in your cart — volume discounts apply to total units.",
      modelStepTitle: "0. Select Tracker Model",
      modelStepNote: "V1 Land (4G LTE) or S1 Marine (Starlink Wi-Fi)",
      modelTabs: {
        v1: {
          name: "Kestrel V1",
          badge: "4G LTE • Land",
          tagline: "Ultra-compact IP66 tracker for cars, bikes & road fleets",
          priceLabel: "From $79",
        },
        s1: {
          name: "Kestrel S1 Marine",
          badge: "Starlink Wi-Fi • Boats",
          tagline: "Wi-Fi + GPS marine tracker for Starlink boats — zero SIM",
          priceLabel: "From $129",
        },
      },
      step1Title: "1. Choose Hardware Kit",
      oneTime: "One-time purchase",
      step2Title: "2. Cellular Region",
      fallbackNote: "4G LTE + 2G/3G fallback",
      globalMarineTitle: "2. Global Marine Connectivity (No SIM Needed)",
      globalMarineNote:
        "One global hardware SKU. Connects directly to your boat's Starlink Mini / Roam / Maritime Wi-Fi or marina Wi-Fi (2.4 GHz) with BLE phone setup — no regional LTE bands or SIM cards required.",
      globalMarineSummary: "Global Wi-Fi / Starlink (No SIM)",
      step3Title: "3. Cloud & Alerts Plan (Optional)",
      noContracts: "No contracts",
      step4Title: "4. Quantity & Fleet Volume Savings",
      fleetDiscountActive: (pct) => `${pct}% Fleet Discount Active`,
      presets: [
        { qty: 1, label: "1 unit" },
        { qty: 5, label: "5+ units (12% off)" },
        { qty: 20, label: "20+ units (20% off)" },
      ],
      inStock: "In Stock — Ships in 24h",
      dueToday: "due today",
      modelLabel: "Tracker Model",
      hardwareKitLabel: "Hardware Kit",
      cellularVariantLabel: "Connectivity",
      connectivityPlanLabel: "Cloud / App Plan",
      fleetSavingsLabel: (pct) => `Fleet Volume Savings (${pct}%)`,
      estimatedShipping: "Estimated Shipping",
      freeExpress: "Free Express",
      standardShipping: "$9 Standard",
      optionalPlanTitle: "Optional Cloud Plan",
      after30Days: (monthly) => `$${monthly}/mo after 30 days`,
      optionalPlanNote:
        "First 30 days included free. Activate only when installed — pause or cancel anytime.",
      addedToCart: "Added to Cart",
      addToCart: (qty, total) => `Add ${qty} to Cart — $${total}`,
      warranty: "2-Year Warranty",
      freeShippingNote: "Free Shipping $120+",
      perMonth: (price) => (price === 0 ? "$0 / mo" : `$${price} / mo`),
      kitsByModel: {
        v1: {
          essential: {
            name: "Essential Kit",
            tagline: "Hardwired 4G tracker ready for concealed installation",
            includes: [
              "Kestrel V1 4G LTE Tracker",
              "4-Pin Power & ACC Ignition Harness",
              "3M VHB High-Temp Mounting Pads",
              "Quick-Start Wiring Guide",
            ],
          },
          immobilizer: {
            name: "Immobilizer Pro Kit",
            tagline:
              "Adds remote fuel & power cut-off relay for anti-theft lockouts",
            badge: "Most Popular",
            includes: [
              "Everything in Essential Kit",
              "12V/24V Automotive Cut-Off Relay & Socket",
              "Tamper-Resistant Splice Connectors",
              "Priority Installation Support",
            ],
          },
        },
        s1: {
          essential: {
            name: "Marine Essential Kit",
            tagline:
              "IP68 Starlink Wi-Fi + GPS boat tracker with tinned marine wiring",
            includes: [
              "Kestrel S1 Marine Wi-Fi + Dual-Band GNSS Tracker (IP68)",
              "Tinned-Copper 12V/24V/48V Power & Sensor Harness",
              "316 Stainless Mounting Bracket & Pads",
              "Starlink Mini / Dish Wi-Fi Quick-Setup Guide",
            ],
          },
          immobilizer: {
            name: "Offshore Pro Kit",
            tagline:
              "Adds high-water bilge float sensor & external IP68 deck GNSS antenna",
            badge: "Most Popular",
            includes: [
              "Everything in Marine Essential Kit",
              "External IP68 Deck-Mount GNSS Antenna (3m Marine Cable)",
              "High-Water Bilge Float Switch Sensor",
              "Marine Adhesive Heat-Shrink Butt Connectors",
            ],
          },
        },
      },
      regions: {
        americas: {
          label: "Americas & Global",
          bands: "4G LTE Cat 1 (B2/B4/B5/B7/B12/B13/B28/B66) + 2G/3G fallback",
        },
        europe: {
          label: "Europe, UK & EMEA",
          bands: "4G LTE Cat 1 (B1/B3/B7/B8/B20/B28A) + 2G/3G fallback",
        },
      },
      plansByModel: {
        v1: {
          byo: {
            name: "Hardware Only (BYO SIM)",
            tagline:
              "Unlocked device. Bring your own Nano SIM & tracking server.",
            features: [
              "No monthly fees or lock-in",
              "Open protocol (Traccar, Plaspy, GPS-Server)",
              "USB-C & SMS configuration",
            ],
          },
          personal: {
            name: "Kestrel Personal SIM + App",
            badge: "First 30 Days Free",
            tagline:
              "Pre-installed multi-carrier Nano SIM & iOS/Android app.",
            features: [
              "10-second live tracking & trip history",
              "Instant tow, impact & power-cut alerts",
              "One-tap remote engine immobilizer",
              "Cancel anytime — no annual contract",
            ],
          },
          fleet: {
            name: "Kestrel Fleet Pro",
            tagline: "Multi-vehicle dispatch, driver scoring & API access.",
            features: [
              "5-second live updates & geofence automation",
              "Harsh braking, cornering & idle analytics",
              "Dual-server redundancy & webhook/REST API",
              "Consolidated billing & fleet admin roles",
            ],
          },
        },
        s1: {
          byo: {
            name: "Hardware Only — Open Server",
            tagline:
              "Uses your boat's Starlink or marina Wi-Fi. Zero monthly fees.",
            features: [
              "$0/mo forever — no SIM card required",
              "Open protocol (Traccar, Signal K, MQTT, Home Assistant)",
              "BLE & local Wi-Fi portal setup",
            ],
          },
          personal: {
            name: "Kestrel Marine Cloud",
            badge: "First 30 Days Free",
            tagline:
              "Live offshore map, anchor-drag & bilge alerts over your Starlink.",
            features: [
              "Live offshore SOG/COG tracking & shareable voyage link",
              "Instant anchor-drag, bilge high-water & shore-power alerts",
              "House battery voltage history & low-voltage warnings",
              "Cancel anytime — no annual contract",
            ],
          },
          fleet: {
            name: "Kestrel Charter & Fleet",
            tagline:
              "Multi-vessel live chart, cruising zones & maintenance logs.",
            features: [
              "Live fleet chart for charter boats & workboats",
              "Restricted reef/boundary geofence alerts",
              "Engine-hour tracking & REST/webhook API",
              "Consolidated vessel billing & captain roles",
            ],
          },
        },
      },
    },
    specs: {
      eyebrow: "Technical Specifications",
      title: "Hardware Spec Sheets",
      tabs: {
        v1: "Kestrel V1 (4G LTE)",
        s1: "Kestrel S1 Marine (Starlink Wi-Fi)",
      },
      byModel: {
        v1: [
          {
            category: "Connectivity",
            items: [
              {
                label: "Cellular Network",
                value: "4G LTE Cat 1 with automatic 2G/3G fallback",
              },
              {
                label: "SIM Interface",
                value: "Internal Nano SIM slot (unlocked)",
              },
              {
                label: "Antennas",
                value: "Built-in high-gain ceramic GNSS & FPC cellular",
              },
              {
                label: "Firmware Updates",
                value: "Over-the-Air (FOTA / OTA) & USB Type-C",
              },
            ],
          },
          {
            category: "Positioning & Memory",
            items: [
              {
                label: "GNSS Constellations",
                value: "GPS, BeiDou (BDS), GLONASS & QZSS",
              },
              {
                label: "Tracking Modes",
                value: "Real-time, time interval & distance interval",
              },
              {
                label: "Offline Data Buffer",
                value: "16 MB Flash memory (auto-syncs on reconnect)",
              },
              {
                label: "Server Redundancy",
                value: "Dual-server simultaneous reporting support",
              },
            ],
          },
          {
            category: "Power & Protection",
            items: [
              {
                label: "Operating Voltage",
                value: "DC 9V – 90V / 1.5A (cars, e-bikes, trucks, machinery)",
              },
              {
                label: "Backup Battery",
                value: "Built-in 120 mAh Li-Ion (~30 min tamper backup)",
              },
              {
                label: "Ingress Protection",
                value: "IP66 dust-tight & high-pressure water-jet resistant",
              },
              {
                label: "Dimensions & Weight",
                value: "90 × 33.8 × 16.6 mm  |  54 g",
              },
            ],
          },
          {
            category: "Sensors & I/O",
            items: [
              {
                label: "Motion Sensor",
                value: "Integrated 3D accelerometer (impact, tow, harsh driving)",
              },
              {
                label: "Inputs",
                value: "Configurable digital input (ACC ignition / door status)",
              },
              {
                label: "Outputs",
                value: "Remote fuel/power cut-off relay output + optional buzzer",
              },
              {
                label: "Service Port",
                value: "Sealed USB Type-C configuration interface",
              },
            ],
          },
        ],
        s1: [
          {
            category: "Starlink Wi-Fi & Setup",
            items: [
              {
                label: "Wi-Fi Uplink",
                value:
                  "2.4 GHz 802.11 b/g/n client (Starlink Mini, Roam, Maritime & Marina Wi-Fi)",
              },
              {
                label: "SIM Requirement",
                value: "None — 100% SIM-free, one global SKU",
              },
              {
                label: "Provisioning",
                value: "Bluetooth LE mobile setup + local Wi-Fi portal (multi-SSID)",
              },
              {
                label: "Open Protocols",
                value: "Kestrel Cloud, Traccar (OsmAnd/HTTP), Signal K & MQTT",
              },
            ],
          },
          {
            category: "Marine GNSS & Passage Memory",
            items: [
              {
                label: "GNSS Constellations",
                value: "Dual-band L1+L5 GPS, Galileo, BeiDou, GLONASS & QZSS",
              },
              {
                label: "Marine Telemetry",
                value: "Live SOG, COG, heading, anchor-drag swing radius & voyage logs",
              },
              {
                label: "Offline Passage Buffer",
                value: "32 MB Flash memory (logs weeks offshore when Starlink is off)",
              },
              {
                label: "GNSS Antenna",
                value: "Internal ceramic + External SMA port for IP68 deck antenna",
              },
            ],
          },
          {
            category: "Marine Power & Protection",
            items: [
              {
                label: "Operating Voltage",
                value: "DC 9V – 90V (12V, 24V & 48V marine house battery banks)",
              },
              {
                label: "Backup Battery",
                value: "Built-in 450 mAh LiFePO4 (logs & alerts on power loss)",
              },
              {
                label: "Marine Seal",
                value: "IP68 salt-spray sealed enclosure + conformal-coated PCB",
              },
              {
                label: "Dimensions & Weight",
                value: "104 × 46 × 22 mm  |  98 g  |  Tinned-copper wiring",
              },
            ],
          },
          {
            category: "Marine Sensors & I/O",
            items: [
              {
                label: "Motion & Heel Sensor",
                value: "6-axis IMU (wave roll/pitch, impact & anchor-drag assist)",
              },
              {
                label: "Digital Inputs (3×)",
                value: "High-water bilge float switch, shore-power sense & engine ignition",
              },
              {
                label: "Battery Monitor",
                value: "Precision house-bank voltage sensing (0.05V resolution)",
              },
              {
                label: "Service & Updates",
                value: "Waterproof USB Type-C & OTA firmware updates over Starlink",
              },
            ],
          },
        ],
      },
    },
    faq: {
      eyebrow: "Questions & Answers",
      title: "Frequently asked questions",
      items: [
        {
          q: "How does Kestrel S1 Marine work with Starlink on my boat?",
          a: "Kestrel S1 Marine is a pure Wi-Fi + dual-band GPS marine tracker — no cellular SIM card required. Pair it once to your Starlink Mini, Roam, or Maritime Wi-Fi (plus your home marina Wi-Fi as a second SSID) and it automatically streams live offshore position, speed, house battery voltage, anchor-drag, and bilge alerts whenever Starlink is on.",
        },
        {
          q: "What happens if I turn Starlink off overnight at anchor or on passage?",
          a: "Kestrel S1 Marine keeps logging your exact GPS track and sensor events into its 32 MB onboard Flash memory while drawing milliwatts. The second you power Starlink back on (or pull into marina Wi-Fi), the full passage uploads automatically with zero gaps.",
        },
        {
          q: "Do I have to pay a monthly subscription to use Kestrel trackers?",
          a: "No. Kestrel S1 Marine has $0/mo connectivity over your Starlink and supports open servers like Traccar, Signal K, MQTT, and Home Assistant out of the box (or add Kestrel Marine Cloud for $7/mo). Kestrel V1 ships carrier-unlocked for your own Nano SIM or our no-contract SIM + App plans.",
        },
        {
          q: "What vehicles and boats work with the 9V – 90V wide voltage input?",
          a: "Virtually anything with a battery: 12V cars, motorcycles, and small boats; 24V commercial trucks and yachts; and 48V–72V marine lithium house banks, electric tenders, e-bikes, and industrial machinery — no external step-down converter required.",
        },
        {
          q: "How does remote immobilization work safely on Kestrel V1?",
          a: "When wired with our Immobilizer Pro Relay, sending a cut-off command from the Kestrel app waits until the vehicle slows below a safe speed threshold before disabling the fuel pump or starter circuit, preventing theft without risking highway safety.",
        },
      ],
    },
    cart: {
      titleCart: "Your Cart",
      titleCheckout: "Express Checkout",
      titleConfirmed: "Order Confirmed",
      closeAria: "Close cart",
      emptyTitle: "Your cart is empty",
      emptySubtitle:
        "Configure your Kestrel V1 or S1 Marine kit to get started.",
      emptyCta: "Configure Kestrel",
      perUnitMonth: (price) => `+$${price}/mo per unit (30 days free)`,
      removeAria: "Remove item",
      decreaseAria: "Decrease quantity",
      increaseAria: "Increase quantity",
      fullNameLabel: "Full Name or Company",
      fullNamePlaceholder: "Alex Rivera",
      emailLabel: "Email for Order & App Activation",
      emailPlaceholder: "alex@example.com",
      addressLabel: "Shipping Address",
      addressPlaceholder: "1200 Harbor Way, Slip 14, San Diego, CA 92101",
      previewTitle: "Storefront Preview Checkout",
      previewNote:
        "No card is charged here. Ready to plug into Stripe Checkout when you go live.",
      subtotalLabel: "Hardware Subtotal",
      fleetDiscountLabel: (pct) => `Fleet Discount (${pct}%)`,
      shippingLabel: "Shipping",
      freeLabel: "FREE",
      dueTodayLabel: "Due Today",
      optionalRecurringLabel: "Optional Plan (starts Day 31)",
      proceedCheckout: "Proceed to Checkout",
      back: "Back",
      placeOrder: (total) => `Place Order — $${total}`,
      thankYou: (name) => `Thank you, ${name}!`,
      defaultCustomer: "Captain",
      confirmedSubtitle:
        "Your Kestrel order has been reserved and a confirmation receipt was prepared for",
      orderIdLabel: "Order ID",
      dispatchLabel: "Dispatch Window",
      dispatchValue: "Within 24 Hours",
      demoNote:
        "Demo checkout — connect Stripe or Shopify Storefront API when ready to accept live payments.",
      continueExploring: "Continue Exploring",
    },
    footer: {
      tagline:
        "Precision 4G LTE Vehicle & Starlink Wi-Fi Marine Telemetry. Built for roads and open water.",
      orderNow: "Order Now",
    },
  },

  fr: {
    nav: {
      models: "Modèles",
      capabilities: "Fonctionnalités",
      solutions: "Route & Mer",
      specs: "Fiche technique",
      faq: "FAQ",
      configureCta: "Configurer",
      cart: "Panier",
      openCartAria: "Ouvrir le panier",
    },
    hero: {
      badge: "Kestrel V1 (4G LTE Véhicules) & Nouveau Kestrel S1 Marine (Wi-Fi Starlink Bateaux)",
      titleStart: "Suivez chaque véhicule et bateau.",
      titleMuted: "Sur route et au large.",
      subtitle:
        "Télémétrie 4G LTE industrielle pour voitures et flottes, plus notre nouveau traceur marin Wi-Fi + GPS qui se connecte directement au Starlink de votre bateau — sans aucune carte SIM.",
      primaryCta: "Comparer les modèles",
      secondaryCta: "Configurer & Commander",
      imageAlt: "Traceur GPS véhicule 4G LTE compact noir mat Kestrel V1",
      stats: [
        { label: "Terre & Mer", value: "4G LTE & Wi-Fi Starlink" },
        { label: "Plage de tension", value: "DC 9V – 90V" },
        { label: "Étanchéité", value: "IP66 / IP68 Marin" },
        { label: "À partir de", value: "79 $ USD" },
      ],
    },
    lineup: {
      eyebrow: "Gamme Matérielle",
      title: "Deux traceurs dédiés à la route et à la mer",
      subtitle:
        "Choisissez Kestrel V1 pour l'antivol cellulaire 24/7 et les flottes routières, ou Kestrel S1 Marine pour les bateaux équipés de Starlink Mini, Roam ou Maritime — sans aucun forfait SIM.",
      cards: [
        {
          id: "v1",
          badge: "4G LTE • Véhicules",
          name: "Kestrel V1",
          tagline:
            "Traceur 4G LTE IP66 ultra-compact pour voitures, motos, vélos électriques et flottes routières.",
          priceFrom: "Dès 79 $",
          imageAlt: "Traceur GPS véhicule 4G LTE Kestrel V1",
          highlights: [
            "4G LTE Cat 1 + bascule automatique 2G/3G",
            "Étanche IP66 • 90 × 33,8 × 16,6 mm (54 g)",
            "Multi-GNSS (GPS, BDS, GLONASS, QZSS) + Flash 16 Mo",
            "Coupure moteur à distance + batterie de secours 120 mAh",
          ],
          cta: "Configurer Kestrel V1",
        },
        {
          id: "s1",
          badge: "NOUVEAU • Wi-Fi Starlink Bateaux",
          name: "Kestrel S1 Marine",
          tagline:
            "Traceur marin Wi-Fi + GPS double bande conçu pour Starlink Mini, Roam & Maritime. Zéro carte SIM, zéro frais d'itinérance au large.",
          priceFrom: "Dès 129 $",
          imageAlt: "Traceur GPS bateau Wi-Fi Starlink Kestrel S1 Marine",
          highlights: [
            "Liaison Wi-Fi directe sur Starlink Mini/Dish & Wi-Fi port (0 $ SIM)",
            "IP68 étanche aux embruns + PCB tropicalisé (version mondiale unique)",
            "Alarme mouillage, parc batteries (9–90V) & capteur de cale",
            "Mémoire traversée 32 Mo + batterie secours LiFePO4 450 mAh",
          ],
          cta: "Configurer Kestrel S1 Marine",
        },
      ],
    },
    features: {
      eyebrow: "Ingénierie matérielle",
      title: "Conçu pour les compartiments moteur et l'eau salée.",
      subtitle:
        "Chaque appareil Kestrel réunit protection large tension, GNSS multi-constellations, mémoire Flash hors ligne et protocole ouvert.",
      pillars: [
        {
          title: "4G LTE sur route, Wi-Fi Starlink en mer",
          desc: "Kestrel V1 garde vos voitures et camions connectés en 4G LTE ; Kestrel S1 Marine utilise le Wi-Fi Starlink de votre bateau au large sans aucune carte SIM.",
        },
        {
          title: "GNSS Multi-Constellations",
          desc: "Réception simultanée GPS, Galileo, BeiDou, GLONASS et QZSS pour une précision rapide en ville comme en haute mer.",
        },
        {
          title: "Tension large 9V – 90V",
          desc: "Branchement direct sur voitures 12V, camions 24V, parcs batteries marins 48V ou engins 72V sans convertisseur externe.",
        },
        {
          title: "IP66 Automobile / IP68 Marin",
          desc: "Boîtiers scellés conçus pour le lavage haute pression, les embruns salés, l'humidité de cale et les températures extrêmes.",
        },
        {
          title: "Mémoire Flash + Batterie de secours",
          desc: "Jusqu'à 32 Mo de mémoire pour enregistrer les trajets en tunnel ou quand Starlink est éteint, avec synchronisation automatique.",
        },
        {
          title: "Protocole ouvert & Zéro blocage",
          desc: "Utilisez Kestrel Cloud ou transmettez vers Traccar, Signal K, Home Assistant, Plaspy ou votre propre serveur MQTT/TCP.",
        },
      ],
    },
    solutions: {
      eyebrow: "Télémétrie Terre & Mer",
      title: "Pensé pour les particuliers, les flottes et les bateaux",
      personalTab: "Antivol personnel",
      fleetTab: "Flottes commerciales",
      marineTab: "Bateaux & Marine",
      personal: {
        heading: "Protection 4G LTE invisible pour voitures, motos et vélos électriques.",
        desc: "Avec seulement 90 × 33,8 × 16,6 mm et 54 grammes, Kestrel V1 disparaît dans un carénage moto, sous un tableau de bord ou dans un cadre de VAE (9V–90V).",
        cards: [
          {
            title: "Alertes remorquage & choc",
            desc: "L'accéléromètre 3D détecte immédiatement vibrations, inclinaison ou mouvement non autorisé.",
          },
          {
            title: "Coupure moteur à distance",
            desc: "Coupez le carburant ou le démarreur en toute sécurité depuis votre smartphone en cas de vol.",
          },
          {
            title: "Alerte coupure batterie",
            desc: "La batterie de secours interne de 120 mAh déclenche une alerte immédiate si les fils sont sectionnés.",
          },
          {
            title: "Précision Multi-GNSS",
            desc: "GPS + BeiDou + GLONASS + QZSS offre un verrouillage rapide même en centre-ville dense.",
          },
        ],
        vehicleName: "Porsche Macan S 2024",
        telemetrySubtitle: "KESTREL V1 • 4G LTE (-68 dBm) • 14 SATELLITES",
        accSubtitle: "Stationné en sécurité",
        feed: [
          {
            time: "À l'instant",
            event: "Position GNSS : GPS + GLONASS + BDS/QZSS (1,8 m CEP)",
          },
          {
            time: "Il y a 12 min",
            event: "Zone sécurisée activée — Garage domicile (rayon 50 m)",
          },
          {
            time: "Il y a 2 h",
            event: "Contact ACC coupé — Trajet enregistré (18,4 km)",
          },
        ],
      },
      fleet: {
        heading: "Standardisez tous vos actifs routiers, du fourgon 12V à l'engin 72V.",
        desc: "Simplifiez votre parc matériel. Kestrel V1 accepte le 9–90V DC nativement, mémorise les trajets hors ligne dans 16 Mo de flash et transmet vers Kestrel Fleet Pro ou Traccar.",
        cards: [
          {
            title: "Éco-conduite & comportement",
            desc: "Alertes automatiques d'accélération brusque, freinage d'urgence, virage serré, excès de vitesse et ralenti.",
          },
          {
            title: "Contact ACC & heures moteur",
            desc: "Suivi précis des temps d'utilisation pour planifier la maintenance et contrôler la consommation.",
          },
          {
            title: "Double serveur & FOTA",
            desc: "Envoi simultané vers deux serveurs et mises à jour firmware à distance sans intervention physique.",
          },
          {
            title: "Géorepérage automatisé",
            desc: "Horodatage instantané des entrées/sorties de dépôt et alertes d'utilisation hors horaires.",
          },
        ],
        vehicleName: "Véhicule #042 — Sprinter 2500",
        telemetrySubtitle: "KESTREL V1 • 4G LTE (-68 dBm) • 14 SATELLITES",
        accSubtitle: "58 km/h • Route 9",
        feed: [
          {
            time: "À l'instant",
            event: "Score conducteur : 97/100 — Aucun freinage brusque",
          },
          {
            time: "Il y a 18 min",
            event: "Entrée zone — Hub Logistique Ouest Quai 4",
          },
          {
            time: "Il y a 1 h",
            event: "Mémoire 16 Mo synchronisée (0 paquet perdu)",
          },
        ],
      },
      marine: {
        heading: "Suivi bateau au large via votre Starlink — zéro carte SIM.",
        desc: "La 4G disparaît à 10 milles des côtes. Kestrel S1 Marine se connecte directement au Wi-Fi Starlink Mini, Roam ou Maritime de votre bateau pour suivre SOG/COG, mouillage, batteries de service et eau de cale partout dans le monde.",
        cards: [
          {
            title: "Alarme de mouillage",
            desc: "Définissez votre rayon d'évitage au mouillage et recevez une alerte instantanée si l'ancre chasse.",
          },
          {
            title: "Alertes cale & courant de quai",
            desc: "Entrées marines dédiées pour flotteur de pompe de cale et coupure de prise de quai.",
          },
          {
            title: "Parc batteries 12V / 24V / 48V",
            desc: "Mesure continue de la tension de service pour prévenir toute décharge profonde.",
          },
          {
            title: "Journal de traversée 32 Mo",
            desc: "Coupez Starlink la nuit pour économiser vos batteries : S1 enregistre chaque mille et synchronise dès le retour du Wi-Fi.",
          },
        ],
        vehicleName: "Voilier Albatross — Lagoon 42",
        telemetrySubtitle: "KESTREL S1 MARINE • WI-FI STARLINK MINI (-52 dBm) • 18 SAT",
        accSubtitle: "Sèche • Flotteur OK",
        feed: [
          {
            time: "À l'instant",
            event: "Wi-Fi Starlink actif — 43.296°N, 5.369°E • SOG 0,2 nd",
          },
          {
            time: "Il y a 14 min",
            event: "Veille mouillage armée — Rayon 35 m (dérive 0 m)",
          },
          {
            time: "Il y a 3 h",
            event: "Traversée synchronisée via Starlink (42,6 NM, 0 perte)",
          },
        ],
      },
      hud: {
        armed: "ARMÉ",
        immobilized: "IMMOBILISÉ",
        anchorWatch: "MOUILLAGE OK",
        anchorAlarm: "ALERTE DÉRIVE",
        voltageLabel: "Tension d'entrée",
        voltageSub: "9–90V Nominal",
        houseBankLabel: "Parc batteries",
        houseBankSub: "24V LiFePO4 OK",
        ignitionLabel: "Contact ACC",
        bilgeLabel: "Capteur cale",
        bilgeDry: "SÈCHE",
        locked: "VERROUILLÉ",
        on: "ACTIF",
        off: "COUPÉ",
        backupLabel: "Batterie secours",
        backupSub: "Prête",
        feedHeading: "Flux télémétrie en direct",
        relayTitle: "Aperçu du relais à distance",
        relaySubtitle: "Testez la commande de coupure carburant / alimentation",
        restorePower: "Rétablir le courant",
        cutPower: "Couper carburant / courant",
        anchorTitle: "Veille de mouillage interactive",
        anchorSubtitle: "Simulez une alerte d'ancre qui chasse via Starlink",
        clearAnchor: "Réinitialiser le mouillage",
        testAnchor: "Simuler une dérive",
      },
    },
    inBox: {
      eyebrow: "Prêt à installer",
      title: "Tout le nécessaire dans un kit compact",
      subtitle:
        "Installez Kestrel V1 en 15 minutes avec son faisceau 4 fils, ou branchez Kestrel S1 Marine sur votre tableau 12V/24V/48V et connectez-le au Wi-Fi Starlink en 30 secondes.",
      imageAlt:
        "Kit matériel Kestrel vu de dessus avec traceur, faisceau de câblage, relais coupe-circuit et carte Nano SIM",
      items: [
        "Traceur Kestrel V1 (4G LTE IP66) ou Kestrel S1 Marine (Wi-Fi Starlink IP68)",
        "Faisceau Alimentation (9–90V), Masse & Capteurs (cuivre étamé marin sur S1)",
        "Relais coupe-circuit en option (V1) ou capteur de cale & antenne pont GNSS (S1)",
        "Adhésifs 3M VHB / Support inox marin 316",
        "Guide protocole ouvert (Kestrel Cloud, Traccar & Signal K)",
      ],
      warranty: "Garantie matériel 2 ans",
      unlocked: "Protocole ouvert • Sans blocage",
    },
    configurator: {
      eyebrow: "Configurer & Commander",
      title: "Composez votre pack Kestrel",
      subtitle:
        "Choisissez Kestrel V1 (4G LTE pour véhicules) ou Kestrel S1 Marine (Wi-Fi + GPS pour bateaux avec Starlink). Mélangez dans votre panier — les remises flottes s'appliquent au total.",
      modelStepTitle: "0. Choisir le modèle de traceur",
      modelStepNote: "V1 Route (4G LTE) ou S1 Marine (Wi-Fi Starlink)",
      modelTabs: {
        v1: {
          name: "Kestrel V1",
          badge: "4G LTE • Route",
          tagline: "Traceur IP66 ultra-compact pour voitures, motos & flottes",
          priceLabel: "Dès 79 $",
        },
        s1: {
          name: "Kestrel S1 Marine",
          badge: "Wi-Fi Starlink • Bateaux",
          tagline: "Traceur marin Wi-Fi + GPS pour bateaux Starlink — sans SIM",
          priceLabel: "Dès 129 $",
        },
      },
      step1Title: "1. Choisir le kit matériel",
      oneTime: "Achat unique",
      step2Title: "2. Zone cellulaire",
      fallbackNote: "4G LTE + secours 2G/3G",
      globalMarineTitle: "2. Connectivité Marine Mondiale (Sans carte SIM)",
      globalMarineNote:
        "Modèle mondial unique. Se connecte directement au Wi-Fi Starlink Mini / Roam / Maritime ou au Wi-Fi du port (2,4 GHz) avec configuration Bluetooth — aucune bande LTE ni carte SIM requise.",
      globalMarineSummary: "Wi-Fi / Starlink Mondial (Sans SIM)",
      step3Title: "3. Cloud & Alertes (Optionnel)",
      noContracts: "Sans engagement",
      step4Title: "4. Quantité & Remises flottes",
      fleetDiscountActive: (pct) => `Remise flotte -${pct}% appliquée`,
      presets: [
        { qty: 1, label: "1 unité" },
        { qty: 5, label: "5+ unités (-12%)" },
        { qty: 20, label: "20+ unités (-20%)" },
      ],
      inStock: "En stock — Expédié sous 24h",
      dueToday: "à régler aujourd'hui",
      modelLabel: "Modèle de traceur",
      hardwareKitLabel: "Kit matériel",
      cellularVariantLabel: "Connectivité",
      connectivityPlanLabel: "Forfait Cloud / App",
      fleetSavingsLabel: (pct) => `Remise volume flotte (-${pct}%)`,
      estimatedShipping: "Livraison estimée",
      freeExpress: "Express Offerte",
      standardShipping: "9 $ Standard",
      optionalPlanTitle: "Forfait Cloud optionnel",
      after30Days: (monthly) => `${monthly} $/mois après 30 jours`,
      optionalPlanNote:
        "30 premiers jours offerts. Activation uniquement lors de l'installation — pause ou résiliation à tout moment.",
      addedToCart: "Ajouté au panier",
      addToCart: (qty, total) => `Ajouter ${qty} au panier — ${total} $`,
      warranty: "Garantie 2 ans",
      freeShippingNote: "Livraison offerte dès 120 $",
      perMonth: (price) => (price === 0 ? "0 $ / mois" : `${price} $ / mois`),
      kitsByModel: {
        v1: {
          essential: {
            name: "Kit Essentiel",
            tagline: "Traceur 4G filaire prêt pour une installation dissimulée",
            includes: [
              "Traceur 4G LTE Kestrel V1",
              "Faisceau 4 fils Alimentation & Contact ACC",
              "Adhésifs haute température 3M VHB",
              "Guide de câblage rapide",
            ],
          },
          immobilizer: {
            name: "Kit Antidémarrage Pro",
            tagline:
              "Ajoute le relais coupe-circuit carburant/alimentation à distance",
            badge: "Le plus choisi",
            includes: [
              "Tout le contenu du Kit Essentiel",
              "Relais coupe-circuit automobile 12V/24V & support",
              "Connecteurs d'épissure sécurisés",
              "Support d'installation prioritaire",
            ],
          },
        },
        s1: {
          essential: {
            name: "Kit Essentiel Marin",
            tagline:
              "Traceur bateau Wi-Fi Starlink + GPS IP68 avec faisceau marin étamé",
            includes: [
              "Traceur Wi-Fi + GNSS double bande Kestrel S1 Marine (IP68)",
              "Faisceau cuivre étamé 12V/24V/48V & capteurs",
              "Support inox marin 316 & adhésifs",
              "Guide rapide Wi-Fi Starlink Mini / Dish",
            ],
          },
          immobilizer: {
            name: "Kit Hauturier Pro",
            tagline:
              "Ajoute le capteur flotteur de cale & l'antenne GNSS de pont IP68",
            badge: "Le plus choisi",
            includes: [
              "Tout le contenu du Kit Essentiel Marin",
              "Antenne GNSS externe de pont IP68 (câble marin 3 m)",
              "Capteur flotteur niveau d'eau de cale",
              "Manchons thermorétractables étanches qualité marine",
            ],
          },
        },
      },
      regions: {
        americas: {
          label: "Amériques & International",
          bands: "4G LTE Cat 1 (B2/B4/B5/B7/B12/B13/B28/B66) + bascule 2G/3G",
        },
        europe: {
          label: "Europe, Royaume-Uni & EMEA",
          bands: "4G LTE Cat 1 (B1/B3/B7/B8/B20/B28A) + bascule 2G/3G",
        },
      },
      plansByModel: {
        v1: {
          byo: {
            name: "Matériel seul (Votre propre SIM)",
            tagline:
              "Boîtier débloqué. Utilisez votre propre Nano SIM et serveur GPS.",
            features: [
              "Aucun abonnement mensuel",
              "Protocole ouvert (Traccar, Plaspy, GPS-Server)",
              "Configuration USB-C & SMS",
            ],
          },
          personal: {
            name: "Kestrel SIM Perso + App",
            badge: "30 premiers jours offerts",
            tagline:
              "Nano SIM multi-opérateurs préinstallée & application iOS/Android.",
            features: [
              "Suivi temps réel 10 s & historique des trajets",
              "Alertes instantanées remorquage, choc et coupure",
              "Coupure moteur à distance en un geste",
              "Sans engagement — résiliable à tout moment",
            ],
          },
          fleet: {
            name: "Kestrel Flotte Pro",
            tagline: "Gestion multi-véhicules, score conducteur & accès API.",
            features: [
              "Suivi 5 s & automatisation des zones géographiques",
              "Analyse freinages brusques, virages et temps au ralenti",
              "Double serveur & API REST / webhooks",
              "Facturation consolidée et rôles administrateurs",
            ],
          },
        },
        s1: {
          byo: {
            name: "Matériel seul — Serveur ouvert",
            tagline:
              "Utilise le Wi-Fi Starlink ou du port. Zéro abonnement mensuel.",
            features: [
              "0 $/mois à vie — aucune carte SIM requise",
              "Protocole ouvert (Traccar, Signal K, MQTT, Home Assistant)",
              "Configuration Bluetooth & portail Wi-Fi local",
            ],
          },
          personal: {
            name: "Kestrel Marine Cloud",
            badge: "30 premiers jours offerts",
            tagline:
              "Carte hauturière, alertes mouillage et cale via votre Starlink.",
            features: [
              "Suivi SOG/COG au large & lien de traversée partageable",
              "Alertes mouillage, eau de cale & coupure courant de quai",
              "Historique tension batteries & alerte tension basse",
              "Sans engagement — résiliable à tout moment",
            ],
          },
          fleet: {
            name: "Kestrel Charter & Flotte",
            tagline:
              "Carte multi-navires, zones de navigation & journal de maintenance.",
            features: [
              "Carte temps réel pour flottes charter et navires pro",
              "Alertes zones interdites / récifs",
              "Suivi heures moteur & API REST / webhooks",
              "Facturation consolidée et rôles skippers",
            ],
          },
        },
      },
    },
    specs: {
      eyebrow: "Caractéristiques techniques",
      title: "Fiches matérielles",
      tabs: {
        v1: "Kestrel V1 (4G LTE)",
        s1: "Kestrel S1 Marine (Wi-Fi Starlink)",
      },
      byModel: {
        v1: [
          {
            category: "Connectivité",
            items: [
              {
                label: "Réseau cellulaire",
                value: "4G LTE Cat 1 avec bascule automatique 2G/3G",
              },
              {
                label: "Interface SIM",
                value: "Emplacement Nano SIM interne (débloqué)",
              },
              {
                label: "Antennes",
                value:
                  "Antenne GNSS céramique haute sensibilité & FPC cellulaire intégrées",
              },
              {
                label: "Mises à jour firmware",
                value: "À distance (FOTA / OTA) & USB Type-C",
              },
            ],
          },
          {
            category: "Positionnement & Mémoire",
            items: [
              {
                label: "Constellations GNSS",
                value: "GPS, BeiDou (BDS), GLONASS & QZSS",
              },
              {
                label: "Modes de suivi",
                value: "Temps réel, par intervalle de temps ou de distance",
              },
              {
                label: "Mémoire hors ligne",
                value:
                  "Mémoire Flash 16 Mo (synchronisation auto au retour réseau)",
              },
              {
                label: "Redondance serveur",
                value: "Envoi simultané vers deux serveurs",
              },
            ],
          },
          {
            category: "Alimentation & Protection",
            items: [
              {
                label: "Tension d'utilisation",
                value: "DC 9V – 90V / 1,5A (voitures, VAE, camions, engins)",
              },
              {
                label: "Batterie de secours",
                value: "Li-Ion 120 mAh intégrée (~30 min d'alerte coupure)",
              },
              {
                label: "Indice de protection",
                value:
                  "IP66 étanche à la poussière et aux jets d'eau puissants",
              },
              {
                label: "Dimensions & Poids",
                value: "90 × 33,8 × 16,6 mm  |  54 g",
              },
            ],
          },
          {
            category: "Capteurs & Entrées/Sorties",
            items: [
              {
                label: "Capteur de mouvement",
                value:
                  "Accéléromètre 3D intégré (choc, remorquage, conduite brusque)",
              },
              {
                label: "Entrées",
                value:
                  "Entrée numérique configurable (contact ACC / état portière)",
              },
              {
                label: "Sorties",
                value:
                  "Sortie relais coupe-circuit à distance + buzzer optionnel",
              },
              {
                label: "Port de service",
                value: "Port USB Type-C étanche pour configuration",
              },
            ],
          },
        ],
        s1: [
          {
            category: "Wi-Fi Starlink & Configuration",
            items: [
              {
                label: "Liaison Wi-Fi",
                value:
                  "Client 2,4 GHz 802.11 b/g/n (Starlink Mini, Roam, Maritime & Port)",
              },
              {
                label: "Carte SIM",
                value: "Aucune — 100 % sans SIM, version mondiale unique",
              },
              {
                label: "Configuration",
                value:
                  "Bluetooth LE via smartphone + portail Wi-Fi local (multi-SSID)",
              },
              {
                label: "Protocoles ouverts",
                value: "Kestrel Cloud, Traccar (OsmAnd/HTTP), Signal K & MQTT",
              },
            ],
          },
          {
            category: "GNSS Marin & Mémoire Traversée",
            items: [
              {
                label: "Constellations GNSS",
                value:
                  "Double bande L1+L5 GPS, Galileo, BeiDou, GLONASS & QZSS",
              },
              {
                label: "Télémétrie marine",
                value:
                  "SOG, COG, cap, rayon de mouillage & journaux de navigation",
              },
              {
                label: "Mémoire hors ligne",
                value:
                  "Flash 32 Mo (enregistre des semaines au large Starlink éteint)",
              },
              {
                label: "Antenne GNSS",
                value: "Céramique interne + Port SMA pour antenne de pont IP68",
              },
            ],
          },
          {
            category: "Alimentation & Protection Marine",
            items: [
              {
                label: "Tension d'utilisation",
                value: "DC 9V – 90V (parcs batteries marins 12V, 24V & 48V)",
              },
              {
                label: "Batterie de secours",
                value: "LiFePO4 450 mAh intégrée (alerte coupure d'alimentation)",
              },
              {
                label: "Étanchéité marine",
                value: "Boîtier IP68 résistant aux embruns + PCB tropicalisé",
              },
              {
                label: "Dimensions & Poids",
                value: "104 × 46 × 22 mm  |  98 g  |  Câblage cuivre étamé",
              },
            ],
          },
          {
            category: "Capteurs Marins & E/S",
            items: [
              {
                label: "Capteur de gîte & chocs",
                value: "IMU 6 axes (roulis/tangage, choc & assistance mouillage)",
              },
              {
                label: "Entrées numériques (3×)",
                value:
                  "Flotteur d'eau de cale, détection courant de quai & contact moteur",
              },
              {
                label: "Moniteur batterie",
                value: "Mesure de tension parc de service (précision 0,05 V)",
              },
              {
                label: "Mises à jour",
                value: "USB Type-C étanche & mises à jour OTA via Starlink",
              },
            ],
          },
        ],
      },
    },
    faq: {
      eyebrow: "Questions fréquentes",
      title: "Foire aux questions",
      items: [
        {
          q: "Comment fonctionne Kestrel S1 Marine avec Starlink sur mon bateau ?",
          a: "Kestrel S1 Marine est un traceur purement Wi-Fi + GPS double bande — aucune carte SIM requise. Connectez-le une fois au Wi-Fi de votre Starlink Mini, Roam ou Maritime (plus le Wi-Fi de votre port en secours) et il transmet automatiquement position au large, vitesse, tension batteries, alarme mouillage et eau de cale.",
        },
        {
          q: "Que se passe-t-il si j'éteins Starlink la nuit au mouillage ou en traversée ?",
          a: "Kestrel S1 Marine continue d'enregistrer votre trace GPS exacte et vos capteurs dans ses 32 Mo de mémoire Flash en consommant quelques milliwatts. Dès que Starlink est rallumé (ou au retour au port), toute la traversée est synchronisée sans aucun trou.",
        },
        {
          q: "Dois-je payer un abonnement mensuel pour utiliser les traceurs Kestrel ?",
          a: "Non. Kestrel S1 Marine fonctionne à 0 $/mois sur votre Starlink avec les serveurs ouverts Traccar, Signal K, MQTT et Home Assistant (ou Kestrel Marine Cloud à 7 $/mois en option). Kestrel V1 est livré débloqué pour votre propre SIM ou nos forfaits sans engagement.",
        },
        {
          q: "Quels véhicules et bateaux sont compatibles avec l'entrée 9V – 90V ?",
          a: "Pratiquement tout ce qui possède une batterie : voitures, motos et vedettes 12V ; camions et yachts 24V ; parcs batteries lithium marins 48V, annexes électriques, VAE et engins 72V, sans convertisseur externe.",
        },
        {
          q: "Comment fonctionne la coupure moteur à distance sur Kestrel V1 ?",
          a: "Avec notre relais Antidémarrage Pro, la commande envoyée depuis l'application attend que le véhicule ralentisse sous un seuil sécuritaire avant de couper la pompe à carburant ou le démarreur.",
        },
      ],
    },
    cart: {
      titleCart: "Votre panier",
      titleCheckout: "Commande express",
      titleConfirmed: "Commande confirmée",
      closeAria: "Fermer le panier",
      emptyTitle: "Votre panier est vide",
      emptySubtitle:
        "Configurez votre kit Kestrel V1 ou S1 Marine pour commencer.",
      emptyCta: "Configurer Kestrel",
      perUnitMonth: (price) => `+${price} $/mois par unité (30 j offerts)`,
      removeAria: "Retirer l'article",
      decreaseAria: "Diminuer la quantité",
      increaseAria: "Augmenter la quantité",
      fullNameLabel: "Nom complet ou Entreprise",
      fullNamePlaceholder: "Camille Laurent",
      emailLabel: "E-mail pour le suivi et l'activation",
      emailPlaceholder: "camille@exemple.fr",
      addressLabel: "Adresse de livraison",
      addressPlaceholder: "Quai du Port, Ponton 14, 13002 Marseille, France",
      previewTitle: "Aperçu de commande (démo)",
      previewNote:
        "Aucune carte n'est débitée ici. Prêt à être connecté à Stripe Checkout lors de la mise en ligne.",
      subtotalLabel: "Sous-total matériel",
      fleetDiscountLabel: (pct) => `Remise flotte (-${pct}%)`,
      shippingLabel: "Livraison",
      freeLabel: "OFFERTE",
      dueTodayLabel: "Total à régler",
      optionalRecurringLabel: "Forfait optionnel (débute au jour 31)",
      proceedCheckout: "Passer la commande",
      back: "Retour",
      placeOrder: (total) => `Confirmer — ${total} $`,
      thankYou: (name) => `Merci, ${name} !`,
      defaultCustomer: "Capitaine",
      confirmedSubtitle:
        "Votre commande Kestrel a bien été enregistrée et un récapitulatif a été préparé pour",
      orderIdLabel: "N° de commande",
      dispatchLabel: "Expédition",
      dispatchValue: "Sous 24 heures",
      demoNote:
        "Paiement de démonstration — connectez Stripe ou Shopify Storefront API pour encaisser en production.",
      continueExploring: "Continuer la visite",
    },
    footer: {
      tagline:
        "Télémétrie 4G LTE Véhicules & Wi-Fi Starlink Marine. Conçu pour la route et le large.",
      orderNow: "Commander",
    },
  },
};
