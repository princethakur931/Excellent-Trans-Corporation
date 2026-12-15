"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Factory,
  CarFront,
  FlaskConical,
  ShoppingBag,
  HardHat,
  Cog,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Truck,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { industriesData } from "./industriesData";

const iconMap = {
  Factory,
  CarFront,
  FlaskConical,
  ShoppingBag,
  HardHat,
  Cog,
};

const heroStats = [
  { value: "6", label: "Core Sectors" },
  { value: "99.2%", label: "On-Time SLA" },
  { value: "100+", label: "Industrial Hubs" },
  { value: "24/7", label: "Control Desk" },
];

const assuranceMetrics = [
  {
    value: "99.2%",
    title: "On-Time SLA Delivery",
    summary: "Disciplined corridor planning and dual drivers keep dispatches on schedule.",
  },
  {
    value: "Zero",
    title: "Pilferage Tolerance",
    summary: "Serialized bolt seals, digital gate logs, and 24/7 geofence tracking.",
  },
  {
    value: "100+",
    title: "Industrial Cities",
    summary: "Direct road routes connecting manufacturing clusters, SEZs, and seaports.",
  },
  {
    value: "24/7",
    title: "Dedicated Account Desk",
    summary: "Single point of contact for plant dispatchers and logistics heads.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function IndustriesClientView() {
  const [activeSector, setActiveSector] = useState<string>("all");

  const visibleIndustries =
    activeSector === "all"
      ? industriesData
      : industriesData.filter((ind) => ind.id === activeSector);

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative bg-[#071329] text-white pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden border-b border-white/10">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 bg-[#1937A5]/30 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#B6D94C]/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">Industries</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="max-w-3xl"
          >
            <span
              className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#B6D94C] uppercase mb-2.5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              SECTOR-SPECIFIC LOGISTICS
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Engineered Freight for{" "}
              <span className="text-[#B6D94C]">Key Industrial Sectors</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl">
              Tailored fleet protocols, compliance-ready handling, and SLA-backed transit built for India&apos;s core manufacturing and supply chain verticals.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#071329] font-bold text-sm px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Request Industry Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm px-5 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                {siteConfig.phone}
              </a>
            </div>
          </motion.div>

          {/* Hero Stat Strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {heroStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 + idx * 0.06 }}
                className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 px-4 py-3.5"
              >
                <p
                  className="text-2xl sm:text-3xl font-extrabold text-[#B6D94C] leading-none"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-blue-100/75 mt-1 font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Sticky Interactive Sector Filter Bar */}
      <section className="bg-white/95 backdrop-blur-md border-b border-[#171C2C]/10 sticky top-16 lg:top-[76px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            <button
              type="button"
              onClick={() => setActiveSector("all")}
              className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeSector === "all"
                  ? "text-white"
                  : "text-[#4A5568] hover:text-[#171C2C] bg-[#F8F5E6]"
              }`}
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {activeSector === "all" && (
                <motion.span
                  layoutId="activeIndustryTab"
                  className="absolute inset-0 rounded-full bg-[#171C2C] -z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">All Sectors (6)</span>
            </button>

            {industriesData.map((ind) => {
              const isActive = activeSector === ind.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveSector(ind.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "text-white"
                      : "text-[#4A5568] hover:text-[#1937A5] bg-[#F8F5E6]"
                  }`}
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeIndustryTab"
                      className="absolute inset-0 rounded-full bg-[#1937A5] -z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{ind.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Premium Industry Vertical Sections */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-14">
          {visibleIndustries.map((ind, index) => {
            const IconComp = iconMap[ind.iconName] || Factory;
            const isReversed = index % 2 === 1;

            return (
              <motion.article
                key={ind.id}
                id={ind.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="group scroll-mt-32 bg-white rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#171C2C]/10 shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                  {/* High-Res Photo Column */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#071329] shadow-lg border border-slate-100">
                      <Image
                        src={ind.image}
                        alt={`${ind.name} Logistics by Excellent Trans Corporation`}
                        fill
                        quality={95}
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#071329]/70 via-transparent to-[#071329]/25 pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-xl bg-[#071329]/85 text-white backdrop-blur-md border border-white/15 flex items-center gap-2">
                        <IconComp className="w-4 h-4 text-[#B6D94C]" />
                        <span className="text-[11px] font-bold tracking-wider uppercase">
                          {ind.shortName}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-white/95 backdrop-blur-md text-[#171C2C] border border-white/40 shadow-sm">
                        <div className="flex items-center gap-2 text-xs">
                          <Truck className="w-4 h-4 text-[#1937A5] shrink-0" />
                          <span className="font-semibold text-[#171C2C] truncate">
                            {ind.fleetMapped}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 space-y-4 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center font-extrabold text-xs">
                        {String(industriesData.findIndex((i) => i.id === ind.id) + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] font-bold text-[#6F8E16] tracking-[0.16em] uppercase">
                        SECTOR SOLUTION
                      </span>
                    </div>

                    <div>
                      <h2
                        className="text-2xl sm:text-3xl font-extrabold text-[#171C2C] leading-tight"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {ind.name}
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold text-[#1937A5] mt-1">
                        {ind.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                      {ind.description}
                    </p>

                    {/* Challenges & Solutions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                      <div className="p-4 rounded-2xl bg-[#F8F5E6] border border-[#171C2C]/10 space-y-2">
                        <h3 className="text-[11px] font-bold text-[#171C2C] uppercase tracking-wider flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                          Key Challenges
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#4A5568]">
                          {ind.challenges.map((c) => (
                            <li key={c} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-2xl bg-[#EAF1FC]/60 border border-[#1937A5]/15 space-y-2">
                        <h3 className="text-[11px] font-bold text-[#1937A5] uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#6F8E16]" />
                          Our Solution
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#171C2C]">
                          {ind.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#6F8E16] shrink-0 mt-0.5" />
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Compliance Tags */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#697586] uppercase tracking-wider">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#1937A5]" />
                        Standards:
                      </span>
                      {ind.complianceStandards.map((std) => (
                        <span
                          key={std}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-[#EAF1FC] text-[#1937A5] font-semibold"
                        >
                          {std}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-2 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                      <Link
                        href={`/quote?industry=${ind.id}`}
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm hover:brightness-95 active:scale-95 transition-all shadow-xs whitespace-nowrap"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        Request Quote
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-5 py-2.5 sm:py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#171C2C] font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
                      >
                        Talk to Specialist
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 4. Enterprise Assurance Section */}
      <section className="py-14 md:py-18 bg-[#071329] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mb-10"
          >
            <p
              className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#B6D94C] mb-1.5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              ENTERPRISE ASSURANCE
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Why Leading Industries Choose Us
            </h2>
            <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {assuranceMetrics.map((item, idx) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 hover:border-[#B6D94C]/40 transition-colors"
              >
                <span
                  className="text-2xl sm:text-3xl font-extrabold text-[#B6D94C] block leading-none"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {item.value}
                </span>
                <h3
                  className="text-base font-bold text-white mt-3"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {item.title}
                </h3>
                <p className="text-xs text-blue-100/75 mt-1.5 leading-relaxed">
                  {item.summary}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA Banner */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-[#F8F5E6]">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-7xl mx-auto"
        >
          <div className="rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#1937A5] via-[#152E8A] to-[#0D2056] p-6 sm:p-8 lg:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-5 shadow-xl">
            <div className="text-center md:text-left">
              <h2
                className="text-xl sm:text-2xl font-bold text-white"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Need Custom Plant Handling SOPs?
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/80 mt-1">
                Our operations team builds dedicated lane protocols for your factory dispatch requirements.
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
