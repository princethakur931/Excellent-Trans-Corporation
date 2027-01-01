import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Eye,
  Truck,
  CheckCircle2,
  Award,
  Users,
  Building2,
  FileCheck,
  Lock,
  ShieldCheck,
  Radio,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import AboutHero from "@/components/AboutHero";
import AboutStatsGrid from "@/components/AboutStatsGrid";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.companyFullName}`,
  description:
    "Learn about Excellent Trans Corporation — 15+ years of trusted B2B logistics, heavy industrial transport, modern fleet operations, and nationwide supply chain solutions.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Page Hero Banner */}
      <AboutHero />

      {/* 2. Company Story, Highlights & Vision */}
      <section className="py-12 sm:py-16 md:py-22 bg-[#F8F5E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 md:space-y-10">
          {/* Top Story + Key Numbers Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left — Editorial Story */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] text-[#1937A5] uppercase">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#1937A5]" />
                  OUR JOURNEY &amp; EXPERTISE
                </span>
                <h2
                  className="text-[26px] sm:text-3xl md:text-4xl font-extrabold text-[#171C2C] leading-[1.2] tracking-tight text-balance"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Driving Supply Chain Excellence Across{" "}
                  <span className="text-[#1937A5]">India and Beyond</span>
                </h2>
              </div>

              <div className="pl-4 border-l-2 border-[#B6D94C]">
                <p className="text-[15px] sm:text-base text-slate-700 leading-relaxed">
                  Founded with a mission to eliminate uncertainty in freight logistics,{" "}
                  <strong className="font-bold text-[#171C2C]">
                    {siteConfig.companyFullName}
                  </strong>{" "}
                  has grown into a premier B2B logistics partner trusted by over{" "}
                  <strong className="font-semibold text-[#1937A5]">
                    500+ business clients
                  </strong>{" "}
                  across India — connecting factory floors, warehouses, and international gateway ports.
                </p>
              </div>

              <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
                Unlike unorganized transport operators, we combine disciplined fleet maintenance, certified drivers, continuous GPS telematics, and strict cargo lashing standards so every shipment arrives intact, secure, and right on schedule.
              </p>

              {/* Key Operational Pillars */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1">
                {[
                  { icon: ShieldCheck, label: "Strict Cargo Lashing" },
                  { icon: Radio, label: "24/7 GPS Telematics" },
                  { icon: Truck, label: "Disciplined Fleet Care" },
                ].map(({ icon: PillarIcon, label }) => (
                  <div
                    key={label}
                    className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-1.5 sm:gap-2.5 px-2 py-3 sm:px-3.5 sm:py-2.5 rounded-xl bg-white border border-slate-200/80 shadow-sm"
                  >
                    <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-lg bg-[#1937A5]/10 text-[#1937A5] flex items-center justify-center shrink-0">
                      <PillarIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold text-[#171C2C] leading-tight sm:leading-snug">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — 2x2 Track Record Stats (Animated) */}
            <AboutStatsGrid />
          </div>

          {/* Vision & Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-2">
            <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-[#EAF1FC] border border-[#1937A5]/15">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1937A5] to-[#3159E8]"
              />
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#1937A5] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Eye className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1937A5]/80 block">
                    Where We&apos;re Headed
                  </span>
                  <h3
                    className="text-lg font-extrabold text-[#171C2C] leading-tight"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Our Vision
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {siteConfig.companyStory.vision}
              </p>
            </div>

            <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B6D94C] to-[#8FB82E]"
              />
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-[#171C2C] text-[#B6D94C] flex items-center justify-center shrink-0 shadow-sm">
                  <Award className="w-5 h-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    How We Deliver
                  </span>
                  <h3
                    className="text-lg font-extrabold text-[#171C2C] leading-tight"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Our Mission
                  </h3>
                </div>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                {siteConfig.companyStory.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section aria-label="Our Core Operational Values" className="w-full bg-[#F8F5E6] border-y border-slate-200/80 overflow-hidden">
        {/* Mobile View Only */}
        <div className="block md:hidden w-full">
          <Image
            src="/images/core-values-mobile.jpg"
            alt="Our Core Operational Values — Zero-Compromise Cargo Safety, Live Visibility & Transparency, Predictable On-Time Transit, Scalable B2B Fleet Capacity"
            width={768}
            height={1024}
            sizes="100vw"
            className="w-full h-auto block"
          />
        </div>

        {/* Desktop / Window View Only */}
        <div className="hidden md:block w-full">
          <Image
            src="/images/core-values-desktop-v2.jpg"
            alt="Our Core Operational Values — Zero-Compromise Cargo Safety, Live Visibility & Transparency, Predictable On-Time Transit, Scalable B2B Fleet Capacity"
            width={1024}
            height={436}
            sizes="100vw"
            unoptimized
            className="w-full h-auto block"
          />
        </div>
      </section>

      {/* 4. Verified Standards & Safety Compliance */}
      <section className="py-12 sm:py-16 md:py-22 bg-[#F8F5E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
            {/* Left — Heading & Checklist */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] text-[#1937A5] uppercase">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#1937A5]" />
                  SAFETY &amp; GOVERNANCE
                </span>
                <h2
                  className="text-[26px] sm:text-3xl md:text-4xl font-extrabold text-[#171C2C] leading-[1.2] tracking-tight text-balance"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Engineered for Safe,{" "}
                  <span className="text-[#1937A5]">Tamper-Proof Transport</span>
                </h2>
              </div>

              <div className="pl-4 border-l-2 border-[#B6D94C]">
                <p className="text-[14.5px] sm:text-[15px] text-slate-600 leading-relaxed">
                  Cargo safety is not just a promise; it is built into every vehicle checklist, driver briefing, and electronic gateway verification.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                {[
                  { title: "24/7 Telematics & Geo-Fencing", desc: "Live route tracking with automatic deviation alerts and speed governing." },
                  { title: "Digital Manifest & Barcode Scanning", desc: "Tamper-evident verification at pickup, hub transit, and final delivery." },
                  { title: "Rigorous Heavy Machinery Lashing", desc: "Heavy-duty ratchet straps, corner protectors, and certified wooden chocking." },
                  { title: "Comprehensive Transit Insurance Support", desc: "Assistance with risk coverage and complete regulatory documentation." },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-[#1937A5]/25 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#1937A5]/10 text-[#1937A5] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[#171C2C] leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — 2x2 Governance Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* 01 — Zero-Theft Protocol */}
              <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#0D1B35] via-[#171C2C] to-[#1E2A44] text-white border border-white/10 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-200 flex flex-col justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-[#3159E8]/25 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#B6D94C]/80"
                />
                <div className="relative z-10 flex items-start justify-between">
                  <span className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-[#B6D94C] flex items-center justify-center shadow-sm">
                    <Lock className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-white/35 stat-number">
                    01
                  </span>
                </div>
                <div className="relative z-10 space-y-1.5">
                  <h3
                    className="text-lg font-extrabold leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Zero-Theft Protocol
                  </h3>
                  <p className="text-[13px] text-white/75 leading-relaxed">
                    Numbered mechanical and digital container seals prevent unauthorized access during long-haul inter-state transits.
                  </p>
                </div>
              </div>

              {/* 02 — GST & E-Way Bill Compliance */}
              <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#1937A5] via-[#2247C8] to-[#3159E8] text-white border border-white/15 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-200 flex flex-col justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/15 blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[#B6D94C]/80"
                />
                <div className="relative z-10 flex items-start justify-between">
                  <span className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 text-[#B6D94C] flex items-center justify-center shadow-sm">
                    <FileCheck className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-white/45 stat-number">
                    02
                  </span>
                </div>
                <div className="relative z-10 space-y-1.5">
                  <h3
                    className="text-lg font-extrabold leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    GST &amp; E-Way Bill Compliance
                  </h3>
                  <p className="text-[13px] text-white/85 leading-relaxed">
                    Instant electronic e-way bill verification and computerized consignor-consignee manifests avoid highway checkpost delays.
                  </p>
                </div>
              </div>

              {/* 03 — Trained Commercial Drivers */}
              <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-[#EAF1FC] border border-[#1937A5]/15 text-[#171C2C] shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1937A5] to-[#3159E8]"
                />
                <div className="flex items-start justify-between">
                  <span className="w-11 h-11 rounded-xl bg-[#1937A5] text-white flex items-center justify-center shadow-sm">
                    <Users className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-[#1937A5]/40 stat-number">
                    03
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3
                    className="text-lg font-extrabold leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Trained Commercial Drivers
                  </h3>
                  <p className="text-[13px] text-slate-600 leading-relaxed">
                    Dual-driver setups on long corridors exceeding 800 km ensure safety, driver alertness, and continuous transit velocity.
                  </p>
                </div>
              </div>

              {/* 04 — Dedicated Hub Infrastructure */}
              <div className="relative overflow-hidden p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 text-[#171C2C] shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 flex flex-col justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B6D94C] to-[#8FB82E]"
                />
                <div className="flex items-start justify-between">
                  <span className="w-11 h-11 rounded-xl bg-[#171C2C] text-[#B6D94C] flex items-center justify-center shadow-sm">
                    <Building2 className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-extrabold tracking-widest text-slate-400 stat-number">
                    04
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3
                    className="text-lg font-extrabold leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Dedicated Hub Infrastructure
                  </h3>
                  <p className="text-[13px] text-slate-600 leading-relaxed">
                    Strategically situated staging yards equipped with loading docks, forklifts, and 24x7 security monitoring.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Ready to Partner CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-[#1937A5] to-[#3159E8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-manrope)" }}>
              Ready to Upgrade Your Industrial Supply Chain?
            </h2>
            <p className="text-white/80 text-sm sm:text-base mt-1">
              Speak with our commercial freight specialists to get tailored vehicle allocation and pricing.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/quote"
              className="px-6 py-3 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-sm sm:text-base hover:brightness-95 transition-all shadow-md"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Get a Quote Now
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-sm sm:text-base transition-all border border-white/20"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
