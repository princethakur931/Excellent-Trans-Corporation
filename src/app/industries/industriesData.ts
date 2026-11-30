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
    subtitle: "Synchronized raw material inbound and scheduled plant output logistics.",
    description:
      "Modern industrial factories operate on tight production shifts where any raw material delay halts assembly lines. Excellent Trans Corporation delivers scheduled inbound raw material freight and outbound finished goods transportation, ensuring unbroken supply chain continuity between suppliers, plants, and master distribution centers.",
    image: "/images/industry-manufacturing.webp",
    iconName: "Factory",
    challenges: [
      "Rigid factory shift schedules requiring precise delivery windows",
      "Bulk raw material weight requiring high-payload commercial trucks",
      "Cross-state transit delays causing line stoppages",
    ],
    solutions: [
      "Dedicated contract vehicles positioned directly at plant dispatch docks",
      "Dual-driver linehaul protocols ensuring continuous 24-hour highway transit",
      "Integrated electronic e-way bill verification to prevent checkpost stoppages",
    ],
    fleetMapped: "17 Ft High-Side Trucks & 32 Ft Multi-Axle Containers",
    complianceStandards: ["Zero-Delay Production SLA", "Factory Gate Pass Protocols", "Electronic Loading Manifests"],
  },
  {
    id: "automotive",
    name: "Automotive & Auto Ancillary",
    shortName: "Automotive",
    subtitle: "Just-In-Time (JIT) component deliveries, tier-1 vendor lines, and fragile assembly protection.",
    description:
      "Automotive manufacturing demands extreme precision and zero-defect transit. We supply specialized enclosed container trucks equipped with internal strapping rails and shock-absorbent flooring to move gearboxes, engine components, body stampings, and precision electrical harnesses directly to OEM assembly gates.",
    image: "/images/industry-automotive.webp",
    iconName: "CarFront",
    challenges: [
      "OEM assembly line penalties for delayed component arrivals",
      "Vibration and moisture damage to precision machined engine components",
      "Coordination across multi-tier ancillary vendor ecosystems",
    ],
    solutions: [
      "Time-windowed Just-In-Time (JIT) dispatch slots synchronized with plant ERP",
      "Closed weatherproof containers with heavy-duty rubberized flooring",
      "Dedicated milk-run consolidation routes connecting tier-2 vendors to OEMs",
    ],
    fleetMapped: "20 Ft & 32 Ft High-Cube Containers with internal tie-down rails",
    complianceStandards: ["Automotive JIT Standards", "Anti-Vibration Lashing SOP", "Driver PPE Compliance"],
  },
  {
    id: "pharmaceuticals",
    name: "Pharmaceuticals & Healthcare",
    shortName: "Pharmaceuticals",
    subtitle: "Tamper-evident, sealed, and sanitized freight corridors for critical medical supplies.",
    description:
      "Pharmaceutical formulations, active pharmaceutical ingredients (APIs), medical devices, and diagnostic supplies require clean, temperature-stable, and tamper-proof environments. Our pharmaceutical logistics protocols emphasize high-security container latching, ambient stability, and strict chain-of-custody tracking.",
    image: "/images/industry-pharma.webp",
    iconName: "FlaskConical",
    challenges: [
      "Product degradation from temperature spikes and humidity ingress",
      "Risk of pilferage or cargo tampering during highway halts",
      "Strict regulatory compliance and batch traceability mandates",
    ],
    solutions: [
      "Clean, dry, and odor-free enclosed container trucks with insulated lining",
      "Numbered bolt seals verified at pickup and recorded on the consignor bill",
      "Live GPS tracking with emergency alerts for any unscheduled highway stop",
    ],
    fleetMapped: "14 Ft & 17 Ft Sealed Insulated Container Trucks",
    complianceStandards: ["Good Distribution Practices (GDP) Alignments", "Sanitized Cargo Bays", "Tamper-Proof Mechanical Seals"],
  },
  {
    id: "fmcg",
    name: "Fast-Moving Consumer Goods (FMCG)",
    shortName: "FMCG",
    subtitle: "High-volume carton transit, rapid cross-docking, and multi-drop regional distribution.",
    description:
      "FMCG companies operate high-velocity supply chains where warehouse turnaround speed and volumetric carton capacity dictate operational margins. We provide large-volume container trucks designed to transport maximum cubic footage of packaged food, beverages, personal care, and household products.",
    image: "/images/industry-fmcg.webp",
    iconName: "ShoppingBag",
    challenges: [
      "High carton crush risk when stacking lightweight bulk packaging",
      "Seasonal demand surges requiring rapid fleet capacity scaling",
      "Multi-point regional distribution to multiple city stockists",
    ],
    solutions: [
      "High-cube container trucks with internal partition shelves to prevent box crushing",
      "Fleet elasticity with flexible surge truck allocation during festive seasons",
      "Scheduled hub-and-spoke transit connecting mother warehouses to C&F agents",
    ],
    fleetMapped: "24 Ft & 32 Ft High-Cube Enclosed Container Trucks",
    complianceStandards: ["Moisture & Rodent Protection", "Carton Stacking Guidelines", "Rapid Dock Turnaround"],
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    shortName: "Construction",
    subtitle: "Rugged road haulage for steel rebars, structural beams, and site project materials.",
    description:
      "Infrastructure megaprojects and commercial construction sites require punctual delivery of heavy structural materials under challenging dock conditions. Excellent Trans Corporation moves steel, pre-cast components, cement consignments, and piping with heavy-duty mechanical flatbeds and drop-side trailers.",
    image: "/images/industry-construction.webp",
    iconName: "HardHat",
    challenges: [
      "Extreme cargo dead-weight and long structural material dimensions",
      "Difficult site access involving unpaved approach roads",
      "Strict site unloading windows requiring coordinated crane availability",
    ],
    solutions: [
      "Reinforced heavy-duty multi-axle trailers designed for high-density loads",
      "Experienced drivers trained in navigating industrial construction zones",
      "Advance dispatch notification to site managers for crane synchronization",
    ],
    fleetMapped: "Heavy Mechanical Flatbed Trailers & High-Side Trucks",
    complianceStandards: ["Gross Axle Load Compliance", "Certified High-Tension Straps", "Site Safety Protocols"],
  },
  {
    id: "engineering",
    name: "Engineering & Heavy Machinery",
    shortName: "Engineering",
    subtitle: "Over-dimensional cargo, flatbed trailers, and precision machinery tie-down engineering.",
    description:
      "Moving high-precision CNC machines, heavy transformers, industrial presses, and capital equipment requires meticulous route planning and certified rigging expertise. We deploy drop-deck low bed trailers, hydraulic multi-axles, and grade-80 chain lashings to transport capital machinery safely.",
    image: "/images/industry-engineering.webp",
    iconName: "Cog",
    challenges: [
      "High center-of-gravity and concentrated point loads on the trailer bed",
      "Over-dimensional heights and widths requiring highway route clearance",
      "Multi-million dollar equipment value demanding zero dynamic transit shock",
    ],
    solutions: [
      "Low-bed trailers providing low center-of-gravity and overhead bridge clearance",
      "Rigid timber chocking and heavy-duty turnbuckle chain binders",
      "Pre-transit highway surveys and escort coordination for oversized cargo",
    ],
    fleetMapped: "Low-Bed & Semi-Low Bed Hydraulic Multi-Axle Trailers",
    complianceStandards: ["ODC Highway Permits", "Grade-80 Heavy Chain Lashing", "All-Risk Marine Transit Coverage"],
  },
];
