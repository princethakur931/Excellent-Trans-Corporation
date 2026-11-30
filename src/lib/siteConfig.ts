// ============================================================
// EXCELLENT TRANS CORPORATION — Centralized Site Configuration
// ============================================================
// Update contact info, statistics, vehicle specifications, routes,
// and testimonials below when verified company data is available.
//
// IMPORTANT:
// - Statistics, vehicle placeholders, network figures, and client
//   testimonials below are PROTOTYPE PLACEHOLDERS. Replace them
//   with verified company data before production deployment.
// ============================================================

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  icon: "Truck" | "Boxes" | "Factory" | "PackageCheck" | "Route" | "Globe2";
  cargoOption: string;
}

export interface FleetVehicle {
  id: string;
  name: string;
  capacityPlaceholder: string;
  dimensionsPlaceholder: string;
  idealFor: string;
  bestFor?: string;
  description?: string;
  image: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  icon: "Factory" | "CarFront" | "FlaskConical" | "ShoppingBag" | "HardHat" | "Cog";
}

export const siteConfig = {
  companyName: "EXCELLENT TRANS",
  companyTagline: "CORPORATION",
  companyFullName: "Excellent Trans Corporation",
  companyDescription:
    "Your trusted logistics and transportation partner for businesses, industries, and global trade.",

  // Contact Details
  phone: "+91 98704 07755",
  phoneLink: "tel:+919870407755",
  email: "info@excellenttrans.example",
  whatsappNumber: "919870407755",
  address: "Transport Nagar - Nigdi, Pune, Maharashtra, India",

  social: {
    facebook: "#contact",
    twitter: "#contact",
    linkedin: "#contact",
    instagram: "#contact",
  },

  // Prototype Placeholder Statistics — replace with verified company figures
  statsArePlaceholder: true,
  stats: [
    { value: "10,000+", label: "Shipments Delivered", icon: "Truck" as const },
    { value: "500+", label: "Business Clients", icon: "Users" as const },
    { value: "150+", label: "Cities Covered", icon: "MapPin" as const },
    { value: "15+", label: "Years of Experience", icon: "Award" as const },
  ],

  services: [
    {
      id: "ftl",
      title: "Full Truck Load (FTL)",
      shortTitle: "Full Truck Load (FTL)",
      description:
        "Dedicated trucks for high-volume factory dispatches with direct, point-to-point transit.",
      image: "/images/service-ftl.webp",
      icon: "Truck",
      cargoOption: "Full Truck Load (FTL)",
    },
    {
      id: "ptl",
      title: "Part Truck Load (PTL)",
      shortTitle: "Part Truck Load (PTL)",
      description:
        "Cost-efficient consolidated cargo space for smaller B2B consignments on scheduled lanes.",
      image: "/images/service-ptl.webp",
      icon: "Boxes",
      cargoOption: "Part Truck Load (PTL)",
    },
    {
      id: "industrial",
      title: "Industrial Cargo Transportation",
      shortTitle: "Industrial Cargo",
      description:
        "Specialized lashing, flatbed transport, and route planning for machinery and raw materials.",
      image: "/images/service-industrial.webp",
      icon: "Factory",
      cargoOption: "Industrial Machinery",
    },
    {
      id: "loading",
      title: "Loading & Unloading",
      shortTitle: "Loading & Unloading",
      description:
        "Trained handling crews and warehouse equipment for safe dockside loading and unloading.",
      image: "/images/service-loading.webp",
      icon: "PackageCheck",
      cargoOption: "Palletized Warehouse Cargo",
    },
    {
      id: "domestic",
      title: "Domestic Transportation",
      shortTitle: "Domestic Transport",
      description:
        "Reliable inter-city road freight connecting manufacturing belts and commercial hubs across India.",
      image: "/images/service-domestic.webp",
      icon: "Route",
      cargoOption: "General Commercial Goods",
    },
    {
      id: "international",
      title: "International Freight",
      shortTitle: "International Freight",
      description:
        "Port drayage, container haulage, and coordinated cross-border freight forwarding.",
      image: "/images/service-international.webp",
      icon: "Globe2",
      cargoOption: "Import / Export Container",
    },
  ] satisfies ServiceItem[],

  // Fleet Cards — Specifications intentionally kept as editable placeholders
  // Do NOT invent unverified capacities or dimensions.
  fleet: [
    {
      id: "pickup-truck",
      name: "Pickup Truck",
      capacityPlaceholder: "Capacity: Placeholder (Verify)",
      dimensionsPlaceholder: "Dimensions: Placeholder L × W × H",
      idealFor: "Urban B2B runs, spare parts, and agile light-load deliveries.",
      image: "/images/fleet-pickup.webp",
    },
    {
      id: "mini-truck",
      name: "Mini Truck",
      capacityPlaceholder: "Capacity: Placeholder (Verify)",
      dimensionsPlaceholder: "Dimensions: Placeholder L × W × H",
      idealFor: "Intra-city distribution, FMCG cartons, and enclosed weather-safe dispatch.",
      image: "/images/fleet-mini-truck.webp",
    },
    {
      id: "14-ft-truck",
      name: "14 Ft Truck",
      capacityPlaceholder: "Capacity: Placeholder (Verify)",
      dimensionsPlaceholder: "Length: 14 Ft · W × H Placeholder",
      idealFor: "Regional commercial cargo, palletized goods, and medium factory shipments.",
      image: "/images/fleet-14ft.webp",
    },
    {
      id: "17-ft-truck",
      name: "17 Ft Truck",
      capacityPlaceholder: "Capacity: Placeholder (Verify)",
      dimensionsPlaceholder: "Length: 17 Ft · W × H Placeholder",
      idealFor: "Inter-state linehaul for industrial components, pharma, and retail stock.",
      image: "/images/fleet-17ft.webp",
    },
    {
      id: "container-truck",
      name: "Container Truck",
      capacityPlaceholder: "Capacity: Placeholder (Verify)",
      dimensionsPlaceholder: "Size: Closed Container (Placeholder)",
      idealFor: "High-volume FTL lanes, port container haulage, and sealed long-haul freight.",
      image: "/images/fleet-container.webp",
    },
  ] satisfies FleetVehicle[],

  industries: [
    {
      id: "manufacturing",
      name: "Manufacturing",
      shortName: "Manufacturing",
      description: "Raw materials and finished plant output transported on strict production schedules.",
      image: "/images/industry-manufacturing.webp",
      icon: "Factory",
    },
    {
      id: "automotive",
      name: "Automotive",
      shortName: "Automotive",
      description: "Just-in-time component, powertrain, and tier-1 supplier linehaul logistics.",
      image: "/images/industry-automotive.webp",
      icon: "CarFront",
    },
    {
      id: "pharmaceuticals",
      name: "Pharmaceuticals",
      shortName: "Pharma",
      description: "Clean, sealed transit protocols for healthcare and pharmaceutical supply chains.",
      image: "/images/industry-pharma.webp",
      icon: "FlaskConical",
    },
    {
      id: "fmcg",
      name: "FMCG",
      shortName: "FMCG",
      description: "High-frequency regional and national distribution for fast-moving consumer goods.",
      image: "/images/industry-fmcg.webp",
      icon: "ShoppingBag",
    },
    {
      id: "construction",
      name: "Construction",
      shortName: "Construction",
      description: "Scheduled site deliveries for steel, infrastructure supplies, and project materials.",
      image: "/images/industry-construction.webp",
      icon: "HardHat",
    },
    {
      id: "engineering",
      name: "Engineering & Heavy Machinery",
      shortName: "Engineering",
      description: "Heavy-duty cargo movement for precision industrial machinery and capital equipment.",
      image: "/images/industry-engineering.webp",
      icon: "Cog",
    },
  ] satisfies IndustryItem[],

  // Network Hubs — Illustrative corridor nodes; update with operational hub locations
  networkSummary: {
    domesticStat: "150+",
    domesticLabel: "Cities Covered (Placeholder)",
    internationalLabel: "Cross-Border Solutions",
    internationalSublabel: "Configurable Port & Trade Lanes",
  },

  networkHubs: [
    { name: "Delhi NCR", x: 444, y: 276, region: "North Hub", labelX: 510, labelY: 276 },
    { name: "Ahmedabad", x: 269, y: 420, region: "West Industrial", labelX: 340, labelY: 420 },
    { name: "Mumbai", x: 248, y: 529, region: "West Port Gateway", labelX: 310, labelY: 535 },
    { name: "Hyderabad", x: 441, y: 601, region: "Central South Hub", labelX: 510, labelY: 605 },
    { name: "Bengaluru", x: 344, y: 715, region: "South Tech & Auto", labelX: 410, labelY: 720 },
    { name: "Chennai", x: 476, y: 762, region: "East Coast Port", labelX: 540, labelY: 765 },
    { name: "Kolkata", x: 672, y: 472, region: "East Gateway", labelX: 735, labelY: 475 },
  ],

  // Prototype Placeholder Testimonials — replace with verified client quotes
  testimonials: [
    {
      id: "t1",
      name: "Rahul Mehta",
      initials: "RM",
      designation: "Operations Head, AutoTech Industries (Sample)",
      companyTag: "AUTOTECH",
      testimonial:
        "Excellent Trans Corporation has been our trusted logistics partner for over 3 years. Their on-time delivery and professional handling have helped us keep our production moving without delays.",
    },
    {
      id: "t2",
      name: "Priya Nair",
      initials: "PN",
      designation: "Supply Chain Lead, MedAxis Pharma (Sample)",
      companyTag: "MEDAXIS",
      testimonial:
        "From sealed container dispatch to proactive route updates, their fleet coordination gives our plant distribution team consistent visibility across inter-state lanes.",
    },
    {
      id: "t3",
      name: "Vikram Kulkarni",
      initials: "VK",
      designation: "Logistics Manager, BuildCore Infra (Sample)",
      companyTag: "BUILDCORE",
      testimonial:
        "Moving heavy engineering components across states requires disciplined scheduling and safe lashing. Excellent Trans Corporation delivers reliably on every project milestone.",
    },
  ],

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Fleet", href: "/fleet" },
    { label: "Industries", href: "/industries" },
    { label: "Network", href: "/network" },
    { label: "Tracking", href: "/tracking" },
    { label: "Contact", href: "/contact" },
  ],
  quoteLink: "/quote",

  companyStory: {
    title: "Driving Supply Chain Excellence Across India and Beyond",
    subtitle: "Built on 15+ years of operational trust, disciplined fleet management, and deep industrial cargo expertise.",
    vision: "To be India's most dependable, technology-driven industrial transportation and multimodal freight partner, enabling manufacturing growth with zero-compromise safety.",
    mission: "Deliver precision, timely, and cost-effective cargo mobility across industrial corridors through modern vehicles, rigorous safety standards, and transparent client communication.",
  },

  values: [
    {
      title: "Zero-Compromise Cargo Safety",
      description: "From heavy engineering components to fragile pharma consignments, every load is secured using heavy-duty lashing, closed container protection, and strict SOPs.",
      icon: "ShieldCheck",
    },
    {
      title: "Predictable, On-Time Transit",
      description: "Our planned linehaul corridors, dual-driver long haul setups, and proactive 24/7 route tracking ensure your production lines never wait for raw materials.",
      icon: "Clock",
    },
    {
      title: "Live Visibility & Transparency",
      description: "Real-time GPS telematics, automated milestone alerts, and digital Proof of Delivery (POD) give supply chain leaders full control over their dispatches.",
      icon: "Eye",
    },
    {
      title: "Scalable B2B Fleet Capacity",
      description: "Whether you need single-pallet consolidation (PTL), daily dedicated truckloads (FTL), or out-of-gauge industrial trailers, we match capacity on demand.",
      icon: "Truck",
    },
  ],

  milestones: [
    { year: "2009", title: "Foundation & Regional Logistics", description: "Established as a dedicated road transport provider serving manufacturing units in the industrial corridor." },
    { year: "2014", title: "Pan-India Expansion", description: "Scaled scheduled transit lanes connecting Western ports to North and South industrial manufacturing hubs." },
    { year: "2018", title: "100% Telematics Fleet Integration", description: "Equipped entire fleet with real-time GPS tracking, electronic proof of delivery, and safety sensors." },
    { year: "2021", title: "Specialized Port Drayage & Heavy Lift", description: "Launched multi-axle trailer services for port container haulage and engineering cargo handling." },
    { year: "2024+", title: "Next-Gen Supply Chain Solutions", description: "Serving 500+ corporate clients with 10,000+ annual dispatches across 150+ industrial cities." },
  ],

  branches: [
    {
      city: "Head Office — Pune",
      state: "Maharashtra",
      address: "Transport Nagar - Nigdi, Pune, Maharashtra, India",
      phone: "+91 98704 07755",
      email: "pune@excellenttrans.example",
      isHeadquarters: true,
    },
    {
      city: "Mumbai Port Gateway",
      state: "Maharashtra",
      address: "Plot 42, Logistics Park, Near JNPT Port Corridor, Navi Mumbai — 400707",
      phone: "+91 98704 07755",
      email: "mumbai@excellenttrans.example",
      isHeadquarters: false,
    },
    {
      city: "Delhi NCR Regional Hub",
      state: "Delhi NCR",
      address: "Transport Nagar, Sector 58, Industrial Area, Gurugram / Delhi NCR — 122001",
      phone: "+91 98704 07755",
      email: "delhi@excellenttrans.example",
      isHeadquarters: false,
    },
    {
      city: "Ahmedabad Industrial Hub",
      state: "Gujarat",
      address: "Ring Road Logistics Hub, Changodar Industrial Estate, Ahmedabad — 382213",
      phone: "+91 98704 07755",
      email: "ahmedabad@excellenttrans.example",
      isHeadquarters: false,
    },
    {
      city: "Bengaluru South Hub",
      state: "Karnataka",
      address: "Hosur Road Industrial Corridor, Electronic City Phase 2, Bengaluru — 560100",
      phone: "+91 98704 07755",
      email: "bengaluru@excellenttrans.example",
      isHeadquarters: false,
    },
    {
      city: "Chennai Port Gateway",
      state: "Tamil Nadu",
      address: "Madhavaram Freight Terminal, Near Chennai Port Bypass, Chennai — 600060",
      phone: "+91 98704 07755",
      email: "chennai@excellenttrans.example",
      isHeadquarters: false,
    },
    {
      city: "Kolkata Eastern Hub",
      state: "West Bengal",
      address: "NH-16 Logistics Park, Dankuni Industrial Belt, Kolkata — 712311",
      phone: "+91 98704 07755",
      email: "kolkata@excellenttrans.example",
      isHeadquarters: false,
    },
  ],

  sampleTracking: [
    {
      trackingNumber: "ETC-98704",
      origin: "Mumbai Hub (JNPT Gate)",
      destination: "Delhi NCR (Gurugram Industrial Hub)",
      sender: "Apex Automotive Components Ltd.",
      consignee: "Northline Auto Assembly Plant 4",
      cargoType: "Automotive Precision Assemblies",
      weight: "14.5 Tons",
      vehicleNumber: "MH 04 ET 7755 (Container Truck 32 Ft)",
      status: "In Transit",
      estimatedDelivery: "Tomorrow by 04:30 PM",
      events: [
        { time: "Today, 11:30 AM", location: "Vadodara Highway Checkpoint", desc: "Vehicle passed toll sensor. Transit moving on schedule.", completed: true },
        { time: "Today, 06:15 AM", location: "Surat Logistics Hub", desc: "Driver rest check and fuel inspection completed.", completed: true },
        { time: "Yesterday, 09:40 PM", location: "Navi Mumbai Hub", desc: "Container sealed, biometric dispatch clearance completed.", completed: true },
        { time: "Yesterday, 04:15 PM", location: "Client Factory, Pune", desc: "Palletized cargo loaded & digitally scanned onto manifest.", completed: true },
      ],
    },
    {
      trackingNumber: "ETC-88219",
      origin: "Ahmedabad Industrial Park",
      destination: "Bengaluru South Corridor",
      sender: "Vibrant Chemical & Pharma Corp",
      consignee: "Southern MedTech Distribution",
      cargoType: "Healthcare & Active Ingredients",
      weight: "6.8 Tons",
      vehicleNumber: "GJ 01 TC 4021 (17 Ft Closed Container)",
      status: "Out for Delivery",
      estimatedDelivery: "Today by 06:00 PM",
      events: [
        { time: "Today, 08:30 AM", location: "Bengaluru Hub, Hosur Road", desc: "Arrived at destination hub. Sorted for dock delivery.", completed: true },
        { time: "Yesterday, 02:00 PM", location: "Pune Bypass Linehaul", desc: "In transit on NH-48 corridor.", completed: true },
        { time: "2 Days Ago, 10:00 PM", location: "Ahmedabad Hub", desc: "Consignment booked and verified against manifest.", completed: true },
      ],
    },
  ],

  faqs: [
    {
      q: "What types of cargo does Excellent Trans Corporation specialize in?",
      a: "We specialize in B2B industrial transport: Full Truck Load (FTL), Part Truck Load (PTL), heavy industrial machinery, automotive assemblies, raw materials, pharmaceutical supplies, FMCG, and container port haulage.",
    },
    {
      q: "How can I request an instant freight quotation?",
      a: "You can use our online Quote form, call our 24x7 desk at +91 98704 07755, or send a quick WhatsApp message. Our commercial dispatch team shares customized rates within 15 to 30 minutes.",
    },
    {
      q: "Are your vehicles GPS-tracked in real time?",
      a: "Yes. Our fleet is integrated with GPS telematics, offering live milestone tracking, electronic Proof of Delivery (e-POD), and real-time transit status updates to your logistics desk.",
    },
    {
      q: "Do you handle export-import container movement from ports?",
      a: "Yes. We operate dedicated 20ft and 40ft container haulage trucks connecting key ports such as JNPT (Nhava Sheva), Mundra, and Chennai to inland container depots (ICDs) and manufacturing plants.",
    },
    {
      q: "What safety protocols are followed for heavy machinery?",
      a: "We utilize multi-point chain and ratchet lashing, certified timber chocking, flatbed trailers, and escort/pilot coordination where oversized dimensions require special route clearances.",
    },
  ],
} as const;
