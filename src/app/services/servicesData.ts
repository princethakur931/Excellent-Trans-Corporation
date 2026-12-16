export interface ServiceDetail {
  slug: string;
  id: string;
  title: string;
  shortTitle: string;
  tabLabel: string;
  bestFor: string;
  tagline: string;
  overview: string;
  heroImage: string;
  iconName: "Truck" | "Boxes" | "Factory" | "PackageCheck" | "Route" | "Globe2";
  capacityRange: string;
  transitSpeed: string;
  handlingProtocol: string;
  idealIndustries: string[];
  keyFeatures: { title: string; desc: string }[];
  equipment: string[];
  faqs: { q: string; a: string }[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "ftl",
    id: "ftl",
    title: "Full Truck Load (FTL)",
    shortTitle: "Full Truck Load",
    tabLabel: "FTL",
    bestFor: "Bulk Factory Dispatches",
    tagline: "Dedicated trucks with direct, non-stop transit and zero cross-docking.",
    overview:
      "Reserve an entire commercial vehicle from your dock to the destination. Sealed at pickup, GPS-tracked 24/7, and built for high-volume B2B linehaul.",
    heroImage: "/images/service-ftl-v2.jpg",
    iconName: "Truck",
    capacityRange: "7T – 25T+ Dedicated Fleet",
    transitSpeed: "Non-stop express (Dual-driver)",
    handlingProtocol: "Zero re-handling; numbered bolt seal",
    idealIndustries: ["Automotive", "FMCG", "Pharma", "Steel & Metals"],
    keyFeatures: [
      {
        title: "100% Dedicated Capacity",
        desc: "Exclusive 14ft to 32ft closed containers and open trailers.",
      },
      {
        title: "Direct Point-to-Point",
        desc: "No hub detours—straight from loading dock to delivery gate.",
      },
      {
        title: "Live GPS & Dual Drivers",
        desc: "24/7 telematics and twin-driver shifts on 800+ km corridors.",
      },
      {
        title: "Tamper-Evident Sealing",
        desc: "Serialized bolt seals logged on every Lorry Receipt (LR).",
      },
    ],
    equipment: [
      "14 Ft & 17 Ft Closed Body Trucks (7T – 9T)",
      "32 Ft Single-Axle Containers (15T)",
      "32 Ft Multi-Axle High-Cube (25T)",
      "Heavy-duty ratchet straps & edge guards",
    ],
    faqs: [
      {
        q: "What is the typical FTL transit time?",
        a: "Transit depends purely on highway distance—for instance, Mumbai to Delhi (1,450 km) completes in 48–60 hours via dual-driver linehaul.",
      },
      {
        q: "Can we track dedicated FTL vehicles live?",
        a: "Yes. Every FTL vehicle streams live GPS coordinates, speed alerts, and milestone updates directly to your logistics team.",
      },
    ],
  },
  {
    slug: "ptl",
    id: "ptl",
    title: "Part Truck Load (PTL)",
    shortTitle: "Part Truck Load",
    tabLabel: "PTL",
    bestFor: "Small & Medium Batches",
    tagline: "Pay only for the space you use on scheduled inter-city lanes.",
    overview:
      "Ideal for shipments under a full truckload. We consolidate compatible B2B pallets on fixed-schedule corridors with barcode tracking at every hub.",
    heroImage: "/images/service-ptl-v2.jpg",
    iconName: "Boxes",
    capacityRange: "100 kg – 5,000 kg",
    transitSpeed: "Fixed daily & tri-weekly lanes",
    handlingProtocol: "Barcode-scanned pallet segregation",
    idealIndustries: ["Spare Parts", "Retail Stock", "Hardware", "Chemicals (Non-Haz)"],
    keyFeatures: [
      {
        title: "Pay-Per-Space Pricing",
        desc: "Cost-effective rates calculated strictly on weight or volume.",
      },
      {
        title: "Barcode Hub Tracking",
        desc: "Every carton and pallet is scanned across cross-dock checkpoints.",
      },
      {
        title: "Safe Cargo Segregation",
        desc: "Fragile and commercial goods are stacked with protective collars.",
      },
      {
        title: "Predictable Departures",
        desc: "Scheduled runs linking major manufacturing clusters on time.",
      },
    ],
    equipment: [
      "20 Ft & 32 Ft Enclosed Containers",
      "Hydraulic tail-lifts for dock transfer",
      "Shrink-wrap & corner reinforcement",
      "Digital barcode manifest scanners",
    ],
    faqs: [
      {
        q: "How is PTL freight priced?",
        a: "Rates are based on actual dead weight or standard volumetric weight, whichever is higher.",
      },
      {
        q: "Are hazardous goods accepted in PTL?",
        a: "Only compatible non-hazardous commercial cargo is consolidated in PTL; hazardous loads move via dedicated FTL.",
      },
    ],
  },
  {
    slug: "industrial",
    id: "industrial",
    title: "Industrial & Heavy Machinery",
    shortTitle: "Industrial Cargo",
    tabLabel: "Industrial",
    bestFor: "ODC & Capital Equipment",
    tagline: "Flatbed, low-bed, and grade-80 lashed movement for heavy machinery.",
    overview:
      "Engineered road transport for CNC machines, turbines, and oversized plant cargo. Backed by route surveys, RTO permits, and pilot escort coordination.",
    heroImage: "/images/service-industrial-v2.jpg",
    iconName: "Factory",
    capacityRange: "Up to 40T+ (ODC Ready)",
    transitSpeed: "Permitted highway linehaul",
    handlingProtocol: "Grade-80 chain lashing & chocking",
    idealIndustries: ["Heavy Engineering", "Infrastructure", "Steel Plants", "Power & Energy"],
    keyFeatures: [
      {
        title: "Pre-Transit Route Surveys",
        desc: "Clearance checks for bridges, toll gates, and overhead lines.",
      },
      {
        title: "Grade-80 Chain Lashing",
        desc: "Multi-point tension binders and hardwood chocking per axle limit.",
      },
      {
        title: "Escort & ODC Permits",
        desc: "Pilot vehicles and highway permissions managed end-to-end.",
      },
      {
        title: "Transit Risk Advisory",
        desc: "Documentation support for all-risk machinery coverage.",
      },
    ],
    equipment: [
      "Low-Bed & Semi-Low Bed Trailers",
      "Multi-Axle Hydraulic Modular Trailers",
      "Grade-80 chains & heavy ratchet binders",
      "Anti-slip friction mats & timber wedges",
    ],
    faqs: [
      {
        q: "Do you manage Over-Dimensional Cargo (ODC) permits?",
        a: "Yes. We handle National Highway ODC clearances, bridge assessments, and pilot escort vehicles.",
      },
      {
        q: "Can you arrange loading cranes at the factory?",
        a: "Yes, we coordinate 12T–25T hydra and mobile telescopic cranes with vetted rigging crews.",
      },
    ],
  },
  {
    slug: "loading",
    id: "loading",
    title: "Loading & Unloading Handling",
    shortTitle: "Loading & Unloading",
    tabLabel: "Loading",
    bestFor: "Warehouse & Plant Docks",
    tagline: "Trained rigging crews and mechanized handling for damage-free turnaround.",
    overview:
      "Fast, disciplined dock operations powered by vetted loaders, pallet trucks, and forklift support—built to cut truck detention and prevent impact damage.",
    heroImage: "/images/service-loading-v2.jpg",
    iconName: "PackageCheck",
    capacityRange: "Single pallet to full plant shifts",
    transitSpeed: "~90 min turnaround (32ft FTL)",
    handlingProtocol: "Zero-drop SOP with photo proof",
    idealIndustries: ["Warehouses", "Factory Docks", "Cold Terminals", "Import Destuffing"],
    keyFeatures: [
      {
        title: "Trained Rigging Crews",
        desc: "Specialists in center-of-gravity placement and safe stack balance.",
      },
      {
        title: "Forklift & Hydra Support",
        desc: "Mechanized positioning for heavy crates and palletized bays.",
      },
      {
        title: "Pre-Dispatch Inspection",
        desc: "Moisture protection, dunnage air-bags, and strapping checks.",
      },
      {
        title: "Digital Proof of Loading",
        desc: "Timestamped loading photos shared instantly for audit logs.",
      },
    ],
    equipment: [
      "Hand & electric pallet trucks (BOPT)",
      "Hydraulic dock levelers & ramp plates",
      "Dunnage air-bags & void fillers",
      "On-demand 12T–25T Hydra cranes",
    ],
    faqs: [
      {
        q: "Can your crew position delicate machinery indoors?",
        a: "Yes. Our riggers use machinery skates, hydraulic jacks, and dollies for tight factory-floor placement.",
      },
    ],
  },
  {
    slug: "domestic",
    id: "domestic",
    title: "Domestic Pan-India Freight",
    shortTitle: "Domestic Transport",
    tabLabel: "Domestic",
    bestFor: "Inter-City Supply Chains",
    tagline: "Scheduled highway corridors connecting 100+ Indian industrial hubs.",
    overview:
      "Reliable inter-state road freight linking Mumbai, Pune, Delhi NCR, Ahmedabad, Bengaluru, Chennai, and Kolkata with unified billing and 24/7 control.",
    heroImage: "/images/service-domestic-v2.jpg",
    iconName: "Route",
    capacityRange: "1T – 30T Multi-Vehicle Fleet",
    transitSpeed: "400 – 650 km/day linehaul",
    handlingProtocol: "Automated E-Way & FASTag clearance",
    idealIndustries: ["Electronics", "Auto Spares", "Chemicals", "Textiles"],
    keyFeatures: [
      {
        title: "100+ Industrial Cities",
        desc: "Daily lanes across West, North, South, and East manufacturing belts.",
      },
      {
        title: "100% Compliance Ready",
        desc: "Digital GST e-way bills, fitness docs, and FASTag toll routing.",
      },
      {
        title: "24/7 Control Tower",
        desc: "Live shift monitoring, weather rerouting, and breakdown backup.",
      },
      {
        title: "Consolidated SLA Billing",
        desc: "Monthly statements with on-time performance (OTP) scorecards.",
      },
    ],
    equipment: [
      "14ft, 17ft, 22ft & 32ft GPS-enabled trucks",
      "Insulated dual-chamber containers",
      "Golden Quadrilateral breakdown backup",
      "Digital e-POD capture at delivery",
    ],
    faqs: [
      {
        q: "Which major industrial states do you cover?",
        a: "We operate across Maharashtra, Gujarat, Delhi NCR, Haryana, Punjab, Rajasthan, Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and West Bengal.",
      },
    ],
  },
  {
    slug: "international",
    id: "international",
    title: "Port Drayage & Global Freight",
    shortTitle: "Port & Global Freight",
    tabLabel: "Port & Global",
    bestFor: "EXIM Container Haulage",
    tagline: "Express port-to-factory container drayage and bonded ICD transit.",
    overview:
      "Seamless 20ft and 40ft container movement connecting JNPT, Mundra, Hazira, and Chennai ports to inland factories—beating port detention deadlines.",
    heroImage: "/images/service-international-v2.jpg",
    iconName: "Globe2",
    capacityRange: "20ft, 40ft & 40ft HC Containers",
    transitSpeed: "Priority port-gate clearance",
    handlingProtocol: "Customs seal & twist-lock safety",
    idealIndustries: ["Exporters", "Import Plants", "Auto Tier-1", "Textile EXIM"],
    keyFeatures: [
      {
        title: "Port Gate Coordination",
        desc: "End-to-end Form 13, terminal gate-in tokens, and yard clearance.",
      },
      {
        title: "Heavy Skeletal Trailers",
        desc: "Purpose-built container chassis with ISO twist-lock security.",
      },
      {
        title: "Zero Demurrage Focus",
        desc: "Fast import de-stuffing and prompt empty return to shipping yards.",
      },
      {
        title: "Bonded SEZ & ICD Runs",
        desc: "Customs-compliant transit between seaports and inland depots.",
      },
    ],
    equipment: [
      "20 Ft & 40 Ft Skeletal Chassis Trailers",
      "40T – 55T Heavy Prime Movers",
      "ISO standard heavy-duty twist locks",
      "Port-geofenced GPS telemetry",
    ],
    faqs: [
      {
        q: "Which ports do you regularly service?",
        a: "We run daily container haulage from JNPT (Nhava Sheva), Mundra, Hazira, and Chennai Port to West and North India.",
      },
      {
        q: "Do you handle empty container return?",
        a: "Yes. We manage import pickup, factory de-stuffing, and immediate empty return to the designated shipping line yard.",
      },
    ],
  },
];
