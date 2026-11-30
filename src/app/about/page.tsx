import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  Eye,
  Truck,
  CheckCircle2,
  ChevronRight,
  Award,
  Users,
  MapPin,
  Building2,
  FileCheck,
  Lock,
  ArrowRight,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.companyFullName}`,
  description:
    "Learn about Excellent Trans Corporation — 15+ years of trusted B2B logistics, heavy industrial transport, modern fleet operations, and nationwide supply chain solutions.",
};

const iconMap = {
  ShieldCheck,
  Clock,
  Eye,
  Truck,
};

export default function AboutPage() {
  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171C2C] text-white pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              WHO WE ARE
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Moving Industries With Reliability,{" "}
              <span className="text-[#B6D94C]">Integrity & Scale</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              {siteConfig.companyStory.subtitle} We empower manufacturers, industrial plants, and commercial enterprises with dependable point-to-point road freight.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-sm md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Request Freight Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                Call Desk: {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Story & Vision */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left text */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
                OUR JOURNEY & EXPERTISE
              </span>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] leading-snug"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {siteConfig.companyStory.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Founded with a mission to eliminate uncertainty in freight logistics, <strong>{siteConfig.companyFullName}</strong> has grown into a premier logistics provider trusted by over 500 business clients across India. We bridge the critical gap between factory production floors, regional distribution warehouses, and international gateway ports.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Unlike unorganized transport operators, we combine disciplined fleet maintenance, certified drivers, continuous GPS telematics, and strict cargo lashing standards to ensure that every shipment reaches its destination intact, secure, and right on schedule.
              </p>

              {/* Vision & Mission cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-5 rounded-2xl bg-[#EAF1FC] border border-[#1937A5]/10">
                  <h3 className="text-[#1937A5] font-bold text-base mb-2 flex items-center gap-2" style={{ fontFamily: "var(--font-manrope)" }}>
                    <Eye className="w-4 h-4 text-[#1937A5]" />
                    Our Vision
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {siteConfig.companyStory.vision}
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-[#F8F5E6] border border-slate-200">
                  <h3 className="text-[#171C2C] font-bold text-base mb-2 flex items-center gap-2" style={{ fontFamily: "var(--font-manrope)" }}>
                    <Award className="w-4 h-4 text-[#1937A5]" />
                    Our Mission
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {siteConfig.companyStory.mission}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] bg-slate-800">
                <Image
                  src="/images/hero-truck-excellent-v3.webp"
                  alt="Excellent Trans Corporation Heavy Container Logistics Fleet"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171C2C]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white p-3 rounded-xl bg-[#171C2C]/85 backdrop-blur-sm border border-white/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#B6D94C] font-bold uppercase tracking-wider">Fleet Standard</p>
                      <p className="text-sm font-semibold">100% Telematics & Port-Compliant</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#1937A5] text-white font-medium">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-16 md:py-20 bg-[#F8F5E6] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
              PRINCIPLES THAT DEFINE US
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Our Core Operational Values
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Every route planned, every container sealed, and every dispatch monitored is guided by these commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.values.map((val) => {
              const IconComp = iconMap[val.icon as keyof typeof iconMap] || ShieldCheck;
              return (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-[#1937A5]/30 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] text-[#1937A5] group-hover:bg-[#1937A5] group-hover:text-white transition-colors flex items-center justify-center mb-5">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3
                      className="text-lg font-bold text-[#171C2C] mb-2 group-hover:text-[#1937A5] transition-colors"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-[#1937A5]">
                    <CheckCircle2 className="w-4 h-4 text-[#B6D94C]" />
                    <span>Standard Operating Protocol</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Verified Standards & Safety Compliance */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
                SAFETY & GOVERNANCE
              </span>
              <h2
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] mt-2 mb-4"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Engineered for Safe, Tamper-Proof Transport
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Cargo safety is not just a promise; it is built into every vehicle checklist, driver briefing, and electronic gateway verification.
              </p>
              <div className="space-y-3.5">
                {[
                  { title: "24/7 Telematics & Geo-Fencing", desc: "Live route tracking with automatic deviation alerts and speed governing." },
                  { title: "Digital Manifest & Barcode Scanning", desc: "Tamper-evident verification at pickup, hub transit, and final delivery." },
                  { title: "Rigorous Heavy Machinery Lashing", desc: "Heavy-duty ratchet straps, corner protectors, and certified wooden chocking." },
                  { title: "Comprehensive Transit Insurance Support", desc: "Assistance with risk coverage and complete regulatory documentation." },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#B6D94C]/30 text-[#171C2C] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1937A5]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#171C2C]">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#171C2C] text-white space-y-3">
                <Lock className="w-8 h-8 text-[#B6D94C]" />
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-manrope)" }}>
                  Zero-Theft Protocol
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  Numbered mechanical and digital container seals prevent unauthorized access during long-haul inter-state transits.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#1937A5] text-white space-y-3">
                <FileCheck className="w-8 h-8 text-[#B6D94C]" />
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-manrope)" }}>
                  GST & E-Way Bill Compliance
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  Instant electronic e-way bill verification and computerized consignor-consignee manifests avoid highway checkpost delays.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#EAF1FC] border border-[#1937A5]/20 text-[#171C2C] space-y-3">
                <Users className="w-8 h-8 text-[#1937A5]" />
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-manrope)" }}>
                  Trained Commercial Drivers
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dual-driver setups on long corridors exceeding 800 km ensure safety, driver alertness, and continuous transit velocity.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200 text-[#171C2C] space-y-3">
                <Building2 className="w-8 h-8 text-[#1937A5]" />
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-manrope)" }}>
                  Dedicated Hub Infrastructure
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Strategically situated staging yards equipped with loading docks, forklifts, and 24x7 security monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Company Growth Milestones */}
      <section className="py-16 md:py-24 bg-[#171C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase">
              OUR MILESTONES
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              15+ Years of Logistics Evolution
            </h2>
            <p className="text-white/70 text-sm sm:text-base mt-2">
              Continuous investment in fleet capability, technology, and customer partnership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {siteConfig.milestones.map((m) => (
              <div
                key={m.year}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#B6D94C]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span
                    className="text-2xl sm:text-3xl font-extrabold text-[#B6D94C] block mb-2"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {m.year}
                  </span>
                  <h3 className="text-base font-bold text-white mb-2" style={{ fontFamily: "var(--font-manrope)" }}>
                    {m.title}
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {m.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-[#3159E8] uppercase tracking-wider font-semibold">
                  Milestone Achieved
                </div>
              </div>
            ))}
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
