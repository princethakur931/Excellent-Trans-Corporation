import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
  ShieldCheck,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { servicesData } from "./servicesData";

export const metadata: Metadata = {
  title: `Our Logistics & Freight Services | ${siteConfig.companyFullName}`,
  description:
    "Explore our complete range of B2B transportation services: Full Truck Load (FTL), Part Truck Load (PTL), Industrial Machinery Cargo, Loading & Unloading, Domestic Inter-City Freight, and Port Drayage.",
};

const iconMap = {
  Truck,
  Boxes,
  Factory,
  PackageCheck,
  Route,
  Globe2,
};

export default function ServicesPage() {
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
            <span className="text-[#B6D94C] font-semibold">Services</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              END-TO-END FREIGHT CAPABILITY
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Engineered Transportation for{" "}
              <span className="text-[#B6D94C]">Every Industrial Need</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              From dedicated full truckloads and shared freight consolidation to out-of-gauge industrial machinery and port container drayage, Excellent Trans Corporation matches the right vehicle to your cargo demands.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-sm md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Instant Rate Calculator
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                Call Dispatch: {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Services Jump Nav */}
      <section className="bg-white border-b border-slate-200 sticky top-16 lg:top-[76px] z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar">
            {servicesData.map((svc) => (
              <a
                key={svc.slug}
                href={`#${svc.slug}`}
                className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#1937A5] hover:bg-[#EAF1FC] whitespace-nowrap transition-colors border border-slate-200/80"
              >
                {svc.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Services Detail List */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24">
          {servicesData.map((svc, index) => {
            const IconComp = iconMap[svc.iconName] || Truck;
            const isReversed = index % 2 === 1;

            return (
              <div
                key={svc.slug}
                id={svc.slug}
                className="scroll-mt-32 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isReversed ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Visual Image Column */}
                  <div className={`lg:col-span-5 ${isReversed ? "lg:order-2" : "lg:order-1"}`}>
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-lg border border-slate-100">
                      <Image
                        src={svc.heroImage}
                        alt={`${svc.title} by Excellent Trans Corporation`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div className="absolute top-4 left-4 p-3 rounded-xl bg-[#171C2C]/90 text-white backdrop-blur-sm border border-white/10 flex items-center gap-2.5">
                        <IconComp className="w-5 h-5 text-[#B6D94C]" />
                        <span className="text-xs font-bold tracking-wide uppercase">
                          {svc.shortTitle}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-sm text-[#171C2C] border border-slate-200">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-500">Transit:</span>
                          <span className="font-bold text-[#1937A5]">{svc.transitSpeed}</span>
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
                        {svc.shortTitle}
                      </span>
                    </div>

                    <h2
                      className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {svc.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {svc.overview}
                    </p>

                    {/* Operational Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3.5 rounded-xl bg-[#F8F5E6] border border-slate-200/80">
                        <p className="text-xs text-slate-500 font-medium">Capacity Scope</p>
                        <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                          {svc.capacityRange}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#F8F5E6] border border-slate-200/80">
                        <p className="text-xs text-slate-500 font-medium">Handling Protocol</p>
                        <p className="text-xs sm:text-sm font-bold text-[#171C2C] mt-0.5">
                          {svc.handlingProtocol}
                        </p>
                      </div>
                    </div>

                    {/* Key features bullets */}
                    <div className="space-y-2 pt-2">
                      {svc.keyFeatures.slice(0, 3).map((feat) => (
                        <div key={feat.title} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm text-slate-700">
                            <strong>{feat.title}:</strong> {feat.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/services/${svc.slug}`}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1937A5] text-white font-bold text-xs sm:text-sm hover:bg-[#0D2858] transition-colors"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        Explore Deep Specs
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/quote?service=${svc.slug}`}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-xs sm:text-sm hover:brightness-95 transition-all shadow-xs"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        Book {svc.shortTitle}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Service Comparison Matrix — Full width on mobile, no cramped box */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
              SELECT THE BEST FIT
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Service Comparison Guide
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Compare freight modes based on load size, transit velocity, and operational requirements.
            </p>
          </div>
        </div>

        {/* Full-width container: Edge-to-edge on mobile, framed on tablet/desktop */}
        <div className="w-full sm:max-w-7xl sm:mx-auto sm:px-6 lg:px-8">
          <div className="w-full overflow-hidden border-y sm:border border-slate-200 sm:rounded-2xl bg-white shadow-none sm:shadow-sm">
            <table className="w-full table-fixed text-left border-collapse text-[10px] min-[360px]:text-[11px] sm:text-sm">
              <thead>
                <tr className="bg-[#171C2C] text-white">
                  <th className="w-[22%] sm:w-[20%] p-1.5 min-[360px]:p-2 sm:p-4 font-bold border-r border-white/10 sm:border-r-0">
                    <span className="block sm:hidden">Parameter</span>
                    <span className="hidden sm:inline">Parameter</span>
                  </th>
                  <th className="w-[19.5%] sm:w-[20%] p-1.5 min-[360px]:p-2 sm:p-4 font-bold text-[#B6D94C] border-r border-white/10 sm:border-r-0">
                    <span className="block sm:hidden">FTL</span>
                    <span className="hidden sm:inline">Full Truck Load (FTL)</span>
                  </th>
                  <th className="w-[19.5%] sm:w-[20%] p-1.5 min-[360px]:p-2 sm:p-4 font-bold border-r border-white/10 sm:border-r-0">
                    <span className="block sm:hidden">PTL</span>
                    <span className="hidden sm:inline">Part Truck Load (PTL)</span>
                  </th>
                  <th className="w-[19.5%] sm:w-[20%] p-1.5 min-[360px]:p-2 sm:p-4 font-bold border-r border-white/10 sm:border-r-0">
                    <span className="block sm:hidden">Industrial</span>
                    <span className="hidden sm:inline">Industrial & Heavy Lift</span>
                  </th>
                  <th className="w-[19.5%] sm:w-[20%] p-1.5 min-[360px]:p-2 sm:p-4 font-bold">
                    <span className="block sm:hidden">Port Cargo</span>
                    <span className="hidden sm:inline">Port Container Drayage</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                <tr>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 font-bold text-[#171C2C] border-r border-slate-100 sm:border-r-0">
                    Load Size
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 font-semibold text-[#1937A5] border-r border-slate-100 sm:border-r-0 leading-tight">
                    <span className="block sm:hidden">Full truck (7T - 25T)</span>
                    <span className="hidden sm:inline">Full vehicle (7T - 25T)</span>
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    100 kg - 5,000 kg
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Up to 40T+ (ODC)
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 leading-tight">
                    <span className="block sm:hidden">20ft / 40ft ISO</span>
                    <span className="hidden sm:inline">20ft / 40ft ISO Container</span>
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 font-bold text-[#171C2C] border-r border-slate-100 sm:border-r-0">
                    Transit
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Direct Point-to-Point
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    <span className="block sm:hidden">Hub Consolidation</span>
                    <span className="hidden sm:inline">Scheduled Hub Consolidation</span>
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Surveyed Linehaul
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 leading-tight">
                    Port to Factory
                  </td>
                </tr>
                <tr>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 font-bold text-[#171C2C] border-r border-slate-100 sm:border-r-0">
                    Seal
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Digital / Bolt Seal
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    <span className="block sm:hidden">Barcoded Straps</span>
                    <span className="hidden sm:inline">Barcoded Cartons & Straps</span>
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Grade-80 Chain
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 leading-tight">
                    Customs Port Seal
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 font-bold text-[#171C2C] border-r border-slate-100 sm:border-r-0">
                    Tracking
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Live Vehicle GPS
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Milestone Hub Scans
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    GPS + Pilot Car
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 leading-tight">
                    Port & Highway GPS
                  </td>
                </tr>
                <tr>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 font-bold text-[#171C2C] border-r border-slate-100 sm:border-r-0">
                    Best For
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Daily factory loads
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Small batches & parts
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 border-r border-slate-100 sm:border-r-0 leading-tight">
                    Heavy CNCs & turbines
                  </td>
                  <td className="p-1.5 min-[360px]:p-2 sm:p-4 leading-tight">
                    Import / Export trade
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Direct CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-[#171C2C] to-[#1937A5] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-manrope)" }}>
              Need Assistance Selecting the Right Vehicle?
            </h2>
            <p className="text-white/80 text-sm sm:text-base mt-1">
              Our freight logistics engineers evaluate your cargo dimensions, weight, and delivery timeline to provide optimal vehicle recommendations.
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
