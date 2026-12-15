export interface IndustrySolution {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  image: string;
  iconName: "Factory" | "CarFront" | "FlaskConical" | "ShoppingBag" | "HardHat" | "Cog";
  challenges: string[];
  solutions: string[];
  fleetMapped: string;
  complianceStandards: string[];
}

export const industriesData: IndustrySolution[] = [
  {
    id: "manufacturing",
    name: "Manufacturing & Industrial Plants",
    shortName: "Manufacturing",
    subtitle: "Synchronized raw material inbound and finished goods dispatch.",
    description:
      "Production lines cannot afford material delays. We deploy dedicated contract vehicles for scheduled inbound raw materials and outbound plant dispatches across India.",
    image: "/images/industry-manufacturing-hd.jpg",
    iconName: "Factory",
    challenges: [
      "Strict factory shift & dock unloading windows",
      "Heavy raw material payloads across states",
      "Line stoppages from transit delays",
    ],
    solutions: [
      "Dedicated vehicles stationed at plant docks",
      "Dual-driver 24-hour highway linehaul",
      "Digital e-way bill & gate-pass readiness",
    ],
    fleetMapped: "17 Ft High-Side & 32 Ft Multi-Axle Containers",
    complianceStandards: ["Zero-Delay SLA", "Factory Gate SOP", "Digital Manifests"],
  },
  {
    id: "automotive",
    name: "Automotive & Auto Ancillary",
    shortName: "Automotive",
    subtitle: "Just-In-Time (JIT) component runs with zero-damage protection.",
    description:
      "Enclosed containers with internal tie-down rails and shock-absorbent flooring move engines, stampings, and electrical harnesses straight to OEM assembly gates.",
    image: "/images/industry-automotive-hd.jpg",
    iconName: "CarFront",
    challenges: [
      "OEM penalties for missed JIT delivery slots",
      "Vibration & moisture risk on machined parts",
      "Multi-tier vendor pickup coordination",
    ],
    solutions: [
      "Time-windowed JIT slots synced to plant schedules",
      "Weatherproof containers with rubberized flooring",
      "Milk-run consolidation from Tier-1 & Tier-2 vendors",
    ],
    fleetMapped: "20 Ft & 32 Ft High-Cube Containers",
    complianceStandards: ["JIT Linehaul", "Anti-Vibration Lashing", "Driver PPE"],
  },
  {
    id: "pharmaceuticals",
    name: "Pharmaceuticals & Healthcare",
    shortName: "Pharmaceuticals",
    subtitle: "Sealed, sanitized corridors for critical medical supplies.",
    description:
      "Formulations, APIs, and medical devices travel in clean, dry, tamper-evident containers with serialized bolt seals and continuous route telemetry.",
    image: "/images/industry-pharma-hd.jpg",
    iconName: "FlaskConical",
    challenges: [
      "Humidity & temperature exposure in transit",
      "Pilferage or tampering risks at highway halts",
      "Strict batch traceability requirements",
    ],
    solutions: [
      "Sanitized, odor-free insulated container bays",
      "Numbered bolt seals logged on consignor bills",
      "Live GPS with unscheduled-stop alerts",
    ],
    fleetMapped: "14 Ft & 17 Ft Sealed Insulated Containers",
    complianceStandards: ["GDP Aligned", "Sanitized Bays", "Tamper-Proof Seals"],
  },
  {
    id: "fmcg",
    name: "Fast-Moving Consumer Goods (FMCG)",
    shortName: "FMCG",
    subtitle: "High-volume carton transit and rapid regional cross-docking.",
    description:
      "High-cube containers maximize cubic capacity for packaged food, beverages, and retail stock—built for fast warehouse turnarounds and seasonal demand surges.",
    image: "/images/industry-fmcg-hd.jpg",
    iconName: "ShoppingBag",
    challenges: [
      "Carton crushing under high-stack loads",
      "Festive & seasonal capacity spikes",
      "Multi-drop delivery to regional stockists",
    ],
    solutions: [
      "High-cube containers with internal load dividers",
      "Elastic surge fleet allocation on short notice",
      "Scheduled hub-and-spoke C&F distribution",
    ],
    fleetMapped: "24 Ft & 32 Ft High-Cube Containers",
    complianceStandards: ["Moisture Protection", "Safe Stacking", "Rapid Turnaround"],
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    shortName: "Construction",
    subtitle: "Heavy-duty haulage for steel, beams, and project site cargo.",
    description:
      "Reinforced flatbeds and high-side trucks deliver steel rebars, pre-cast slabs, and cement consignments directly to active infrastructure and highway sites.",
    image: "/images/industry-construction.webp",
    iconName: "HardHat",
    challenges: [
      "Extreme dead-weight & long steel dimensions",
      "Unpaved project site approach roads",
      "Tight crane-unloading coordination",
    ],
    solutions: [
      "Reinforced multi-axle flatbed trailers",
      "Drivers trained for active construction zones",
      "Pre-arrival alerts for site crane readiness",
    ],
    fleetMapped: "Mechanical Flatbeds & High-Side Trucks",
    complianceStandards: ["Axle Load Compliance", "High-Tension Straps", "Site Safety"],
  },
  {
    id: "engineering",
    name: "Engineering & Heavy Machinery",
    shortName: "Engineering",
    subtitle: "Over-dimensional cargo (ODC) and precision machinery rigging.",
    description:
      "CNC machines, transformers, and industrial presses move safely on low-bed hydraulic trailers with grade-80 chain lashing and pre-planned highway clearances.",
    image: "/images/industry-engineering.webp",
    iconName: "Cog",
    challenges: [
      "High center-of-gravity & concentrated loads",
      "Over-dimensional bridge & route clearances",
      "High-value capital equipment shock sensitivity",
    ],
    solutions: [
      "Low-bed & semi-low-bed hydraulic trailers",
      "Timber chocking & grade-80 chain binders",
      "Pre-transit route surveys & escort support",
    ],
    fleetMapped: "Low-Bed & Hydraulic Multi-Axle Trailers",
    complianceStandards: ["ODC Permits", "Grade-80 Lashing", "Transit Insurance"],
  },
];
