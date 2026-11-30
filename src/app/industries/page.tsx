import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
  ShieldCheck,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { industriesData } from "./industriesData";

export const metadata: Metadata = {
  title: `Industries We Serve | ${siteConfig.companyFullName}`,
  description:
    "Tailored B2B logistics solutions for Manufacturing, Automotive, Pharmaceuticals, FMCG, Construction, and Heavy Engineering. Reliable linehaul and fleet capacity built for enterprise supply chains.",
};

const iconMap = {
  Factory,
  CarFront,
  FlaskConical,
  ShoppingBag,
  HardHat,
  Cog,
};

export default function IndustriesPage() {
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
            <span className="text-[#B6D94C] font-semibold">Industries</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              INDUSTRY-FOCUSED FREIGHT LOGISTICS
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Custom Transportation Engineered for{" "}
              <span className="text-[#B6D94C]">Leading Industrial Sectors</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Every industry faces distinct supply chain pressures — from automotive assembly line JIT windows to pharma tamper-proof seals and heavy engineering lashing. Excellent Trans Corporation tailors fleet protocols to match your sector&apos;s rigorous demands.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-sm md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Request Industry Freight Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                Industry Desk: {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Industry Quick Navigation Pills */}
      <section className="bg-white border-b border-slate-200 sticky top-16 lg:top-[76px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {industriesData.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.id}`}
                className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#1937A5] hover:bg-[#EAF1FC] whitespace-nowrap transition-colors border border-slate-200/80"
              >
                {ind.shortName}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Detailed Industry Vertical Sections */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          {industriesData.map((ind, index) => {
            const IconComp = iconMap[ind.iconName] || Factory;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={ind.id}
                id={ind.id}
                className="scroll-mt-32 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Photo Column */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-lg border border-slate-100">
                      <Image
                        src={ind.image}
                        alt={`${ind.name} Logistics by Excellent Trans Corporation`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div className="absolute top-4 left-4 p-3 rounded-xl bg-[#171C2C]/90 text-white backdrop-blur-sm border border-white/10 flex items-center gap-2.5">
                        <IconComp className="w-5 h-5 text-[#B6D94C]" />
                        <span className="text-xs font-bold tracking-wide uppercase">
                          {ind.shortName} Logistics
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-sm text-[#171C2C] border border-slate-200">
                        <div className="flex items-center gap-2 text-xs">
                          <Truck className="w-4 h-4 text-[#1937A5] shrink-0" />
                          <span className="font-semibold text-slate-700 truncate">
                            <strong>Fleet:</strong> {ind.fleetMapped}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className={`lg:col-span-7 space-y-5 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center font-bold text-sm">
                        0{index + 1}
                      </span>
                      <span className="text-xs font-bold text-[#1937A5] tracking-wider uppercase">
                        INDUSTRY SECTOR SOLUTION
                      </span>
                    </div>

                    <h2
                      className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {ind.name}
                    </h2>

                    <p className="text-sm font-semibold text-[#1937A5]">
                      {ind.subtitle}
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {ind.description}
                    </p>

                    {/* Challenges & Solutions */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 space-y-2">
                        <h3 className="text-xs font-bold text-red-900 uppercase tracking-wider flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                          Sector Challenge
                        </h3>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {ind.challenges.map((c) => (
                            <li key={c} className="flex items-start gap-1.5">
                              <span className="text-red-500 font-bold shrink-0">•</span>
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                        <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Our Engineered Solution
                        </h3>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {ind.solutions.map((s) => (
                            <li key={s} className="flex items-start gap-1.5">
                              <span className="text-emerald-600 font-bold shrink-0">✓</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Compliance Tags */}
                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-500">Compliance Standards:</span>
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
                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/quote?industry=${ind.id}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-xs sm:text-sm hover:brightness-95 transition-all shadow-xs"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        Request Quote for {ind.shortName}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#171C2C] font-semibold text-xs sm:text-sm transition-colors"
                      >
                        Talk to Industry Specialist
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Enterprise Logistics Guarantee */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
              ENTERPRISE ASSURANCE
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Why Leading Indian Industries Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-2.5">
              <span className="text-2xl font-extrabold text-[#1937A5] block">99.2%</span>
              <h3 className="text-base font-bold text-[#171C2C]">On-Time SLA Delivery</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Disciplined corridor planning and dual drivers keep your dispatches strictly on schedule.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-2.5">
              <span className="text-2xl font-extrabold text-[#1937A5] block">Zero</span>
              <h3 className="text-base font-bold text-[#171C2C]">Pilferage Tolerance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Serialized bolt seals, digital gate records, and round-the-clock geofence tracking.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-2.5">
              <span className="text-2xl font-extrabold text-[#1937A5] block">150+</span>
              <h3 className="text-base font-bold text-[#171C2C]">Industrial Cities</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Direct road routes connecting major manufacturing clusters, SEZs, and major ports.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-2.5">
              <span className="text-2xl font-extrabold text-[#1937A5] block">24/7</span>
              <h3 className="text-base font-bold text-[#171C2C]">Dedicated Key Account Desk</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Single point of contact for corporate logistics directors and plant dispatch officers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-[#171C2C] to-[#1937A5] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-manrope)" }}>
              Have Specific Industrial Handling Guidelines?
            </h2>
            <p className="text-white/80 text-sm sm:text-base mt-1">
              Our engineering team drafts custom Standard Operating Procedures (SOPs) matching your plant&apos;s exact requirements.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/quote"
              className="px-6 py-3 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-sm sm:text-base hover:brightness-95 transition-all shadow-md"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Get Custom Quote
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
