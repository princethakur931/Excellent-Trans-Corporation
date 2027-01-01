"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Scale,
  Maximize2,
  Box,
  Wrench,
  Radio,
  Sparkles,
  Truck,
  Clock,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

interface FleetVehicle {
  id: string;
  name: string;
  category: "Light" | "Medium" | "Heavy";
  payload: string;
  dimensions: string;
  grossWeight: string;
  bodyType: string;
  idealFor: string;
  image: string;
  keyPoints: string[];
  maxTons: number;
}

const fleetVehicles: FleetVehicle[] = [
  {
    id: "pickup-truck",
    name: "Pickup Truck",
    category: "Light",
    payload: "1.5 – 2.0 Tons",
    dimensions: "9 × 5.5 × 5 ft",
    grossWeight: "3.5T GVW",
    bodyType: "Open / Covered Deck",
    idealFor: "City deliveries, urgent machinery spares, light cartons",
    image: "/images/fleet-pickup.webp",
    keyPoints: [
      "Easy city-lane access",
      "Fast dock turnaround",
      "Live GPS tracking",
    ],
    maxTons: 2,
  },
  {
    id: "mini-truck",
    name: "Mini Truck",
    category: "Light",
    payload: "3.0 – 3.5 Tons",
    dimensions: "10–12 × 6 × 6 ft",
    grossWeight: "6.0T GVW",
    bodyType: "Closed / Tarpaulin",
    idealFor: "FMCG distribution, retail stock, boxed electricals",
    image: "/images/fleet-mini-truck.webp",
    keyPoints: [
      "Weatherproof cargo box",
      "Lockable rear doors",
      "Fuel-efficient regional run",
    ],
    maxTons: 3.5,
  },
  {
    id: "14-ft-truck",
    name: "14 Ft Truck",
    category: "Medium",
    payload: "6.5 – 7.0 Tons",
    dimensions: "14 × 7 × 7 ft",
    grossWeight: "11.0T GVW",
    bodyType: "Closed / High-Side",
    idealFor: "Palletized goods, pharma cartons, auto components",
    image: "/images/fleet-14ft.webp",
    keyPoints: [
      "Internal lashing rings",
      "All-India highway permit",
      "High volumetric capacity",
    ],
    maxTons: 7,
  },
  {
    id: "17-ft-truck",
    name: "17 Ft Truck",
    category: "Medium",
    payload: "8.5 – 9.0 Tons",
    dimensions: "17 × 7.5 × 7.5 ft",
    grossWeight: "14.5T GVW",
    bodyType: "Heavy Closed / Drop-Side",
    idealFor: "Inter-state raw materials, industrial castings, stock transfers",
    image: "/images/fleet-17ft.webp",
    keyPoints: [
      "Reinforced heavy chassis",
      "Bolt-seal lock compatible",
      "Dual-driver 24h transit option",
    ],
    maxTons: 9,
  },
  {
    id: "container-truck",
    name: "32 Ft Container (SXL / MXL)",
    category: "Heavy",
    payload: "15.0 – 25.0 Tons",
    dimensions: "32 × 8 × 8.5–9.5 ft",
    grossWeight: "28–40T GVW",
    bodyType: "High-Cube Sealed",
    idealFor: "FTL bulk freight, port haulage, long-haul corridors",
    image: "/images/fleet-container.webp",
    keyPoints: [
      "2,000+ cu ft load volume",
      "Port-gate entry certified",
      "Geofenced e-seal security",
    ],
    maxTons: 25,
  },
];

const heroStats = [
  { value: "5", label: "Vehicle Classes", icon: Truck },
  { value: "1.5–25T", label: "Payload Range", icon: Scale },
  { value: "100%", label: "GPS Tracked", icon: Radio },
  { value: "24/7", label: "Dispatch Desk", icon: Clock },
];

const fleetStandards = [
  {
    icon: Wrench,
    title: "Pre-Trip Inspections",
    summary: "Brakes, tires, locks, and fluids checked before every dispatch.",
  },
  {
    icon: Radio,
    title: "Live GPS Telemetry",
    summary: "Real-time location, geofence alerts, and route visibility.",
  },
  {
    icon: ShieldCheck,
    title: "Highway Backup",
    summary: "Rapid roadside assistance and replacement vehicle support.",
  },
];

export default function FleetClientView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [calcWeight, setCalcWeight] = useState<number>(7);

  const recommendedVehicle =
    fleetVehicles.find((v) => v.maxTons >= calcWeight) ??
    fleetVehicles[fleetVehicles.length - 1];

  const filteredVehicles =
    selectedCategory === "All"
      ? fleetVehicles
      : fleetVehicles.filter((v) => v.category === selectedCategory);

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-[#071329] text-white min-h-[calc(100svh-8rem)] md:min-h-0 flex flex-col pt-5 pb-6 md:block md:pt-14 md:pb-24 overflow-hidden border-b border-white/10">
        {/* Mobile Background: Framed at bottom so all 5 trucks stay cleanly visible below text */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[72vw] min-h-[240px] max-h-[320px] pointer-events-none select-none"
        >
          <Image
            src="/images/fleet-hero-bg.jpg"
            alt="Excellent Trans Corporation commercial truck fleet lineup"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[49%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#071329] via-[#071329]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#071329]/60 to-transparent" />
        </div>

        {/* Desktop Background */}
        <Image
          src="/images/fleet-hero-bg.jpg"
          alt="Excellent Trans Corporation commercial truck fleet lineup"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="hidden md:block object-cover object-center select-none pointer-events-none"
        />
        <div
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#071329]/90 via-[#071329]/65 to-[#071329]/35 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col md:block">
          <motion.nav
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-2.5 md:mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">Our Fleet</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="max-w-3xl mt-2 min-[390px]:mt-3 md:mt-0"
          >
            <span
              className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#B6D94C] uppercase mb-2"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              COMMERCIAL FLEET
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-2.5 md:mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Right Vehicle for{" "}
              <span className="text-[#B6D94C]">Every Payload</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl">
              GPS-tracked trucks from 1.5T pickups to 32ft high-cube containers for safe, on-time pan-India delivery.
            </p>

            <div className="mt-4 md:mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Book a Vehicle
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#071329]/60 hover:bg-[#071329]/80 backdrop-blur-sm text-white font-semibold text-xs sm:text-sm px-3 sm:px-5 py-2.5 sm:py-3 rounded-full transition-all border border-white/25 whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B6D94C] shrink-0" />
                {siteConfig.phone}
              </a>
            </div>
          </motion.div>

          {/* Single-Row Compact Animated Fleet KPI Strip */}
          <div className="mt-4 md:mt-10 grid grid-cols-4 gap-1.5 sm:gap-3.5 max-w-4xl">
            {heroStats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.16 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0B1B38]/85 via-[#071329]/75 to-[#112A58]/75 backdrop-blur-md border border-white/15 hover:border-[#B6D94C]/55 ring-1 ring-inset ring-white/10 px-1.5 py-2 sm:px-4 sm:py-3.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(182,217,76,0.25)] transition-[border-color,box-shadow] duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[#B6D94C] to-[#3159E8] transition-all duration-300"
                  />
                  <div className="flex items-center justify-between gap-0.5 sm:gap-1 relative z-10">
                    <p
                      className="text-[11.5px] min-[390px]:text-[13.5px] sm:text-2xl font-extrabold text-[#B6D94C] leading-none tracking-tight whitespace-nowrap"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {stat.value}
                    </p>
                    <StatIcon className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-[#B6D94C]/70 group-hover:text-[#B6D94C] group-hover:scale-110 transition-all shrink-0" />
                  </div>
                  <p className="relative z-10 text-[9.5px] min-[390px]:text-[10.5px] sm:text-xs text-blue-100/80 mt-1 font-medium leading-[1.2]">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Quick Load Matcher */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 md:-mt-8 relative z-20">
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl border border-[#171C2C]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Weight Selector */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold text-[#1937A5] uppercase tracking-[0.14em]">
                  <Sparkles className="w-3.5 h-3.5 text-[#1937A5]" />
                  Quick Load Matcher
                </span>
                <h2
                  className="text-xl sm:text-2xl font-extrabold text-[#171C2C] tracking-tight"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Match Cargo Weight to{" "}
                  <span className="text-[#1937A5]">Truck</span>
                </h2>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="weight-slider"
                    className="text-xs sm:text-sm font-semibold text-[#4A5568]"
                  >
                    Cargo Weight
                  </label>
                  <span className="text-sm sm:text-base font-extrabold text-[#1937A5] px-3 py-1 rounded-lg bg-[#EAF1FC]">
                    {calcWeight} Tons
                  </span>
                </div>
                <input
                  id="weight-slider"
                  type="range"
                  min="1"
                  max="25"
                  step="0.5"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(parseFloat(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1937A5]"
                />
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {[2, 3.5, 7, 9, 18].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCalcWeight(preset)}
                      className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                        calcWeight === preset
                          ? "bg-[#1937A5] text-white border-[#1937A5]"
                          : "bg-[#F8F5E6] text-[#171C2C] border-slate-200 hover:border-[#1937A5]/40"
                      }`}
                    >
                      {preset}T
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Matched Vehicle Card */}
            <div className="lg:col-span-7">
              <div className="bg-[#F8F5E6] border border-[#171C2C]/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-center">
                <div className="relative w-full sm:w-44 aspect-[4/3] rounded-xl overflow-hidden bg-slate-900 shrink-0">
                  <Image
                    src={recommendedVehicle.image}
                    alt={recommendedVehicle.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 176px"
                  />
                </div>

                <div className="flex-1 min-w-0 w-full">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#6F8E16] uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Recommended Match
                  </div>
                  <h3
                    className="text-lg sm:text-xl font-extrabold text-[#171C2C] mt-0.5"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {recommendedVehicle.name}
                  </h3>
                  <p className="text-xs text-[#4A5568] mt-1">
                    {recommendedVehicle.idealFor}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-3 text-xs">
                    <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200 font-semibold text-[#171C2C]">
                      {recommendedVehicle.payload}
                    </span>
                    <span className="bg-white px-2.5 py-1 rounded-md border border-slate-200 font-semibold text-[#171C2C]">
                      {recommendedVehicle.dimensions}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/quote?vehicle=${recommendedVehicle.id}&weight=${calcWeight}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1937A5] text-white font-bold text-xs hover:bg-[#0D2858] transition-colors"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Get Quote
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`#${recommendedVehicle.id}`}
                      className="text-xs font-bold text-[#1937A5] hover:underline"
                    >
                      View Specs ↓
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fleet Lineup & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#171C2C]/15 pb-6">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] uppercase text-[#1937A5]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#1937A5]"
              />
              VEHICLE LINEUP
            </span>
            <h2
              className="text-[26px] sm:text-3xl lg:text-[38px] font-extrabold text-[#171C2C] leading-[1.18] tracking-tight text-balance"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Fleet <span className="text-[#1937A5]">Specifications</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {["All", "Light", "Medium", "Heavy"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  selectedCategory === cat
                    ? "bg-[#171C2C] text-white shadow-sm"
                    : "bg-white text-[#4A5568] border border-slate-200 hover:border-[#171C2C]/30"
                }`}
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {cat === "All" ? "All Vehicles" : `${cat} Duty`}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Cards */}
        <div className="mt-8 space-y-6">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              id={vehicle.id}
              className="scroll-mt-28 bg-white rounded-3xl p-5 sm:p-7 border border-[#171C2C]/10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Image */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 border border-slate-100">
                    <Image
                      src={vehicle.image}
                      alt={`${vehicle.name} - Excellent Trans Corporation`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#071329]/85 text-white backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider">
                      {vehicle.category} Duty
                    </span>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-white/95 text-[#171C2C] text-[11px] font-bold shadow-xs">
                      {vehicle.grossWeight}
                    </span>
                  </div>
                </div>

                {/* Key Specs */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <h3
                      className="text-xl sm:text-2xl font-extrabold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {vehicle.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4A5568] mt-1">
                      {vehicle.idealFor}
                    </p>
                  </div>

                  {/* 3 Key Specs */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/10">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#697586]">
                        <Scale className="w-3.5 h-3.5 text-[#1937A5]" />
                        Payload
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                        {vehicle.payload}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/10">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#697586]">
                        <Maximize2 className="w-3.5 h-3.5 text-[#1937A5]" />
                        Dimensions
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                        {vehicle.dimensions}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/10">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#697586]">
                        <Box className="w-3.5 h-3.5 text-[#1937A5]" />
                        Body Type
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                        {vehicle.bodyType}
                      </p>
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                    {vehicle.keyPoints.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#171C2C]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#6F8E16] shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="pt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                    <Link
                      href={`/quote?vehicle=${vehicle.id}`}
                      className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 rounded-full bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm hover:brightness-95 transition-all shadow-xs whitespace-nowrap"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Book Vehicle
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    </Link>
                    <a
                      href={siteConfig.phoneLink}
                      className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#171C2C] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1937A5] shrink-0" />
                      Check Availability
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Fleet Standards */}
      <section className="py-12 md:py-16 bg-[#071329] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B6D94C]/12 border border-[#B6D94C]/30 text-[11px] font-bold tracking-[0.14em] uppercase text-[#B6D94C]">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#B6D94C]"
                />
                OPERATIONAL STANDARDS
              </span>
              <h2
                className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-white leading-[1.18] tracking-tight text-balance"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Built for{" "}
                <span className="text-[#B6D94C]">Reliable Transit</span>
              </h2>
            </div>
            <div className="pl-3.5 border-l-2 border-[#B6D94C] md:max-w-sm">
              <p className="text-[13.5px] sm:text-sm text-blue-100/80 leading-relaxed">
                Every truck undergoes strict maintenance checks, GPS onboarding, and verified dispatch clearance.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {fleetStandards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 hover:border-[#B6D94C]/50 p-5 sm:p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#B6D94C]/0 group-hover:bg-[#B6D94C] transition-colors duration-300"
                  />
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#B6D94C]/15 border border-[#B6D94C]/30 flex items-center justify-center text-[#B6D94C] group-hover:bg-[#B6D94C] group-hover:text-[#071329] group-hover:scale-105 transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-extrabold tracking-widest text-white/25 stat-number">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className="text-base font-bold text-white"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-blue-100/75 mt-1.5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="w-full py-12 md:py-16 bg-gradient-to-r from-[#1937A5] via-[#152E8A] to-[#0D2056] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <h2
              className="text-xl sm:text-2xl font-bold text-white"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Need a Dedicated Contract Fleet?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/80 mt-1.5 max-w-xl">
              Guaranteed daily vehicle placement for factories and high-volume lanes.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/contact?type=contract-fleet"
              className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#071329] font-bold text-sm px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Discuss Contract Fleet
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.phoneLink}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm px-5 py-3 rounded-full transition-all border border-white/20"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <Phone className="w-4 h-4 text-[#B6D94C]" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
