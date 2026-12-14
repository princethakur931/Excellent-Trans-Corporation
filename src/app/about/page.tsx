import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  Eye,
  Truck,
  CheckCircle2,
  Award,
  Users,
  MapPin,
  Building2,
  FileCheck,
  Lock,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import AboutHero from "@/components/AboutHero";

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
      <AboutHero />

      {/* 2. Company Story & Vision */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl space-y-6">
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
        </div>
      </section>

      {/* 3. Core Values */}
      <section aria-label="Our Core Operational Values" className="w-full bg-white border-y border-slate-200/80 overflow-hidden">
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
