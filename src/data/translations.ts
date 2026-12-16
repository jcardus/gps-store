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
    hud: {
      armed: string;
      immobilized: string;
      voltageLabel: string;
      voltageSub: string;
      ignitionLabel: string;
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
      solutions: "Personal & Fleet",
      specs: "Tech Specs",
      faq: "FAQ",
      configureCta: "Configure",
      cart: "Cart",
      openCartAria: "Open shopping cart",
    },
    hero: {
      badge: "Kestrel V1 (4G LTE) & New Kestrel S1 (Starlink Satellite)",
      titleStart: "Know where every vehicle is.",
      titleMuted: "Even beyond cell coverage.",
      subtitle:
        "Industrial-grade 4G LTE and Starlink satellite GPS telemetry built for personal anti-theft, overland expeditions, and commercial fleets — with optional no-contract plans.",
      primaryCta: "Compare Models",
      secondaryCta: "Configure & Order",
      imageAlt: "Kestrel V1 compact matte-black 4G LTE GPS vehicle tracker",
      stats: [
        { label: "Connectivity", value: "4G LTE & Starlink LEO" },
        { label: "Voltage Range", value: "DC 9V – 90V" },
        { label: "Weather Seal", value: "IP66 / IP67 Sealed" },
        { label: "Starting From", value: "$79 USD" },
      ],
    },
    lineup: {
      eyebrow: "Hardware Lineup",
      title: "Choose the right tracker for your terrain",
      subtitle:
        "Every Kestrel unit shares our 9–90V wide-voltage architecture, remote immobilization, and open-protocol freedom. Step up to Kestrel S1 when your routes leave cellular towers behind.",
      cards: [
        {
          id: "v1",
          badge: "4G LTE Flagship",
          name: "Kestrel V1",
          tagline:
            "Ultra-compact IP66 4G LTE tracker for daily drivers, motorcycles, e-bikes, and urban/highway fleets.",
          priceFrom: "From $79",
          imageAlt: "Kestrel V1 4G LTE vehicle GPS tracker",
          highlights: [
            "4G LTE Cat 1 + automatic 2G/3G fallback",
            "IP66 weatherproof • 90 × 33.8 × 16.6 mm (54 g)",
            "Multi-GNSS (GPS, BDS, GLONASS, QZSS) + 16 MB Flash",
            "DC 9V–90V input + 120 mAh tamper backup cell",
          ],
          cta: "Configure Kestrel V1",
        },
        {
          id: "s1",
          badge: "NEW • Starlink Satellite",
          name: "Kestrel S1",
          tagline:
            "Dual-mode Starlink Direct-to-Cell, Starlink Mini/Dish bridge & 4G LTE tracker for off-grid, overland, and remote fleets.",
          priceFrom: "From $199",
          imageAlt: "Kestrel S1 Starlink satellite and 4G LTE vehicle GPS tracker",
          highlights: [
            "Starlink Direct-to-Cell LEO + Starlink Dish Wi-Fi bridge + 4G LTE",
            "Rugged IP67 submersion-rated • 104 × 46 × 22 mm (98 g)",
            "Dual-band L1+L5 GNSS + 6-axis IMU + 32 MB Flash",
            "DC 9V–90V input + 450 mAh LiFePO4 backup (~2h)",
          ],
          cta: "Configure Kestrel S1",
        },
      ],
    },
    features: {
      eyebrow: "Hardware Engineering",
      title: "Built like automotive equipment, not a disposable gadget.",
      subtitle:
        "Whether you choose Kestrel V1 on 4G LTE or Kestrel S1 with Starlink satellite failover, every unit is engineered for harsh under-hood and off-grid environments.",
      pillars: [
        {
          title: "4G LTE + Starlink Satellite Failover",
          desc: "Kestrel V1 delivers 4G LTE with 2G/3G fallback; Kestrel S1 adds Starlink Direct-to-Cell and Starlink Mini/Dish Wi-Fi bridging for zero dead zones.",
        },
        {
          title: "Multi-Constellation GNSS",
          desc: "Simultaneous GPS, BeiDou, GLONASS, Galileo, and QZSS reception delivers rapid cold starts and pinpoint accuracy.",
        },
        {
          title: "9V – 90V Wide Voltage",
          desc: "Direct hardwire into 12V cars and motorcycles, 24V commercial trucks, or 48V–72V e-bikes and industrial equipment.",
        },
        {
          title: "IP66 / IP67 Sealed Enclosures",
          desc: "Engineered to withstand road spray, dust, pressure washes, river crossings, and extreme under-hood temperatures.",
        },
        {
          title: "Offline Flash + Tamper Backup Cell",
          desc: "Up to 32 MB Flash logs waypoints in tunnels and fires instant tamper alerts from the built-in backup battery if wires are cut.",
        },
        {
          title: "Open Protocol & FOTA Updates",
          desc: "Use Kestrel Cloud or point directly to Traccar, Plaspy, or your own server — with over-the-air firmware upgrades.",
        },
      ],
    },
    solutions: {
      eyebrow: "One Hardware Platform",
      title: "Engineered for personal security & commercial fleets",
      personalTab: "Personal Anti-Theft",
      fleetTab: "Commercial Fleets",
      personal: {
        heading: "Invisible protection for cars, motorcycles, e-bikes & overlanders.",
        desc: "Hide Kestrel V1 inside motorcycle fairings or dashboards, or equip expedition rigs and boats with Kestrel S1 for continuous Starlink tracking far beyond cell towers.",
        cards: [
          {
            title: "Instant Tow & Impact Alerts",
            desc: "Multi-axis motion sensors detect vibration, tilt, or unauthorized movement the second it happens.",
          },
          {
            title: "Remote Engine Cut-Off",
            desc: "Safely disable fuel or starter power from your phone over 4G LTE or Starlink satellite.",
          },
          {
            title: "Battery Tamper Backup",
            desc: "Internal backup battery fires an immediate power-cut alert if main vehicle wires are severed.",
          },
          {
            title: "Off-Grid Starlink Ready",
            desc: "Kestrel S1 stays reachable across mountains, deserts, and coastal routes with zero cellular service.",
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
        heading: "Standardize every asset from urban vans to remote machinery.",
        desc: "Mix Kestrel V1 for metro routes and Kestrel S1 for remote mining, forestry, maritime, and cross-country logistics — all managed in one dashboard or your existing Traccar/ERP server.",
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
            title: "Starlink Remote Failover",
            desc: "Deploy Kestrel S1 on remote sites to keep live telemetry flowing when cellular drops.",
          },
          {
            title: "Automated Geofencing",
            desc: "Instant yard arrival/departure timestamps and after-hours movement rules.",
          },
        ],
        vehicleName: "Fleet Unit #042 — Overland Support",
        telemetrySubtitle: "KESTREL S1 • STARLINK LEO LINK • 18 SATELLITES",
        accSubtitle: "58 km/h • Remote Corridor",
        feed: [
          {
            time: "Just now",
            event: "Starlink Direct-to-Cell active — 0% packet loss",
          },
          {
            time: "18m ago",
            event: "Entered Geofence — North Mining Depot Gate 2",
          },
          {
            time: "1h ago",
            event: "Driver Score: 97/100 — Zero harsh braking events",
          },
        ],
      },
      hud: {
        armed: "ARMED",
        immobilized: "IMMOBILIZED",
        voltageLabel: "Voltage Input",
        voltageSub: "9–90V Nominal",
        ignitionLabel: "ACC Ignition",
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
      },
    },
    inBox: {
      eyebrow: "Ready to Install",
      title: "Everything you need in one compact kit",
      subtitle:
        "Conceal Kestrel V1 or S1 in 15 minutes using the color-coded 4-pin harness. Upgrade to the Immobilizer Pro Kit to include the 12V/24V cut-off relay for remote engine lockouts.",
      imageAlt:
        "Kestrel hardware kit flat-lay including tracker, wiring harness, cut-off relay, and Nano SIM",
      items: [
        "Kestrel V1 (IP66) or Kestrel S1 Starlink (IP67) pre-tested tracker",
        "Braided 4-Pin Power (9–90V), Ground, ACC Ignition & Relay Harness",
        "External Low-Profile Sky-View Antenna (included with Kestrel S1)",
        "Optional 12V/24V Remote Fuel/Power Cut-Off Relay & Socket",
        "Pre-installed Kestrel Multi-Carrier / Starlink-ready Nano SIM (optional)",
      ],
      warranty: "2-Year Hardware Warranty",
      unlocked: "Carrier-Unlocked Hardware",
    },
    configurator: {
      eyebrow: "Configure & Order",
      title: "Build your Kestrel setup",
      subtitle:
        "Choose Kestrel V1 (4G LTE) or Kestrel S1 (Starlink Satellite + 4G LTE). Mix and match in your cart — fleet discounts apply automatically to total units.",
      modelStepTitle: "0. Select Tracker Model",
      modelStepNote: "V1 Cellular or S1 Starlink",
      modelTabs: {
        v1: {
          name: "Kestrel V1",
          badge: "4G LTE",
          tagline: "Ultra-compact IP66 tracker for everyday & fleet vehicles",
          priceLabel: "From $79",
        },
        s1: {
          name: "Kestrel S1",
          badge: "Starlink + 4G",
          tagline: "Off-grid Starlink LEO satellite + Dish bridge + IP67 rugged",
          priceLabel: "From $199",
        },
      },
      step1Title: "1. Choose Hardware Kit",
      oneTime: "One-time purchase",
      step2Title: "2. Cellular Region",
      fallbackNote: "4G LTE + fallback",
      step3Title: "3. Connectivity & Tracking App (Optional)",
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
      cellularVariantLabel: "Cellular Variant",
      connectivityPlanLabel: "Connectivity Plan",
      fleetSavingsLabel: (pct) => `Fleet Volume Savings (${pct}%)`,
      estimatedShipping: "Estimated Shipping",
      freeExpress: "Free Express",
      standardShipping: "$9 Standard",
      optionalPlanTitle: "Optional Connectivity Plan",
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
            name: "Overland Essential Kit",
            tagline:
              "Starlink + 4G LTE tracker with external high-gain sky-view antenna",
            includes: [
              "Kestrel S1 Starlink + 4G LTE Tracker (IP67)",
              "External Sky-View Satellite/GNSS SMA Antenna",
              "4-Pin Power (9–90V) & ACC Ignition Harness",
              "Starlink Mini / Dish Wi-Fi Bridge Setup Guide",
            ],
          },
          immobilizer: {
            name: "Satellite Immobilizer Pro Kit",
            tagline:
              "Adds heavy-duty remote cut-off relay & IP67 waterproof splice kit",
            badge: "Most Popular",
            includes: [
              "Everything in Overland Essential Kit",
              "12V/24V Heavy-Duty Cut-Off Relay & Sealed Socket",
              "IP67 Heat-Shrink Waterproof Splice Kit",
              "Priority Fleet & Expedition Support",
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
            name: "Hardware Only (BYO SIM / Starlink Dish)",
            tagline:
              "Connect through your own Starlink Mini/Dish Wi-Fi or unlocked Nano SIM.",
            features: [
              "Zero monthly fees — uses your Starlink dish or SIM",
              "Open protocol (Traccar, Plaspy, MQTT/TCP)",
              "USB-C & local Wi-Fi configuration",
            ],
          },
          personal: {
            name: "Kestrel Satellite Personal",
            badge: "First 30 Days Free",
            tagline:
              "4G LTE + Starlink Direct-to-Cell roaming SIM & iOS/Android app.",
            features: [
              "Automatic cellular-to-Starlink LEO failover",
              "Off-grid SOS, tow & power-cut satellite alerts",
              "Remote engine immobilizer over LTE or Starlink",
              "Cancel anytime — no annual contract",
            ],
          },
          fleet: {
            name: "Kestrel Satellite Fleet Pro",
            tagline:
              "Remote fleet dispatch, satellite ping failover & API webhooks.",
            features: [
              "5s LTE + continuous off-grid Starlink satellite pings",
              "6-axis IMU harsh driving & rollover detection",
              "Dual-server redundancy & REST/webhook telemetry",
              "Consolidated billing for remote & mixed fleets",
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
        s1: "Kestrel S1 (Starlink + 4G)",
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
            category: "Satellite & Cellular Connectivity",
            items: [
              {
                label: "Starlink Direct-to-Cell",
                value: "Built-in LEO satellite LTE band support with auto-failover",
              },
              {
                label: "Starlink Dish Bridge",
                value: "Dual-band Wi-Fi client for Starlink Mini & Standard Dish",
              },
              {
                label: "Cellular Modem",
                value: "4G LTE Cat 1 + 2G/3G fallback (unlocked Nano SIM + eSIM)",
              },
              {
                label: "Antennas",
                value: "Internal + External SMA sky-view satellite/GNSS antenna",
              },
            ],
          },
          {
            category: "Positioning & Memory",
            items: [
              {
                label: "GNSS Constellations",
                value: "Dual-band L1+L5 GPS, Galileo, BeiDou, GLONASS & QZSS",
              },
              {
                label: "Tracking Modes",
                value: "Real-time LTE, adaptive satellite interval & geofence",
              },
              {
                label: "Offline Data Buffer",
                value: "32 MB Flash memory (auto-syncs over LTE or Starlink)",
              },
              {
                label: "Server Redundancy",
                value: "Dual-server reporting + MQTT/REST & Traccar compatible",
              },
            ],
          },
          {
            category: "Power & Rugged Protection",
            items: [
              {
                label: "Operating Voltage",
                value: "DC 9V – 90V / 2.0A (4×4s, boats, trucks, off-grid rigs)",
              },
              {
                label: "Backup Battery",
                value: "Built-in 450 mAh high-temp LiFePO4 (~2h off-grid backup)",
              },
              {
                label: "Ingress Protection",
                value: "IP67 submersion-rated, UV-stabilized rugged enclosure",
              },
              {
                label: "Dimensions & Weight",
                value: "104 × 46 × 22 mm  |  98 g",
              },
            ],
          },
          {
            category: "Sensors & I/O",
            items: [
              {
                label: "Motion Sensor",
                value: "6-axis IMU (3D accelerometer + gyroscope, rollover/crash)",
              },
              {
                label: "Inputs",
                value: "2× configurable digital inputs (ACC ignition / SOS / door)",
              },
              {
                label: "Outputs",
                value: "Remote fuel/power cut-off relay output + buzzer output",
              },
              {
                label: "Service Port",
                value: "Waterproof USB Type-C & FOTA over LTE or Starlink",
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
          q: "How does Kestrel S1 connect to Starlink?",
          a: "Kestrel S1 supports Starlink in two ways: (1) built-in Starlink Direct-to-Cell (LEO satellite) with our Satellite SIM plan for automatic failover whenever cellular towers disappear, and (2) local Wi-Fi bridging directly to your vehicle's Starlink Mini or Standard Dish with zero monthly subscription fees.",
        },
        {
          q: "Do I have to pay a monthly subscription to use Kestrel trackers?",
          a: "No. Both Kestrel V1 and Kestrel S1 ship carrier-unlocked. Pair them with our no-contract Kestrel SIM + App plans (first 30 days free), or use your own Nano SIM, Starlink Dish Wi-Fi (S1), and open servers like Traccar, Plaspy, or GPS-Server.",
        },
        {
          q: "What vehicles work with the 9V – 90V wide voltage input?",
          a: "Virtually anything with a battery: 12V passenger cars, 4×4s, motorcycles, and boats; 24V commercial trucks and buses; and 36V–72V e-bikes, golf carts, forklifts, and heavy machinery — no external step-down converter required.",
        },
        {
          q: "How does remote immobilization work safely?",
          a: "When wired with our Immobilizer Pro Relay, sending a cut-off command from the Kestrel app waits until the vehicle slows below a safe speed threshold before disabling the fuel pump or starter circuit, preventing theft without risking highway safety.",
        },
        {
          q: "What happens if a thief disconnects the vehicle battery or drives underground?",
          a: "If main power is cut, Kestrel immediately triggers a Power-Cut Tamper Alert and switches to its internal backup battery (~30 min on V1, ~2 hours on S1). In tunnels or underground garages, the onboard Flash memory logs every waypoint and uploads automatically once signal returns.",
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
        "Configure your Kestrel V1 or S1 kit and optional plan to get started.",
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
      addressPlaceholder: "1200 Fleet Way, Suite 4B, Austin, TX 78701",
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
      defaultCustomer: "Driver",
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
        "Precision 4G LTE & Starlink Satellite Vehicle Telemetry. Built for personal vehicles & commercial fleets.",
      orderNow: "Order Now",
    },
  },

  fr: {
    nav: {
      models: "Modèles",
      capabilities: "Fonctionnalités",
      solutions: "Particuliers & Flottes",
      specs: "Fiche technique",
      faq: "FAQ",
      configureCta: "Configurer",
      cart: "Panier",
      openCartAria: "Ouvrir le panier",
    },
    hero: {
      badge: "Kestrel V1 (4G LTE) & Nouveau Kestrel S1 (Satellite Starlink)",
      titleStart: "Localisez chaque véhicule.",
      titleMuted: "Même hors réseau cellulaire.",
      subtitle:
        "Télémétrie GPS 4G LTE et satellite Starlink de qualité industrielle pour l'antivol personnel, l'overland et les flottes professionnelles — avec forfaits sans engagement en option.",
      primaryCta: "Comparer les modèles",
      secondaryCta: "Configurer & Commander",
      imageAlt: "Traceur GPS véhicule 4G LTE compact noir mat Kestrel V1",
      stats: [
        { label: "Connectivité", value: "4G LTE & Starlink LEO" },
        { label: "Plage de tension", value: "DC 9V – 90V" },
        { label: "Étanchéité", value: "IP66 / IP67 Étanche" },
        { label: "À partir de", value: "79 $ USD" },
      ],
    },
    lineup: {
      eyebrow: "Gamme Matérielle",
      title: "Choisissez le traceur adapté à votre terrain",
      subtitle:
        "Chaque boîtier Kestrel partage notre architecture large tension 9–90V, la coupure moteur à distance et un protocole ouvert. Passez au Kestrel S1 lorsque vos trajets sortent des zones cellulaires.",
      cards: [
        {
          id: "v1",
          badge: "Référence 4G LTE",
          name: "Kestrel V1",
          tagline:
            "Traceur 4G LTE IP66 ultra-compact pour voitures, motos, vélos électriques et flottes urbaines ou routières.",
          priceFrom: "Dès 79 $",
          imageAlt: "Traceur GPS véhicule 4G LTE Kestrel V1",
          highlights: [
            "4G LTE Cat 1 + bascule automatique 2G/3G",
            "Étanche IP66 • 90 × 33,8 × 16,6 mm (54 g)",
            "Multi-GNSS (GPS, BDS, GLONASS, QZSS) + Flash 16 Mo",
            "Entrée DC 9V–90V + batterie de secours 120 mAh",
          ],
          cta: "Configurer Kestrel V1",
        },
        {
          id: "s1",
          badge: "NOUVEAU • Satellite Starlink",
          name: "Kestrel S1",
          tagline:
            "Traceur bimode Starlink Direct-to-Cell, pont Starlink Mini/Dish & 4G LTE pour l'off-grid, l'expédition et les flottes isolées.",
          priceFrom: "Dès 199 $",
          imageAlt: "Traceur GPS satellite Starlink et 4G LTE Kestrel S1",
          highlights: [
            "Starlink Direct-to-Cell LEO + pont Wi-Fi Starlink Dish + 4G LTE",
            "Robuste IP67 submersible • 104 × 46 × 22 mm (98 g)",
            "GNSS double bande L1+L5 + IMU 6 axes + Flash 32 Mo",
            "Entrée DC 9V–90V + batterie LiFePO4 450 mAh (~2 h)",
          ],
          cta: "Configurer Kestrel S1",
        },
      ],
    },
    features: {
      eyebrow: "Ingénierie matérielle",
      title: "Conçu comme un équipement automobile, pas un gadget jetable.",
      subtitle:
        "Que vous choisissiez Kestrel V1 en 4G LTE ou Kestrel S1 avec bascule satellite Starlink, chaque boîtier résiste aux environnements les plus exigeants.",
      pillars: [
        {
          title: "4G LTE + Bascule Satellite Starlink",
          desc: "Kestrel V1 offre la 4G LTE avec secours 2G/3G ; Kestrel S1 ajoute Starlink Direct-to-Cell et le pont Wi-Fi Starlink Mini/Dish sans aucune zone blanche.",
        },
        {
          title: "GNSS Multi-Constellations",
          desc: "Réception simultanée GPS, BeiDou, GLONASS, Galileo et QZSS pour un démarrage rapide et une précision optimale.",
        },
        {
          title: "Tension large 9V – 90V",
          desc: "Branchement direct sur voitures et motos 12V, camions 24V, ou vélos électriques et engins industriels 48V–72V.",
        },
        {
          title: "Boîtiers étanches IP66 / IP67",
          desc: "Conçus pour résister aux projections d'eau, à la poussière, aux gués, au lavage haute pression et aux températures extrêmes.",
        },
        {
          title: "Mémoire Flash + Batterie de secours",
          desc: "Jusqu'à 32 Mo de mémoire hors ligne en tunnel et alerte sabotage instantanée sur batterie interne si l'alimentation est coupée.",
        },
        {
          title: "Protocole ouvert & Mises à jour FOTA",
          desc: "Utilisez Kestrel Cloud ou connectez directement Traccar, Plaspy ou votre propre serveur — avec mises à jour à distance.",
        },
      ],
    },
    solutions: {
      eyebrow: "Une seule plateforme matérielle",
      title: "Pensé pour la sécurité personnelle et les flottes commerciales",
      personalTab: "Antivol personnel",
      fleetTab: "Flottes commerciales",
      personal: {
        heading: "Protection invisible pour voitures, motos, VAE et véhicules d'expédition.",
        desc: "Dissimulez Kestrel V1 sous un tableau de bord ou un carénage, ou équipez vos 4×4 et bateaux avec Kestrel S1 pour un suivi Starlink continu hors couverture mobile.",
        cards: [
          {
            title: "Alertes remorquage & choc",
            desc: "Les capteurs multi-axes détectent immédiatement vibrations, inclinaison ou mouvement suspect.",
          },
          {
            title: "Coupure moteur à distance",
            desc: "Coupez le carburant ou le démarreur en toute sécurité depuis votre smartphone en 4G LTE ou via Starlink.",
          },
          {
            title: "Alerte coupure batterie",
            desc: "La batterie de secours interne déclenche une alerte immédiate si les câbles sont sectionnés.",
          },
          {
            title: "Prêt pour Starlink hors réseau",
            desc: "Kestrel S1 reste joignable en montagne, dans le désert ou en mer sans aucune antenne relais.",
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
        heading: "Standardisez tout votre parc, de l'utilitaire urbain à l'engin isolé.",
        desc: "Combinez Kestrel V1 pour les tournées urbaines et Kestrel S1 pour les mines, la foresterie, le maritime et le transport longue distance — le tout dans une seule interface ou votre serveur Traccar/ERP.",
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
            title: "Secours Satellite Starlink",
            desc: "Déployez Kestrel S1 sur les sites isolés pour maintenir la télémétrie en direct lorsque la 4G disparaît.",
          },
          {
            title: "Géorepérage automatisé",
            desc: "Horodatage instantané des entrées/sorties de dépôt et alertes d'utilisation hors horaires.",
          },
        ],
        vehicleName: "Unité #042 — Support Overland",
        telemetrySubtitle: "KESTREL S1 • LIAISON STARLINK LEO • 18 SATELLITES",
        accSubtitle: "58 km/h • Piste Isolée",
        feed: [
          {
            time: "À l'instant",
            event: "Starlink Direct-to-Cell actif — 0 % de perte de paquets",
          },
          {
            time: "Il y a 18 min",
            event: "Entrée zone — Dépôt Minier Nord Portail 2",
          },
          {
            time: "Il y a 1 h",
            event: "Score conducteur : 97/100 — Aucun freinage brusque",
          },
        ],
      },
      hud: {
        armed: "ARMÉ",
        immobilized: "IMMOBILISÉ",
        voltageLabel: "Tension d'entrée",
        voltageSub: "9–90V Nominal",
        ignitionLabel: "Contact ACC",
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
      },
    },
    inBox: {
      eyebrow: "Prêt à installer",
      title: "Tout le nécessaire dans un kit compact",
      subtitle:
        "Dissimulez Kestrel V1 ou S1 en 15 minutes grâce au faisceau 4 fils codé par couleur. Passez au Kit Antidémarrage Pro pour inclure le relais coupe-circuit 12V/24V.",
      imageAlt:
        "Kit matériel Kestrel vu de dessus avec traceur, faisceau de câblage, relais coupe-circuit et carte Nano SIM",
      items: [
        "Traceur Kestrel V1 (IP66) ou Kestrel S1 Starlink (IP67) testé en usine",
        "Faisceau tressé 4 fils : Alimentation (9–90V), Masse, Contact ACC & Relais",
        "Antenne externe vue ciel profil bas (incluse avec Kestrel S1)",
        "Relais coupe-circuit carburant/alimentation 12V/24V et support (en option)",
        "Carte Nano SIM multi-opérateurs / compatible Starlink préinstallée (optionnel)",
      ],
      warranty: "Garantie matériel 2 ans",
      unlocked: "Matériel débloqué tous opérateurs",
    },
    configurator: {
      eyebrow: "Configurer & Commander",
      title: "Composez votre pack Kestrel",
      subtitle:
        "Choisissez Kestrel V1 (4G LTE) ou Kestrel S1 (Satellite Starlink + 4G LTE). Mélangez librement dans votre panier — les remises flottes s'appliquent au nombre total d'unités.",
      modelStepTitle: "0. Choisir le modèle de traceur",
      modelStepNote: "V1 Cellulaire ou S1 Starlink",
      modelTabs: {
        v1: {
          name: "Kestrel V1",
          badge: "4G LTE",
          tagline: "Traceur IP66 ultra-compact pour véhicules du quotidien & flottes",
          priceLabel: "Dès 79 $",
        },
        s1: {
          name: "Kestrel S1",
          badge: "Starlink + 4G",
          tagline: "Satellite Starlink LEO hors réseau + pont Dish + IP67 renforcé",
          priceLabel: "Dès 199 $",
        },
      },
      step1Title: "1. Choisir le kit matériel",
      oneTime: "Achat unique",
      step2Title: "2. Zone cellulaire",
      fallbackNote: "4G LTE + secours",
      step3Title: "3. Connectivité & Application (Optionnel)",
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
      cellularVariantLabel: "Version cellulaire",
      connectivityPlanLabel: "Forfait connectivité",
      fleetSavingsLabel: (pct) => `Remise volume flotte (-${pct}%)`,
      estimatedShipping: "Livraison estimée",
      freeExpress: "Express Offerte",
      standardShipping: "9 $ Standard",
      optionalPlanTitle: "Forfait connectivité optionnel",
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
            name: "Kit Essentiel Overland",
            tagline:
              "Traceur Starlink + 4G LTE avec antenne externe vue ciel haute sensibilité",
            includes: [
              "Traceur Starlink + 4G LTE Kestrel S1 (IP67)",
              "Antenne externe SMA Satellite/GNSS vue ciel",
              "Faisceau 4 fils Alimentation (9–90V) & Contact ACC",
              "Guide de pont Wi-Fi Starlink Mini / Dish",
            ],
          },
          immobilizer: {
            name: "Kit Antidémarrage Satellite Pro",
            tagline:
              "Ajoute le relais coupe-circuit renforcé & kit d'épissure étanche IP67",
            badge: "Le plus choisi",
            includes: [
              "Tout le contenu du Kit Essentiel Overland",
              "Relais coupe-circuit renforcé 12V/24V & support étanche",
              "Kit d'épissures thermorétractables IP67",
              "Support prioritaire flottes & expéditions",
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
            name: "Matériel seul (Votre SIM / Antenne Starlink)",
            tagline:
              "Connectez via le Wi-Fi de votre Starlink Mini/Dish ou votre propre Nano SIM.",
            features: [
              "Zéro frais mensuels — utilise votre antenne Starlink ou SIM",
              "Protocole ouvert (Traccar, Plaspy, MQTT/TCP)",
              "Configuration USB-C & Wi-Fi local",
            ],
          },
          personal: {
            name: "Kestrel Satellite Perso",
            badge: "30 premiers jours offerts",
            tagline:
              "SIM itinérante 4G LTE + Starlink Direct-to-Cell & application iOS/Android.",
            features: [
              "Bascule automatique cellulaire vers Starlink LEO",
              "Alertes SOS, remorquage et coupure par satellite hors réseau",
              "Coupure moteur à distance via LTE ou Starlink",
              "Sans engagement — résiliable à tout moment",
            ],
          },
          fleet: {
            name: "Kestrel Satellite Flotte Pro",
            tagline:
              "Supervision flottes isolées, secours satellite & webhooks API.",
            features: [
              "Suivi 5 s LTE + pings Starlink continus hors réseau",
              "IMU 6 axes : conduite brusque & détection de renversement",
              "Double serveur & télémétrie REST / webhooks",
              "Facturation consolidée pour flottes mixtes et isolées",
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
        s1: "Kestrel S1 (Starlink + 4G)",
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
            category: "Connectivité Satellite & Cellulaire",
            items: [
              {
                label: "Starlink Direct-to-Cell",
                value:
                  "Support natif bande satellite LEO avec bascule automatique",
              },
              {
                label: "Pont Antenne Starlink",
                value:
                  "Client Wi-Fi double bande pour Starlink Mini et Standard Dish",
              },
              {
                label: "Modem cellulaire",
                value:
                  "4G LTE Cat 1 + secours 2G/3G (Nano SIM débloquée + eSIM)",
              },
              {
                label: "Antennes",
                value: "Interne + Antenne externe SMA satellite/GNSS vue ciel",
              },
            ],
          },
          {
            category: "Positionnement & Mémoire",
            items: [
              {
                label: "Constellations GNSS",
                value:
                  "Double bande L1+L5 GPS, Galileo, BeiDou, GLONASS & QZSS",
              },
              {
                label: "Modes de suivi",
                value:
                  "Temps réel LTE, intervalle satellite adaptatif & géorepérage",
              },
              {
                label: "Mémoire hors ligne",
                value: "Mémoire Flash 32 Mo (synchro auto via LTE ou Starlink)",
              },
              {
                label: "Redondance serveur",
                value:
                  "Double serveur + MQTT/REST & compatible Traccar / Plaspy",
              },
            ],
          },
          {
            category: "Alimentation & Protection renforcée",
            items: [
              {
                label: "Tension d'utilisation",
                value: "DC 9V – 90V / 2,0A (4×4, bateaux, camions, expédition)",
              },
              {
                label: "Batterie de secours",
                value:
                  "LiFePO4 haute température 450 mAh intégrée (~2 h hors réseau)",
              },
              {
                label: "Indice de protection",
                value: "IP67 submersible, boîtier renforcé traité anti-UV",
              },
              {
                label: "Dimensions & Poids",
                value: "104 × 46 × 22 mm  |  98 g",
              },
            ],
          },
          {
            category: "Capteurs & Entrées/Sorties",
            items: [
              {
                label: "Capteur de mouvement",
                value:
                  "IMU 6 axes (accéléromètre 3D + gyroscope, choc/renversement)",
              },
              {
                label: "Entrées",
                value: "2× entrées numériques configurables (ACC / SOS / porte)",
              },
              {
                label: "Sorties",
                value: "Sortie relais coupe-circuit à distance + sortie buzzer",
              },
              {
                label: "Port de service",
                value: "USB Type-C étanche & mises à jour FOTA via LTE/Starlink",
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
          q: "Comment le Kestrel S1 se connecte-t-il à Starlink ?",
          a: "Kestrel S1 utilise Starlink de deux façons : (1) Starlink Direct-to-Cell (satellite LEO) intégré avec notre forfait SIM Satellite pour une bascule automatique dès que la 4G disparaît, et (2) pont Wi-Fi local directement sur votre Starlink Mini ou Standard Dish embarqué, sans aucun frais mensuel.",
        },
        {
          q: "Dois-je payer un abonnement mensuel pour utiliser les traceurs Kestrel ?",
          a: "Non. Kestrel V1 et Kestrel S1 sont livrés débloqués. Associez-les à nos forfaits sans engagement (30 jours offerts), ou utilisez votre propre carte Nano SIM, le Wi-Fi de votre antenne Starlink (S1) et des serveurs ouverts comme Traccar, Plaspy ou GPS-Server.",
        },
        {
          q: "Quels véhicules sont compatibles avec l'entrée 9V – 90V ?",
          a: "Pratiquement tout véhicule équipé d'une batterie : voitures, 4×4, motos et bateaux 12V ; camions et bus 24V ; vélos électriques, voiturettes, chariots élévateurs et engins de chantier 36V–72V, sans convertisseur externe.",
        },
        {
          q: "Comment fonctionne la coupure moteur à distance en toute sécurité ?",
          a: "Avec notre relais Antidémarrage Pro, la commande envoyée depuis l'application attend que le véhicule ralentisse sous un seuil de vitesse sécuritaire avant de couper la pompe à carburant ou le démarreur, empêchant le vol sans danger sur route.",
        },
        {
          q: "Que se passe-t-il si un voleur débranche la batterie ou entre en souterrain ?",
          a: "En cas de coupure d'alimentation, Kestrel envoie immédiatement une alerte sabotage sur sa batterie de secours (~30 min sur V1, ~2 h sur S1). En tunnel ou parking souterrain, la mémoire Flash embarquée enregistre chaque position et transfère tout dès le retour du signal.",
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
        "Configurez votre kit Kestrel V1 ou S1 et votre forfait optionnel pour commencer.",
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
      addressPlaceholder: "24 Rue de la Paix, 75002 Paris, France",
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
      defaultCustomer: "Conducteur",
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
        "Télémétrie véhicule 4G LTE & Satellite Starlink de précision. Pour particuliers et flottes commerciales.",
      orderNow: "Commander",
    },
  },
};
