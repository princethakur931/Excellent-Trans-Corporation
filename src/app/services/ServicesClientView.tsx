"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Truck,
  Boxes,
  Factory,
  PackageCheck,
  Route,
  Globe2,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Phone,
  Clock,
  ShieldCheck,
  Radio,
  Gauge,
  Scale,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { servicesData } from "./servicesData";

const iconMap = {
  Truck,
  Boxes,
  Factory,
  PackageCheck,
  Route,
  Globe2,
};

const heroStats = [
  { value: "6", label: "Freight Modes", icon: Boxes },
  { value: "1.5–40T+", label: "Payload Capacity", icon: Scale },
  { value: "100%", label: "GPS & e-POD", icon: Radio },
  { value: "24/7", label: "Dispatch Desk", icon: Clock },
];

const operationalEdge = [
  {
    icon: Clock,
    metric: "15 Min",
    title: "Fast Rate Quotes",
    desc: "Instant vehicle matching and transparent corridor pricing.",
  },
  {
    icon: ShieldCheck,
    metric: "Zero",
    title: "Tamper Tolerance",
    desc: "Serialized bolt seals, lashing SOPs, and digital gate logs.",
  },
  {
    icon: Radio,
    metric: "Live",
    title: "GPS Telemetry",
    desc: "Real-time route visibility, milestone alerts, and e-POD.",
  },
  {
    icon: Gauge,
    metric: "99.2%",
    title: "On-Time SLA",
    desc: "Dual-driver linehaul and 24/7 highway breakdown support.",
  },
];

const comparisonRows = [
  {
    label: "Load Size",
    ftl: "7T – 25T+ (Full Truck)",
    ptl: "100 kg – 5,000 kg",
    industrial: "Up to 40T+ (ODC)",
    port: "20ft / 40ft ISO",
  },
  {
    label: "Transit",
    ftl: "Direct Point-to-Point",
    ptl: "Scheduled Hub Lanes",
    industrial: "Permitted Linehaul",
    port: "Port to Factory",
  },
  {
    label: "Security",
    ftl: "Numbered Bolt Seal",
    ptl: "Barcoded Pallets",
    industrial: "Grade-80 Chain Lash",
    port: "Customs Port Seal",
  },
  {
    label: "Tracking",
    ftl: "Live Vehicle GPS",
    ptl: "Milestone Hub Scans",
    industrial: "GPS + Pilot Escort",
    port: "Port Gate & GPS",
  },
  {
    label: "Best For",
    ftl: "Bulk factory loads",
    ptl: "Small B2B batches",
    industrial: "Heavy CNCs & plants",
    port: "Import / Export cargo",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesClientView() {
  const [activeService, setActiveService] = useState<string>("all");

  const visibleServices =
    activeService === "all"
      ? servicesData
      : servicesData.filter((svc) => svc.slug === activeService);

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Premium Dark Navy Hero */}
      <section className="relative bg-[#071329] text-white min-h-[calc(100svh-8rem)] md:min-h-0 flex flex-col pt-5 pb-6 md:block md:pt-14 md:pb-24 overflow-hidden border-b border-white/10">
        {/* Mobile Background: Framed at bottom so supervisor, crane, truck & airplane stay visible below text */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[66vw] min-h-[240px] max-h-[320px] pointer-events-none select-none"
        >
          <Image
            src="/images/services-hero-bg.jpg"
            alt="Logistics supervisor, port gantry crane, cargo airplane, and highway freight truck"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[72%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#071329] via-[#071329]/75 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#071329]/60 to-transparent" />
        </div>

        {/* Desktop Background */}
        <Image
          src="/images/services-hero-bg.jpg"
          alt="Logistics supervisor, port gantry crane, cargo airplane, and highway freight truck"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="hidden md:block object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#071329]/95 via-[#071329]/65 to-[#071329]/20 pointer-events-none"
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
            <span className="text-[#B6D94C] font-semibold">Services</span>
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
              FREIGHT & LOGISTICS SOLUTIONS
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-2.5 md:mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Precision Freight for{" "}
              <span className="text-[#B6D94C]">Every Cargo Load</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl">
              Dedicated FTL, cost-smart PTL, heavy machinery, and port drayage—engineered for safe, on-time industrial movement across India.
            </p>

            <div className="mt-4 md:mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Get Instant Quote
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

          {/* Single-Row Compact Animated Service KPI Strip */}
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
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0B1B38]/85 via-[#071329]/75 to-[#112A58]/75 backdrop-blur-md border border-white/15 hover:border-[#B6D94C]/55 ring-1 ring-inset ring-white/10 px-2 py-2 sm:px-4 sm:py-3.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(182,217,76,0.25)] transition-[border-color,box-shadow] duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[#B6D94C] to-[#3159E8] transition-all duration-300"
                  />
                  <div className="flex items-center justify-between gap-1 relative z-10">
                    <p
                      className="text-[15px] min-[390px]:text-[17px] sm:text-2xl font-extrabold text-[#B6D94C] leading-none"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {stat.value}
                    </p>
                    <StatIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#B6D94C]/70 group-hover:text-[#B6D94C] group-hover:scale-110 transition-all shrink-0" />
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

      {/* 2. Sticky Interactive Service Filter Bar */}
      <section className="bg-white/95 backdrop-blur-md border-b border-[#171C2C]/10 sticky top-16 lg:top-[76px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            <button
              type="button"
              onClick={() => setActiveService("all")}
              className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeService === "all"
                  ? "text-white"
                  : "text-[#4A5568] hover:text-[#171C2C] bg-[#F8F5E6]"
              }`}
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {activeService === "all" && (
                <motion.span
                  layoutId="activeServiceTab"
                  className="absolute inset-0 rounded-full bg-[#171C2C] -z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">All Services (6)</span>
            </button>

            {servicesData.map((svc) => {
              const isActive = activeService === svc.slug;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setActiveService(svc.slug)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[#4A5568] hover:text-[#1937A5] bg-[#F8F5E6]"
                  }`}
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceTab"
                      className="absolute inset-0 rounded-full bg-[#1937A5] -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{svc.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Concise Service Showcase Cards */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-14">
          {visibleServices.map((svc, index) => {
            const IconComp = iconMap[svc.iconName] || Truck;
            const isReversed = index % 2 === 1;
            const serviceNumber = String(
              servicesData.findIndex((s) => s.slug === svc.slug) + 1
            ).padStart(2, "0");

            return (
              <motion.article
                key={svc.slug}
                id={svc.slug}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="group scroll-mt-32 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#171C2C]/10 shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                  {/* Visual Column */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#071329] shadow-lg border border-slate-100">
                      <Image
                        src={svc.heroImage}
                        alt={`${svc.title} by Excellent Trans Corporation`}
                        fill
                        quality={95}
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#071329]/75 via-transparent to-[#071329]/25 pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-xl bg-[#071329]/85 text-white backdrop-blur-md border border-white/15 flex items-center gap-2">
                        <IconComp className="w-4 h-4 text-[#B6D94C]" />
                        <span className="text-[11px] font-bold tracking-wider uppercase">
                          {svc.tabLabel}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md text-[#171C2C] border border-white/40 shadow-sm">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#697586]">Transit</span>
                          <span className="font-bold text-[#1937A5] truncate">
                            {svc.transitSpeed}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 space-y-4 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center font-extrabold text-xs">
                        {serviceNumber}
                      </span>
                      <span className="text-[11px] font-bold text-[#6F8E16] tracking-[0.16em] uppercase">
                        BEST FOR: {svc.bestFor}
                      </span>
                    </div>

                    <div>
                      <h2
                        className="text-2xl sm:text-3xl font-extrabold text-[#171C2C] leading-tight"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {svc.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-[#1937A5] mt-1">
                        {svc.tagline}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                      {svc.overview}
                    </p>

                    {/* Compact Operational Specs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="p-3.5 rounded-2xl bg-[#F8F5E6] border border-[#171C2C]/10">
                        <p className="text-[11px] font-bold text-[#697586] uppercase tracking-wider">
                          Capacity Scope
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                          {svc.capacityRange}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#EAF1FC]/60 border border-[#1937A5]/15">
                        <p className="text-[11px] font-bold text-[#1937A5] uppercase tracking-wider">
                          Handling Standard
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                          {svc.handlingProtocol}
                        </p>
                      </div>
                    </div>

                    {/* 3 Crisp Key Highlights */}
                    <ul className="space-y-2 pt-1">
                      {svc.keyFeatures.slice(0, 3).map((feat) => (
                        <li key={feat.title} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#6F8E16] shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm text-[#171C2C]">
                            <strong className="font-bold">{feat.title}:</strong>{" "}
                            <span className="text-[#4A5568]">{feat.desc}</span>
                          </p>
                        </li>
                      ))}
                    </ul>

                    {/* Ideal Industries Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {svc.idealIndustries.slice(0, 4).map((ind) => (
                        <span
                          key={ind}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-[#EAF1FC] text-[#1937A5] font-semibold"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                      <Link
                        href={`/quote?service=${svc.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm hover:brightness-95 active:scale-95 transition-all shadow-xs whitespace-nowrap"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        Book {svc.tabLabel}
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      </Link>
                      <Link
                        href={`/services/${svc.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#171C2C] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
                      >
                        View Full Specs
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. Clean Mode Comparison Matrix */}
      <section className="py-12 md:py-16 bg-white border-t border-[#171C2C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-[#1937A5] uppercase">
              QUICK COMPARISON
            </span>
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Choose the Right Freight Mode
            </h2>
            <p className="text-[#4A5568] text-xs sm:text-sm mt-1.5">
              Compare payload capacity, transit model, and cargo security at a glance.
            </p>
          </div>
        </div>

        <div className="w-full sm:max-w-7xl sm:mx-auto sm:px-6 lg:px-8">
          <div className="w-full overflow-hidden border-y sm:border border-[#171C2C]/10 sm:rounded-2xl bg-white shadow-none sm:shadow-sm">
            <table className="w-full table-fixed text-left border-collapse text-[10px] min-[360px]:text-[11px] sm:text-sm">
              <thead>
                <tr className="bg-[#071329] text-white">
                  <th className="w-[20%] p-2 sm:p-4 font-bold border-r border-white/10 sm:border-r-0">
                    Spec
                  </th>
                  <th className="w-[20%] p-2 sm:p-4 font-bold text-[#B6D94C] border-r border-white/10 sm:border-r-0">
                    FTL
                  </th>
                  <th className="w-[20%] p-2 sm:p-4 font-bold border-r border-white/10 sm:border-r-0">
                    PTL
                  </th>
                  <th className="w-[20%] p-2 sm:p-4 font-bold border-r border-white/10 sm:border-r-0">
                    Industrial
                  </th>
                  <th className="w-[20%] p-2 sm:p-4 font-bold">
                    Port Cargo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-[#4A5568]">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 1 ? "bg-[#F8F5E6]/45" : "bg-white"}
                  >
                    <td className="p-2 sm:p-4 font-bold text-[#171C2C] border-r border-slate-100 sm:border-r-0">
                      {row.label}
                    </td>
                    <td className="p-2 sm:p-4 font-semibold text-[#1937A5] border-r border-slate-100 sm:border-r-0 leading-tight">
                      {row.ftl}
                    </td>
                    <td className="p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                      {row.ptl}
                    </td>
                    <td className="p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                      {row.industrial}
                    </td>
                    <td className="p-2 sm:p-4 leading-tight">{row.port}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Dark Navy Operational Edge Strip */}
      <section className="py-12 md:py-16 bg-[#071329] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p
              className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#B6D94C] mb-1.5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              OPERATIONAL STANDARD
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-white"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Built Into Every Dispatch
            </h2>
            <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {operationalEdge.map((item, idx) => {
              const EdgeIcon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 hover:border-[#B6D94C]/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-2xl font-extrabold text-[#B6D94C] leading-none"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {item.metric}
                    </span>
                    <EdgeIcon className="w-5 h-5 text-white/50" />
                  </div>
                  <h3
                    className="text-base font-bold text-white mt-3"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-blue-100/75 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Final Gradient CTA Banner */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F5E6]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="max-w-7xl mx-auto"
        >
          <div className="rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#1937A5] via-[#152E8A] to-[#0D2056] p-6 sm:p-8 lg:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
            <div className="text-center md:text-left">
              <h2
                className="text-xl sm:text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Need Help Matching the Right Vehicle?
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/80 mt-1">
                Share your cargo weight and route—our dispatch desk assigns the best truck in minutes.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#071329] font-bold text-sm px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Get Custom Quote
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
        </motion.div>
      </section>
    </div>
  );
}
