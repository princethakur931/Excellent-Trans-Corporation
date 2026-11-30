export interface ServiceDetail {
  slug: string;
  id: string;
  title: string;
  shortTitle: string;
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
    title: "Full Truck Load (FTL) Transportation",
    shortTitle: "Full Truck Load (FTL)",
    tagline: "Dedicated point-to-point linehaul for high-volume factory dispatches and bulk enterprise freight.",
    overview:
      "When your business requires the complete capacity of a dedicated commercial vehicle, Excellent Trans Corporation delivers seamless point-to-point transit with zero cross-dock handling. Our FTL solutions guarantee that your cargo is loaded directly at your plant or warehouse and travels non-stop under digital seal straight to the final destination.",
    heroImage: "/images/service-ftl.webp",
    iconName: "Truck",
    capacityRange: "7 Tons to 25+ Tons (Custom payload matching)",
    transitSpeed: "Direct non-stop express transit (Dual-driver enabled)",
    handlingProtocol: "Zero intermediate unloading; tamper-evident container seal",
    idealIndustries: ["Automotive Manufacturing", "FMCG Bulk Distribution", "Industrial Machinery", "Pharma Linehaul", "Steel & Metals"],
    keyFeatures: [
      {
        title: "Dedicated Fleet Allocation",
        desc: "Exclusive use of our high-cube 20ft, 24ft, and 32ft closed container trucks or open platform trailers.",
      },
      {
        title: "Point-to-Point Direct Routing",
        desc: "No detour through sorting hubs. The truck travels straight from your dispatch dock to the receiving warehouse.",
      },
      {
        title: "Live GPS & Temperature Monitoring",
        desc: "Continuous telematics with geofence breach alarms, temperature data logging, and estimated arrival updates.",
      },
      {
        title: "Dual-Driver Operations",
        desc: "For inter-state corridors longer than 800 km, we deploy dual commercial drivers to ensure 24-hour safe movement.",
      },
    ],
    equipment: [
      "14 Ft Closed Body Trucks (Up to 7T)",
      "17 Ft Heavy Linehaul Trucks (Up to 9T)",
      "32 Ft Single-Axle Containers (Up to 15T)",
      "32 Ft Multi-Axle Containers (Up to 25T)",
      "Heavy-duty ratchet straps and edge protectors",
    ],
    faqs: [
      {
        q: "What is the typical transit time for FTL dispatches?",
        a: "Because FTL vehicles do not make intermediate stops for consolidation, transit time is determined solely by highway distance. For example, Mumbai to Delhi (1,450 km) is completed within 48 to 60 hours under dual-driver operations.",
      },
      {
        q: "Can I track my dedicated FTL truck in real time?",
        a: "Yes. Every vehicle is linked with GPS telematics, providing live map tracking, speed monitoring, and scheduled checkpoint alerts directly via our portal or WhatsApp.",
      },
      {
        q: "Do you supply tamper-evident seals for closed containers?",
        a: "Yes, every container dispatch is secured with uniquely numbered mechanical bolt seals or electronic seals, noted on the LR (Lorry Receipt) and verified upon dock arrival.",
      },
    ],
  },
  {
    slug: "ptl",
    id: "ptl",
    title: "Part Truck Load (PTL / Cargo Consolidation)",
    shortTitle: "Part Truck Load (PTL)",
    tagline: "Cost-efficient freight space consolidation with scheduled departures and computerized manifests.",
    overview:
      "For shipments that do not require an entire vehicle, our Part Truck Load (PTL) service offers the optimal balance of affordability and commercial reliability. We consolidate compatible B2B cargo onto scheduled linehaul routes, ensuring you only pay for the exact volume or weight your consignment occupies.",
    heroImage: "/images/service-ptl.webp",
    iconName: "Boxes",
    capacityRange: "100 kg to 5,000 kg per consignment",
    transitSpeed: "Scheduled corridor departures (Daily & tri-weekly lanes)",
    handlingProtocol: "Barcoded palletized sorting with protected pallet collars",
    idealIndustries: ["Commercial Spare Parts", "Chemical & Raw Material Samples", "Retail Store Replenishment", "Engineering Hardware"],
    keyFeatures: [
      {
        title: "Pay Only for Used Capacity",
        desc: "Volume and dead-weight based pricing structures that reduce linehaul expenses for small and medium batches.",
      },
      {
        title: "Barcode-Tracked Consignments",
        desc: "Every carton or pallet is tagged with digital identifiers, eliminating misplacement across hub cross-docks.",
      },
      {
        title: "Protective Packaging & Pallet Collars",
        desc: "We ensure cargo compatibility. Fragile or chemical items are segregated from standard industrial hardware.",
      },
      {
        title: "Scheduled Hub Departures",
        desc: "Fixed daily and bi-weekly transit schedules between major manufacturing clusters for predictable supply planning.",
      },
    ],
    equipment: [
      "20 Ft & 32 Ft High-Cube Enclosed Containers",
      "Hydraulic tail-lifts for rapid hub pallet transfer",
      "Automated cross-dock conveyor systems",
      "Shrink-wrapping and corner-reinforcement tools",
    ],
    faqs: [
      {
        q: "How is pricing calculated for PTL shipments?",
        a: "Pricing is calculated based on either dead weight (actual weight in kg) or volumetric weight (cubic feet converted at standard commercial ratios), whichever is higher.",
      },
      {
        q: "Are hazardous chemicals allowed in PTL consolidation?",
        a: "Only non-hazardous and compatible commercial goods are consolidated together. Hazardous or inflammable materials require dedicated FTL transport with ADR compliance.",
      },
    ],
  },
  {
    slug: "industrial",
    id: "industrial",
    title: "Industrial Cargo & Heavy Machinery Movement",
    shortTitle: "Industrial Cargo",
    tagline: "Engineered heavy-lift transportation, flatbed trailers, and specialized lashing for capital equipment.",
    overview:
      "Industrial machinery, heavy manufacturing equipment, and infrastructure materials demand specialized engineering and transit discipline. Excellent Trans Corporation deploys heavy-duty flatbed trailers, semi-low bed trailers, and certified lashing crews to transport high-value machinery safely across Indian highways.",
    heroImage: "/images/service-industrial.webp",
    iconName: "Factory",
    capacityRange: "Up to 40+ Tons (Heavy & Oversized Dimensions - ODC)",
    transitSpeed: "Engineered corridor movement with pre-cleared route permits",
    handlingProtocol: "Multi-point grade-80 chain lashing, certified timber chocking",
    idealIndustries: ["Heavy Machinery Manufacturers", "Construction Infrastructure", "Steel Plants", "Energy & Power Equipment"],
    keyFeatures: [
      {
        title: "Pre-Transit Route Surveys",
        desc: "Detailed corridor assessment of bridge capacities, toll plaza clearances, and low overhead cables.",
      },
      {
        title: "Multi-Point Grade-80 Lashing",
        desc: "Rigorous tie-down calculations adhering to axle load limits and dynamic braking force parameters.",
      },
      {
        title: "Pilot Escort & Highway Coordination",
        desc: "Escort vehicles and trained navigators ensuring safe passage through narrow bypasses and highway curves.",
      },
      {
        title: "Comprehensive Transit Risk Advisory",
        desc: "Full assistance with heavy machinery all-risk insurance and regulatory RTO movement permissions.",
      },
    ],
    equipment: [
      "Low-Bed & Semi-Low Bed Trailers (Drop Deck)",
      "Multi-Axle Hydraulic Modular Trailers",
      "High-Tension Ratchet Binders & Grade-80 Chains",
      "Hardwood Chocking & Anti-Slip Rubber Friction Mats",
    ],
    faqs: [
      {
        q: "Do you handle Over-Dimensional Cargo (ODC)?",
        a: "Yes. We handle oversized consignments exceeding standard vehicle dimensions, obtaining required National Highway permits and organizing pilot vehicles.",
      },
      {
        q: "Can you coordinate loading cranes at our plant?",
        a: "Yes, we coordinate hydra cranes, mobile telescopic cranes, and rigger teams for synchronized factory loading.",
      },
    ],
  },
  {
    slug: "loading",
    id: "loading",
    title: "Loading & Unloading Material Handling",
    shortTitle: "Loading & Unloading",
    tagline: "Skilled handling crews, warehouse dock coordination, and mechanized material positioning.",
    overview:
      "A seamless logistics journey begins and ends at the dock. Our material handling services supply trained warehouse labor, pallet trucks, and certified equipment handlers to load and unload commercial consignments with maximum care and zero impact damage.",
    heroImage: "/images/service-loading.webp",
    iconName: "PackageCheck",
    capacityRange: "Single pallet to complete multi-trailer factory dispatches",
    transitSpeed: "Rapid dock turnaround (Average 90 mins for 32ft FTL)",
    handlingProtocol: "Zero-drop assurance, synchronized forklift & pallet truck operation",
    idealIndustries: ["Warehouse Storage Facilities", "Manufacturing Dock Operations", "Cold Storage Terminals", "Import Destuffing"],
    keyFeatures: [
      {
        title: "Trained & Vetted Riggers",
        desc: "Experienced personnel trained in weight distribution, center-of-gravity placement, and carton orientation.",
      },
      {
        title: "Hydra & Forklift Integration",
        desc: "Equipment provision for heavy palletized crates and non-standard crated cargo.",
      },
      {
        title: "Pre-Dispatch Inspection & Lashing",
        desc: "Every crate is checked for structural integrity, moisture protection, and secure strapping before departure.",
      },
      {
        title: "Proof of Loading Documentation",
        desc: "Photographic loading manifests shared with consignor desks for audit compliance.",
      },
    ],
    equipment: [
      "Hand and electric pallet trucks (BOPT)",
      "Hydraulic dock levelers and ramp plates",
      "Protective dunnage bags and void fillers",
      "Mobile 12T to 25T Hydra cranes on demand",
    ],
    faqs: [
      {
        q: "Can your team handle delicate machinery positioning inside the factory?",
        a: "Yes, our rigging crews use machinery skates, hydraulic jacks, and low-profile dollies to position equipment safely inside plant basements or cleanrooms.",
      },
    ],
  },
  {
    slug: "domestic",
    id: "domestic",
    title: "Domestic Transportation & Inter-City Freight",
    shortTitle: "Domestic Transport",
    tagline: "Nationwide highway freight connecting 150+ industrial hubs with guaranteed transit timelines.",
    overview:
      "Excellent Trans Corporation operates one of the most reliable domestic road transportation networks in India. With primary hubs in Mumbai, Delhi NCR, Ahmedabad, Bengaluru, Chennai, and Kolkata, we bridge critical industrial corridors with scheduled departures and end-to-end visibility.",
    heroImage: "/images/service-domestic.webp",
    iconName: "Route",
    capacityRange: "1 Ton to 30 Tons across light, medium, and heavy commercial vehicles",
    transitSpeed: "Standard linehaul: 400 - 650 km daily road transit",
    handlingProtocol: "Electronic E-Way bill clearance, sealed cargo compartments",
    idealIndustries: ["Consumer Electronics", "Industrial Chemicals", "Automotive Spares", "Apparel & Textiles", "Engineering Assemblies"],
    keyFeatures: [
      {
        title: "Pan-India Industrial Coverage",
        desc: "Daily regular scheduled corridors linking manufacturing zones in Western, Northern, and Southern India.",
      },
      {
        title: "Complete Regulatory Compliance",
        desc: "Automated GST e-way bill generation, valid vehicle fitness certificates, and FASTag toll passage.",
      },
      {
        title: "24x7 Transit Control Desk",
        desc: "Centralized monitoring room tracking driver shifts, weather disruptions, and fuel stop timings.",
      },
      {
        title: "Unified Billing & SLA Reports",
        desc: "Consolidated monthly freight statements and on-time performance (OTP) scorecards for corporate logistics managers.",
      },
    ],
    equipment: [
      "Fleet of 14ft, 17ft, 22ft, 32ft commercial trucks",
      "GPS tracking on all linehaul prime movers",
      "Dual-chamber insulated containers for temperature stability",
      "Standardized emergency breakdown support on golden quadrilateral",
    ],
    faqs: [
      {
        q: "What states do you cover?",
        a: "We cover all major commercial states across India, including Maharashtra, Gujarat, Delhi NCR, Haryana, Punjab, Rajasthan, Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and West Bengal.",
      },
    ],
  },
  {
    slug: "international",
    id: "international",
    title: "International Freight & Port Drayage Solutions",
    shortTitle: "International Freight",
    tagline: "Seamless port container haulage, ICD transit, and bonded customs drayage for global trade.",
    overview:
      "Connecting factory dispatch docks to international maritime gateways, our port drayage and container haulage services facilitate smooth export and import flows. We coordinate container pickups from major ports including JNPT (Nhava Sheva), Mundra, and Chennai, hauling them directly to inland container depots (ICDs) and factory premises.",
    heroImage: "/images/service-international.webp",
    iconName: "Globe2",
    capacityRange: "20 Ft, 40 Ft Standard and 40 Ft High-Cube (HC) ISO shipping containers",
    transitSpeed: "Express port-to-factory corridor transit to beat demurrage deadlines",
    handlingProtocol: "Port customs seal verification and container condition inspection",
    idealIndustries: ["Exporters of Industrial Goods", "Import Cargo Receivers", "Automotive Tier 1 Exporters", "Textile Exporters"],
    keyFeatures: [
      {
        title: "Port Drayage & Gate Coordination",
        desc: "Dedicated handling of Form 13, terminal gate-in tokens, and port parking clearance.",
      },
      {
        title: "Heavy-Duty Skeletal Semi-Trailers",
        desc: "Purpose-built container chassis with ISO twist-locks for maximum stability on port highways.",
      },
      {
        title: "Demurrage & Detention Avoidance",
        desc: "Strict turnaround management ensuring containers are returned to shipping line yards well before free-time expiration.",
      },
      {
        title: "Bonded Cargo Transit Capability",
        desc: "Compliance with customs transit regulations for bonded goods traveling between ports and inland SEZs.",
      },
    ],
    equipment: [
      "20 Ft & 40 Ft Skeletal Container Chassis Trailers",
      "Heavy prime movers (Tata / Ashok Leyland 40T to 55T)",
      "ISO standard heavy-duty twist locks",
      "GPS tracking with port geofencing triggers",
    ],
    faqs: [
      {
        q: "Which ports does Excellent Trans Corporation regularly service?",
        a: "We regularly service JNPT (Nhava Sheva), Mundra Port, Hazira, and Chennai Port, connecting them to industrial belts across Western and Northern India.",
      },
      {
        q: "Do you handle empty container return to shipping yards?",
        a: "Yes, our port drayage service includes picking up the import container, de-stuffing at your factory, and immediately returning the empty container to the designated shipping line CFS/yard.",
      },
    ],
  },
];
