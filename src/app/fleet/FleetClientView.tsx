"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Truck,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Scale,
  Maximize2,
  Box,
  Layers,
  Wrench,
  Radio,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

interface DetailedVehicle {
  id: string;
  name: string;
  category: "Light" | "Medium" | "Heavy" | "Trailer";
  capacityGuideline: string;
  dimensionsGuideline: string;
  grossWeight: string;
  bodyType: string;
  idealFor: string;
  image: string;
  features: string[];
  recommendedWeightMaxTons: number;
}

const detailedVehicles: DetailedVehicle[] = [
  {
    id: "pickup-truck",
    name: "Commercial Pickup Truck",
    category: "Light",
    capacityGuideline: "Up to 1.5 - 2.0 Tons (Payload Guide)",
    dimensionsGuideline: "9 Ft (L) × 5.5 Ft (W) × 5.0 Ft (H)",
    grossWeight: "3.5 Tons GVW",
    bodyType: "Open Deck / Fabric Cover",
    idealFor: "Rapid urban delivery, emergency replacement machinery parts, light commercial cartons, and intra-city distribution.",
    image: "/images/fleet-pickup.webp",
    features: [
      "High urban agility with easy city lane access",
      "Fast dock loading and unloading",
      "Real-time GPS tracking",
      "Ideal for quick turnaround dispatches",
    ],
    recommendedWeightMaxTons: 2,
  },
  {
    id: "mini-truck",
    name: "Mini Commercial Truck",
    category: "Light",
    capacityGuideline: "Up to 3.0 - 3.5 Tons (Payload Guide)",
    dimensionsGuideline: "10 - 12 Ft (L) × 6.0 Ft (W) × 6.0 Ft (H)",
    grossWeight: "6.0 Tons GVW",
    bodyType: "Closed Weatherproof Container / Tarpaulin",
    idealFor: "Regional FMCG distribution, light engineering components, boxed electrical goods, and scheduled retail replenishment.",
    image: "/images/fleet-mini-truck.webp",
    features: [
      "Weather-safe enclosed cargo box",
      "Rear double-door access with mechanical lock",
      "Optimized fuel efficiency for regional routes",
      "Pre-trip mechanical inspection certified",
    ],
    recommendedWeightMaxTons: 3.5,
  },
  {
    id: "14-ft-truck",
    name: "14 Ft Intermediate Commercial Truck",
    category: "Medium",
    capacityGuideline: "Up to 6.5 - 7.0 Tons (Payload Guide)",
    dimensionsGuideline: "14 Ft (L) × 7.0 Ft (W) × 7.0 Ft (H)",
    grossWeight: "11.0 Tons GVW",
    bodyType: "Closed Container / High-Side Steel Deck",
    idealFor: "Palletized factory goods, pharmaceutical cartons, automotive tier-2 components, and medium-distance inter-city freight.",
    image: "/images/fleet-14ft.webp",
    features: [
      "Ample volumetric capacity for bulky carton loads",
      "Internal tie-down rings for cargo lashing",
      "Equipped with telematics & electronic e-way bill reader",
      "Permitted on all national & state highway routes",
    ],
    recommendedWeightMaxTons: 7,
  },
  {
    id: "17-ft-truck",
    name: "17 Ft Heavy Medium Commercial Truck",
    category: "Medium",
    capacityGuideline: "Up to 8.5 - 9.0 Tons (Payload Guide)",
    dimensionsGuideline: "17 Ft (L) × 7.5 Ft (W) × 7.5 Ft (H)",
    grossWeight: "14.5 Tons GVW",
    bodyType: "Heavy-Duty Enclosed Container / Drop-Side",
    idealFor: "Inter-state linehaul for manufacturing raw materials, packaged lubricants, industrial castings, and retail stock transfers.",
    image: "/images/fleet-17ft.webp",
    features: [
      "Reinforced chassis for high-density industrial cargo",
      "Tamper-proof lock rods with bolt-seal compatibility",
      "Dual-driver configuration available for 24-hr transit",
      "Full roadside breakdown assistance coverage",
    ],
    recommendedWeightMaxTons: 9,
  },
  {
    id: "container-truck",
    name: "32 Ft Heavy Container Truck (Single / Multi-Axle)",
    category: "Heavy",
    capacityGuideline: "Up to 15.0 - 25.0 Tons (Payload Guide)",
    dimensionsGuideline: "32 Ft (L) × 8.0 Ft (W) × 8.5 - 9.5 Ft (H)",
    grossWeight: "28.0 - 40.0 Tons GVW",
    bodyType: "High-Cube Sealed Corrugated Container",
    idealFor: "Full Truck Load (FTL) bulk dispatches, automotive assembly line feeds, port container haulage, and long-haul inter-state corridors.",
    image: "/images/fleet-container.webp",
    features: [
      "Maximum volumetric capacity (up to 2,000+ cu ft)",
      "Certified for port gate entry (JNPT, Mundra, Chennai)",
      "High-security container latching with electronic seal support",
      "Continuous GPS telematics and geofence monitoring",
    ],
    recommendedWeightMaxTons: 25,
  },
];

export default function FleetClientView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [calcWeight, setCalcWeight] = useState<number>(5);
  const [calcCargoType, setCalcCargoType] = useState<string>("cartons");

  // Determine recommended vehicle based on calculator inputs
  const recommendedVehicle =
    detailedVehicles.find((v) => v.recommendedWeightMaxTons >= calcWeight) ||
    detailedVehicles[detailedVehicles.length - 1];

  const filteredVehicles =
    selectedCategory === "All"
      ? detailedVehicles
      : detailedVehicles.filter((v) => v.category === selectedCategory);

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171C2C] text-white pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">Our Fleet</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              MODERN COMMERCIAL FLEET
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Precision Vehicles for{" "}
              <span className="text-[#B6D94C]">Every Payload & Volume</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              From nimble pickup trucks for urban distribution to heavy 32ft closed containers and multi-axle trailers, our fleet is 100% telematics-enabled and maintained to rigorous industrial safety specifications.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-sm md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Book a Vehicle Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                Fleet Control: {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Vehicle Fitment Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1937A5] uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4 text-[#B6D94C]" />
                Interactive Vehicle Matcher
              </div>
              <h2
                className="text-xl sm:text-2xl font-extrabold text-[#171C2C]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Find the Right Vehicle for Your Load
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
              Adjust your cargo weight to instantly view recommended vehicle specifications and volume suitability.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            {/* Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="weight-slider" className="text-xs sm:text-sm font-bold text-[#171C2C]">
                    Approximate Cargo Weight (Tons):
                  </label>
                  <span className="text-base font-extrabold text-[#1937A5] px-3 py-1 rounded-lg bg-[#EAF1FC]">
                    {calcWeight} Tons
                  </span>
                </div>
                <input
                  id="weight-slider"
                  type="range"
                  min="0.5"
                  max="25"
                  step="0.5"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1937A5]"
                />
                <div className="flex justify-between text-[11px] text-slate-600 mt-1">
                  <span>0.5 Ton (Pickup)</span>
                  <span>7 Tons (14 Ft)</span>
                  <span>15 Tons (Container)</span>
                  <span>25 Tons (Multi-Axle)</span>
                </div>
              </div>

              <div>
                <label className="text-xs sm:text-sm font-bold text-[#171C2C] block mb-2">
                  Cargo Packaging Type:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "cartons", label: "Boxes / Cartons" },
                    { id: "pallets", label: "Standard Pallets" },
                    { id: "machinery", label: "Heavy Machinery" },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCalcCargoType(cat.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        calcCargoType === cat.id
                          ? "bg-[#1937A5] text-white border-[#1937A5] shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-[#F8F5E6]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendation Result Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#EAF1FC] border border-[#1937A5]/20 rounded-2xl p-6 relative overflow-hidden">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1937A5] uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#B6D94C]" />
                  Best Recommended Vehicle
                </div>
                <h3
                  className="text-xl sm:text-2xl font-extrabold text-[#171C2C] mb-2"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {recommendedVehicle.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mb-4">
                  {recommendedVehicle.idealFor}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Payload Limit:</span>
                    <strong className="text-[#171C2C]">{recommendedVehicle.capacityGuideline}</strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                    <span className="text-slate-500 block">Box Dimensions:</span>
                    <strong className="text-[#171C2C]">{recommendedVehicle.dimensionsGuideline}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/quote?vehicle=${recommendedVehicle.id}&weight=${calcWeight}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1937A5] text-white font-bold text-xs sm:text-sm hover:bg-[#0D2858] transition-colors"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Select This Vehicle in Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`#${recommendedVehicle.id}`}
                    className="text-xs font-semibold text-[#1937A5] hover:underline"
                  >
                    View Full Specs ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-200 pb-4">
          <div>
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Complete Vehicle Inventory
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Select a category to filter our dedicated road freight fleet.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {["All", "Light", "Medium", "Heavy"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#171C2C] text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-[#EAF1FC]"
                }`}
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {cat === "All" ? "All Fleet Vehicles" : `${cat} Duty`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Detailed Vehicle Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {filteredVehicles.map((vehicle, idx) => (
          <div
            key={vehicle.id}
            id={vehicle.id}
            className="scroll-mt-32 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Photo Column */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-lg border border-slate-100">
                  <Image
                    src={vehicle.image}
                    alt={`${vehicle.name} by Excellent Trans Corporation`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#171C2C]/85 text-white backdrop-blur-sm text-xs font-bold uppercase tracking-wider">
                    {vehicle.category} Commercial
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-white/95 backdrop-blur-sm text-[#171C2C] flex items-center justify-between text-xs font-semibold">
                    <span>Gross Vehicle Weight:</span>
                    <span className="text-[#1937A5] font-bold">{vehicle.grossWeight}</span>
                  </div>
                </div>
              </div>

              {/* Specs Column */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#1937A5] tracking-wider uppercase">
                      VEHICLE MODEL #{idx + 1}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500 font-medium">{vehicle.bodyType}</span>
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {vehicle.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {vehicle.idealFor}
                </p>

                {/* Specs Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-[#F8F5E6] border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Scale className="w-3.5 h-3.5 text-[#1937A5]" />
                      Payload Capacity
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#171C2C]">
                      {vehicle.capacityGuideline}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8F5E6] border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Maximize2 className="w-3.5 h-3.5 text-[#1937A5]" />
                      Dimensions
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#171C2C]">
                      {vehicle.dimensionsGuideline}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8F5E6] border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Box className="w-3.5 h-3.5 text-[#1937A5]" />
                      Body Structure
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#171C2C]">
                      {vehicle.bodyType}
                    </p>
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {vehicle.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/quote?vehicle=${vehicle.id}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-xs sm:text-sm hover:brightness-95 transition-all shadow-xs"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Request Booking for {vehicle.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={siteConfig.phoneLink}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#171C2C] font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#1937A5]" />
                    Inquire Availability
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 5. Fleet Telematics & Maintenance Quality Standard */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
              OPERATIONAL ASSURANCE
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              How We Maintain Fleet Excellence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Every truck in our fleet is backed by rigorous preventive maintenance, pre-trip checklists, and round-the-clock telemetry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#171C2C]" style={{ fontFamily: "var(--font-manrope)" }}>
                Pre-Trip 48-Point Checklist
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Tire pressure, brake systems, hydraulic seals, latch locks, and engine fluids are inspected prior to every highway linehaul assignment.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center">
                <Radio className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#171C2C]" style={{ fontFamily: "var(--font-manrope)" }}>
                24x7 Real-Time Telematics
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Continuous satellite tracking, driver fatigue sensors, speed govern limits, and geofence alarms ensure safety and route compliance.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#171C2C]" style={{ fontFamily: "var(--font-manrope)" }}>
                Contingency Breakdown Network
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Strategic tie-ups across national highways ensure mobile mechanics or replacement prime movers can be deployed rapidly if needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Fleet CTA Strip */}
      <section className="py-14 bg-gradient-to-r from-[#1937A5] to-[#3159E8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-manrope)" }}>
              Need a Custom Fleet Dedicated to Your Factory?
            </h2>
            <p className="text-white/80 text-sm sm:text-base mt-1">
              We offer dedicated contract fleet arrangements for manufacturing plants requiring guaranteed daily vehicle availability.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact?type=contract-fleet"
              className="px-6 py-3 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-sm sm:text-base hover:brightness-95 transition-all shadow-md"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Discuss Contract Fleet
            </Link>
            <a
              href={siteConfig.phoneLink}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-all border border-white/20"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
