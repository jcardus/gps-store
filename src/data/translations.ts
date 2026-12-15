import type { KitOption, PlanOption, RegionOption } from "./product";

export type Locale = "en" | "fr";

export interface TranslationBundle {
  nav: {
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
    kits: Record<
      KitOption["id"],
      { name: string; tagline: string; badge?: string; includes: string[] }
    >;
    regions: Record<RegionOption["id"], { label: string; bands: string }>;
    plans: Record<
      PlanOption["id"],
      { name: string; tagline: string; badge?: string; features: string[] }
    >;
  };
  specs: {
    eyebrow: string;
    title: string;
    groups: {
      category: string;
      items: { label: string; value: string }[];
    }[];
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
    orderV1: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  en: {
    nav: {
      capabilities: "Capabilities",
      solutions: "Personal & Fleet",
      specs: "Tech Specs",
      faq: "FAQ",
      configureCta: "Configure V1",
      cart: "Cart",
      openCartAria: "Open shopping cart",
    },
    hero: {
      badge: "Introducing Kestrel V1 — Flagship 4G LTE Vehicle Tracker",
      titleStart: "Know where every vehicle is.",
      titleMuted: "Stop theft in seconds.",
      subtitle:
        "Industrial-grade 4G LTE GPS telemetry packed into an ultra-compact IP66 weatherproof chassis. Built for personal anti-theft and commercial fleets, with optional no-contract SIM plans.",
      primaryCta: "Order Kestrel V1 — $79",
      secondaryCta: "View Technical Specs",
      imageAlt: "Kestrel V1 compact matte-black 4G LTE GPS vehicle tracker",
      stats: [
        { label: "Connectivity", value: "4G LTE + 2G/3G" },
        { label: "Voltage Range", value: "DC 9V – 90V" },
        { label: "Weather Seal", value: "IP66 Waterproof" },
        { label: "Dimensions", value: "90 × 33.8 × 16.6 mm" },
      ],
    },
    features: {
      eyebrow: "Hardware Engineering",
      title: "Built like automotive equipment, not a disposable gadget.",
      subtitle:
        "Every Kestrel V1 combines high-sensitivity ceramic GNSS, wide-voltage surge tolerance, and a 3D motion sensor inside a sealed 54-gram enclosure.",
      pillars: [
        {
          title: "4G LTE + 2G/3G Fallback",
          desc: "Future-proof 4G Cat 1 cellular modem with seamless automatic fallback keeps vehicles online across highways and rural zones.",
        },
        {
          title: "4-Constellation GNSS",
          desc: "Simultaneous GPS, BeiDou, GLONASS, and QZSS reception delivers rapid cold starts and pinpoint street-level accuracy.",
        },
        {
          title: "9V – 90V Wide Voltage",
          desc: "Direct hardwire into 12V cars and motorcycles, 24V commercial trucks, or 48V–72V e-bikes and industrial equipment.",
        },
        {
          title: "IP66 Sealed Enclosure",
          desc: "Engineered to withstand road spray, dust, pressure washes, and extreme under-hood temperatures in a 54g body.",
        },
        {
          title: "16 MB Offline Flash + Backup Cell",
          desc: "Logs thousands of waypoints in cellular dead zones and fires instant tamper alerts from its 120 mAh internal battery.",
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
        heading: "Invisible protection for cars, motorcycles & e-bikes.",
        desc: "At just 90 × 33.8 × 16.6 mm and 54 grams with an IP66 sealed enclosure, Kestrel V1 vanishes inside motorcycle fairings, under dashboards, or inside high-voltage e-bike frames (9V–90V).",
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
        heading: "Standardize every asset from 12V vans to 72V machinery.",
        desc: "Eliminate mixed hardware inventories. Kestrel V1 handles 9–90V DC natively, logs routes offline in 16 MB flash memory, and streams to Kestrel Fleet Pro or your existing Traccar/ERP server via dual-server redundancy.",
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
        backupSub: "120 mAh Ready",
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
        "Conceal Kestrel V1 in 15 minutes using the color-coded 4-pin harness. Upgrade to the Immobilizer Pro Kit to include the 12V/24V cut-off relay for remote engine lockouts.",
      imageAlt:
        "Kestrel V1 hardware kit flat-lay including tracker, wiring harness, cut-off relay, and Nano SIM",
      items: [
        "Kestrel V1 4G LTE IP66 Tracker (54g, pre-tested)",
        "Braided 4-Pin Power (9–90V), Ground, ACC Ignition & Relay Harness",
        "Optional 12V/24V Remote Fuel/Power Cut-Off Relay & Socket",
        "Pre-installed Kestrel Multi-Carrier Nano SIM (with optional plan)",
        "3M VHB High-Temperature Mounting Pads & Quick-Start Guide",
      ],
      warranty: "2-Year Hardware Warranty",
      unlocked: "Carrier-Unlocked Hardware",
    },
    configurator: {
      eyebrow: "Configure & Order",
      title: "Build your Kestrel V1 setup",
      subtitle:
        "Start with one vehicle or outfit an entire commercial fleet. Every unit ships carrier-unlocked with a 2-year hardware warranty.",
      step1Title: "1. Choose Hardware Kit",
      oneTime: "One-time purchase",
      step2Title: "2. Cellular Region",
      fallbackNote: "4G LTE + 2G/3G fallback",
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
      hardwareKitLabel: "Hardware Kit",
      cellularVariantLabel: "Cellular Variant",
      connectivityPlanLabel: "Connectivity Plan",
      fleetSavingsLabel: (pct) => `Fleet Volume Savings (${pct}%)`,
      estimatedShipping: "Estimated Shipping",
      freeExpress: "Free Express",
      standardShipping: "$9 Standard",
      optionalPlanTitle: "Optional SIM + App Plan",
      after30Days: (monthly) => `$${monthly}/mo after 30 days`,
      optionalPlanNote:
        "First 30 days included free. Activate only when installed — pause or cancel anytime.",
      addedToCart: "Added to Cart",
      addToCart: (qty, total) => `Add ${qty} to Cart — $${total}`,
      warranty: "2-Year Warranty",
      freeShippingNote: "Free Shipping $120+",
      perMonth: (price) => (price === 0 ? "$0 / mo" : `$${price} / mo`),
      kits: {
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
      plans: {
        byo: {
          name: "Hardware Only (BYO SIM)",
          tagline: "Unlocked device. Bring your own Nano SIM & tracking server.",
          features: [
            "No monthly fees or lock-in",
            "Open protocol (Traccar, Plaspy, GPS-Server)",
            "USB-C & SMS configuration",
          ],
        },
        personal: {
          name: "Kestrel Personal SIM + App",
          badge: "First 30 Days Free",
          tagline: "Pre-installed multi-carrier Nano SIM & iOS/Android app.",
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
    },
    specs: {
      eyebrow: "Technical Specifications",
      title: "Kestrel V1 Hardware Sheet",
      groups: [
        {
          category: "Connectivity",
          items: [
            {
              label: "Cellular Network",
              value: "4G LTE Cat 1 with automatic 2G/3G fallback",
            },
            { label: "SIM Interface", value: "Internal Nano SIM slot (unlocked)" },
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
    },
    faq: {
      eyebrow: "Questions & Answers",
      title: "Frequently asked questions",
      items: [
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
      ],
    },
    cart: {
      titleCart: "Your Cart",
      titleCheckout: "Express Checkout",
      titleConfirmed: "Order Confirmed",
      closeAria: "Close cart",
      emptyTitle: "Your cart is empty",
      emptySubtitle:
        "Configure your Kestrel V1 kit and optional SIM plan to get started.",
      emptyCta: "Configure Kestrel V1",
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
      optionalRecurringLabel: "Optional SIM + App (starts Day 31)",
      proceedCheckout: "Proceed to Checkout",
      back: "Back",
      placeOrder: (total) => `Place Order — $${total}`,
      thankYou: (name) => `Thank you, ${name}!`,
      defaultCustomer: "Driver",
      confirmedSubtitle:
        "Your Kestrel V1 order has been reserved and a confirmation receipt was prepared for",
      orderIdLabel: "Order ID",
      dispatchLabel: "Dispatch Window",
      dispatchValue: "Within 24 Hours",
      demoNote:
        "Demo checkout — connect Stripe or Shopify Storefront API when ready to accept live payments.",
      continueExploring: "Continue Exploring",
    },
    footer: {
      tagline:
        "Precision 4G LTE Vehicle Telemetry. Built for personal vehicles & commercial fleets.",
      orderV1: "Order V1",
    },
  },

  fr: {
    nav: {
      capabilities: "Fonctionnalités",
      solutions: "Particuliers & Flottes",
      specs: "Fiche technique",
      faq: "FAQ",
      configureCta: "Configurer V1",
      cart: "Panier",
      openCartAria: "Ouvrir le panier",
    },
    hero: {
      badge: "Découvrez Kestrel V1 — Traceur GPS Véhicule 4G LTE",
      titleStart: "Localisez chaque véhicule.",
      titleMuted: "Stoppez le vol en quelques secondes.",
      subtitle:
        "Télémétrie GPS 4G LTE de qualité industrielle dans un boîtier étanche IP66 ultra-compact. Conçu pour l'antivol personnel et les flottes professionnelles, avec forfait SIM sans engagement en option.",
      primaryCta: "Commander Kestrel V1 — 79 $",
      secondaryCta: "Voir la fiche technique",
      imageAlt: "Traceur GPS véhicule 4G LTE compact noir mat Kestrel V1",
      stats: [
        { label: "Connectivité", value: "4G LTE + 2G/3G" },
        { label: "Plage de tension", value: "DC 9V – 90V" },
        { label: "Étanchéité", value: "IP66 Étanche" },
        { label: "Dimensions", value: "90 × 33,8 × 16,6 mm" },
      ],
    },
    features: {
      eyebrow: "Ingénierie matérielle",
      title: "Conçu comme un équipement automobile, pas un gadget jetable.",
      subtitle:
        "Chaque Kestrel V1 réunit une antenne GNSS céramique haute sensibilité, une protection large tension et un accéléromètre 3D dans un boîtier scellé de 54 grammes.",
      pillars: [
        {
          title: "4G LTE + Bascule 2G/3G",
          desc: "Modem cellulaire 4G Cat 1 pérenne avec bascule automatique 2G/3G pour garder vos véhicules connectés sur autoroute comme en zone rurale.",
        },
        {
          title: "GNSS 4 constellations",
          desc: "Réception simultanée GPS, BeiDou, GLONASS et QZSS assurant un démarrage rapide et une précision au mètre près.",
        },
        {
          title: "Tension large 9V – 90V",
          desc: "Branchement direct sur voitures et motos 12V, camions 24V, ou vélos électriques et engins industriels 48V–72V.",
        },
        {
          title: "Boîtier étanche IP66",
          desc: "Conçu pour résister aux projections d'eau, à la poussière, au lavage haute pression et aux températures sous capot dans 54 g.",
        },
        {
          title: "Mémoire Flash 16 Mo + Batterie de secours",
          desc: "Enregistre des milliers de positions en zone blanche et envoie une alerte sabotage instantanée grâce à sa batterie interne 120 mAh.",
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
        heading: "Protection invisible pour voitures, motos et vélos électriques.",
        desc: "Avec seulement 90 × 33,8 × 16,6 mm pour 54 grammes et une étanchéité IP66, Kestrel V1 disparaît dans un carénage moto, sous un tableau de bord ou dans un cadre de VAE haute tension (9V–90V).",
        cards: [
          {
            title: "Alertes remorquage & choc",
            desc: "L'accéléromètre 3D détecte immédiatement les vibrations, l'inclinaison ou tout mouvement non autorisé.",
          },
          {
            title: "Coupure moteur à distance",
            desc: "Coupez le carburant ou le démarreur en toute sécurité depuis votre smartphone en cas de vol.",
          },
          {
            title: "Alerte coupure batterie",
            desc: "La batterie de secours interne de 120 mAh déclenche une alerte immédiate si l'alimentation est sectionnée.",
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
        heading: "Standardisez tous vos actifs, du fourgon 12V à l'engin 72V.",
        desc: "Simplifiez votre parc matériel. Kestrel V1 accepte nativement le 9–90V DC, mémorise les trajets hors ligne dans ses 16 Mo de flash et transmet vers Kestrel Fleet Pro ou votre serveur Traccar/ERP en double redondance.",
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
        backupSub: "120 mAh Prête",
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
        "Dissimulez Kestrel V1 en 15 minutes grâce au faisceau 4 fils codé par couleur. Passez au Kit Antidémarrage Pro pour inclure le relais coupe-circuit 12V/24V.",
      imageAlt:
        "Kit matériel Kestrel V1 vu de dessus avec traceur, faisceau de câblage, relais coupe-circuit et carte Nano SIM",
      items: [
        "Traceur 4G LTE IP66 Kestrel V1 (54 g, testé en usine)",
        "Faisceau tressé 4 fils : Alimentation (9–90V), Masse, Contact ACC & Relais",
        "Relais coupe-circuit carburant/alimentation 12V/24V et support (en option)",
        "Carte Nano SIM multi-opérateurs Kestrel préinstallée (avec forfait optionnel)",
        "Adhésifs haute température 3M VHB et guide de câblage rapide",
      ],
      warranty: "Garantie matériel 2 ans",
      unlocked: "Matériel débloqué tous opérateurs",
    },
    configurator: {
      eyebrow: "Configurer & Commander",
      title: "Composez votre pack Kestrel V1",
      subtitle:
        "Équipez un seul véhicule ou déployez sur toute une flotte. Chaque boîtier est livré débloqué avec une garantie de 2 ans.",
      step1Title: "1. Choisir le kit matériel",
      oneTime: "Achat unique",
      step2Title: "2. Zone cellulaire",
      fallbackNote: "4G LTE + bascule 2G/3G",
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
      hardwareKitLabel: "Kit matériel",
      cellularVariantLabel: "Version cellulaire",
      connectivityPlanLabel: "Forfait connectivité",
      fleetSavingsLabel: (pct) => `Remise volume flotte (-${pct}%)`,
      estimatedShipping: "Livraison estimée",
      freeExpress: "Express Offerte",
      standardShipping: "9 $ Standard",
      optionalPlanTitle: "Forfait SIM + App optionnel",
      after30Days: (monthly) => `${monthly} $/mois après 30 jours`,
      optionalPlanNote:
        "30 premiers jours offerts. Activation uniquement lors de l'installation — pause ou résiliation à tout moment.",
      addedToCart: "Ajouté au panier",
      addToCart: (qty, total) => `Ajouter ${qty} au panier — ${total} $`,
      warranty: "Garantie 2 ans",
      freeShippingNote: "Livraison offerte dès 120 $",
      perMonth: (price) => (price === 0 ? "0 $ / mois" : `${price} $ / mois`),
      kits: {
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
      plans: {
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
          tagline:
            "Gestion multi-véhicules, score conducteur & accès API.",
          features: [
            "Suivi 5 s & automatisation des zones géographiques",
            "Analyse freinages brusques, virages et temps au ralenti",
            "Double serveur & API REST / webhooks",
            "Facturation consolidée et rôles administrateurs",
          ],
        },
      },
    },
    specs: {
      eyebrow: "Caractéristiques techniques",
      title: "Fiche matérielle Kestrel V1",
      groups: [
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
              value: "Antenne GNSS céramique haute sensibilité & FPC cellulaire intégrées",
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
              value: "Mémoire Flash 16 Mo (synchronisation auto au retour réseau)",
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
              value: "IP66 étanche à la poussière et aux jets d'eau puissants",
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
              value: "Accéléromètre 3D intégré (choc, remorquage, conduite brusque)",
            },
            {
              label: "Entrées",
              value: "Entrée numérique configurable (contact ACC / état portière)",
            },
            {
              label: "Sorties",
              value: "Sortie relais coupe-circuit à distance + buzzer optionnel",
            },
            {
              label: "Port de service",
              value: "Port USB Type-C étanche pour configuration",
            },
          ],
        },
      ],
    },
    faq: {
      eyebrow: "Questions fréquentes",
      title: "Foire aux questions",
      items: [
        {
          q: "Dois-je payer un abonnement mensuel pour utiliser le Kestrel V1 ?",
          a: "Non. Chaque Kestrel V1 est livré débloqué tous opérateurs. Vous pouvez choisir notre forfait clé en main Kestrel SIM + App (30 jours offerts, sans engagement) ou insérer votre propre carte Nano SIM et le relier à Traccar, Plaspy, GPS-Server ou votre propre serveur.",
        },
        {
          q: "Quels véhicules sont compatibles avec l'entrée 9V – 90V ?",
          a: "Pratiquement tout véhicule équipé d'une batterie : voitures et motos 12V, camions et bus 24V, ainsi que vélos électriques, voiturettes, chariots élévateurs et engins de chantier 36V–72V, sans convertisseur externe.",
        },
        {
          q: "Comment fonctionne la coupure moteur à distance en toute sécurité ?",
          a: "Avec notre relais Antidémarrage Pro, la commande envoyée depuis l'application attend que le véhicule ralentisse sous un seuil de vitesse sécuritaire avant de couper la pompe à carburant ou le démarreur, empêchant le vol sans danger sur route.",
        },
        {
          q: "Que se passe-t-il si un voleur débranche la batterie ou entre dans un parking souterrain ?",
          a: "En cas de coupure d'alimentation, Kestrel V1 envoie immédiatement une alerte sabotage grâce à sa batterie de secours de 120 mAh (~30 minutes d'autonomie d'urgence). En zone blanche ou souterraine, la mémoire Flash de 16 Mo enregistre chaque point et transfère tout automatiquement dès le retour du signal.",
        },
        {
          q: "Combien de temps dure l'installation ?",
          a: "Le câblage standard alimentation + contact ACC prend environ 15 à 20 minutes et se dissimule facilement sous un tableau de bord ou un carénage grâce au format IP66 de 90 × 33,8 × 16,6 mm. L'ajout du relais coupe-circuit prend généralement 30 à 45 minutes.",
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
        "Configurez votre kit Kestrel V1 et votre forfait SIM optionnel pour commencer.",
      emptyCta: "Configurer Kestrel V1",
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
      optionalRecurringLabel: "Option SIM + App (débute au jour 31)",
      proceedCheckout: "Passer la commande",
      back: "Retour",
      placeOrder: (total) => `Confirmer — ${total} $`,
      thankYou: (name) => `Merci, ${name} !`,
      defaultCustomer: "Conducteur",
      confirmedSubtitle:
        "Votre commande Kestrel V1 a bien été enregistrée et un récapitulatif a été préparé pour",
      orderIdLabel: "N° de commande",
      dispatchLabel: "Expédition",
      dispatchValue: "Sous 24 heures",
      demoNote:
        "Paiement de démonstration — connectez Stripe ou Shopify Storefront API pour encaisser en production.",
      continueExploring: "Continuer la visite",
    },
    footer: {
      tagline:
        "Télémétrie véhicule 4G LTE de précision. Pour particuliers et flottes commerciales.",
      orderV1: "Commander V1",
    },
  },
};
