import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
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
  HelpCircle,
  Layers,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { servicesData } from "../servicesData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((svc) => ({
    slug: svc.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const svc = servicesData.find((s) => s.slug === slug);
  if (!svc) return { title: "Service Not Found" };

  return {
    title: `${svc.title} | ${siteConfig.companyFullName}`,
    description: svc.tagline,
  };
}

const iconMap = {
  Truck,
  Boxes,
  Factory,
  PackageCheck,
  Route,
  Globe2,
};

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const svc = servicesData.find((s) => s.slug === slug);

  if (!svc) {
    notFound();
  }

  const IconComp = iconMap[svc.iconName] || Truck;

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Service Hero Banner */}
      <section className="relative bg-[#071329] text-white pt-10 pb-16 md:pt-14 md:pb-22 overflow-hidden border-b border-white/10">
        <div
          className="absolute -top-24 -right-24 w-96 h-96 bg-[#1937A5]/30 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#B6D94C]/10 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">{svc.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[#B6D94C] text-xs font-bold tracking-wider uppercase mb-4 border border-white/10">
                <IconComp className="w-4 h-4" />
                <span>EXCELLENT TRANS FREIGHT SPECIALTY</span>
              </div>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {svc.title}
              </h1>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                {svc.tagline}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/quote?service=${svc.slug}`}
                  className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-sm md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Book This Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={siteConfig.phoneLink}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  <Phone className="w-4 h-4 text-[#B6D94C]" />
                  Direct Call: {siteConfig.phone}
                </a>
              </div>
            </div>

            {/* Quick KPI Badge */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-4">
              <div className="border-b border-white/10 pb-3">
                <p className="text-xs text-[#B6D94C] font-bold uppercase tracking-wider">Payload Scope</p>
                <p className="text-sm font-semibold text-white mt-0.5">{svc.capacityRange}</p>
              </div>
              <div className="border-b border-white/10 pb-3">
                <p className="text-xs text-[#B6D94C] font-bold uppercase tracking-wider">Transit Velocity</p>
                <p className="text-sm font-semibold text-white mt-0.5">{svc.transitSpeed}</p>
              </div>
              <div>
                <p className="text-xs text-[#B6D94C] font-bold uppercase tracking-wider">Integrity Standard</p>
                <p className="text-sm font-semibold text-white mt-0.5">{svc.handlingProtocol}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Technical Breakdown */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-12">
              {/* Overview & Image */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-slate-800 shadow-md">
                  <Image
                    src={svc.heroImage}
                    alt={svc.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    priority
                  />
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Operational Overview
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  {svc.overview}
                </p>
              </div>

              {/* Key Features */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <h2
                  className="text-2xl font-extrabold text-[#171C2C]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Key Operational Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {svc.keyFeatures.map((feat) => (
                    <div
                      key={feat.title}
                      className="p-5 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 hover:border-[#1937A5]/30 transition-colors"
                    >
                      <h3
                        className="text-base font-bold text-[#171C2C] mb-1.5 flex items-center gap-2"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#1937A5]" />
                        {feat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fleet & Equipment Deployed */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                <h2
                  className="text-2xl font-extrabold text-[#171C2C] flex items-center gap-2"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  <Layers className="w-6 h-6 text-[#1937A5]" />
                  Dedicated Vehicles & Equipment Deployed
                </h2>
                <p className="text-slate-600 text-sm">
                  We deploy purpose-engineered transport equipment maintained to the highest safety standards:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {svc.equipment.map((eq) => (
                    <div
                      key={eq}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EAF1FC]/50 border border-[#1937A5]/10 text-xs sm:text-sm font-semibold text-[#171C2C]"
                    >
                      <Truck className="w-4 h-4 text-[#1937A5] shrink-0" />
                      <span>{eq}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs */}
              {svc.faqs.length > 0 && (
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-5">
                  <h2
                    className="text-2xl font-extrabold text-[#171C2C] flex items-center gap-2"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    <HelpCircle className="w-6 h-6 text-[#1937A5]" />
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4">
                    {svc.faqs.map((faq) => (
                      <div
                        key={faq.q}
                        className="p-4 rounded-xl bg-[#F8F5E6] border border-slate-200/80 space-y-1.5"
                      >
                        <h3 className="text-sm sm:text-base font-bold text-[#171C2C]">
                          {faq.q}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar — Booking & Industries */}
            <div className="lg:col-span-4 space-y-6">
              {/* Quick Inquiry Box */}
              <div className="bg-[#171C2C] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5 sticky top-28">
                <span className="text-xs font-bold text-[#B6D94C] uppercase tracking-wider">
                  INSTANT DISPATCH
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Book {svc.shortTitle}
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Connect with our commercial dispatch controller for instant vehicle allocation, route clearance, and confirmed freight rates.
                </p>
                <div className="space-y-3 pt-2">
                  <Link
                    href={`/quote?service=${svc.slug}`}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#B6D94C] text-[#171C2C] font-bold text-sm hover:brightness-95 transition-all shadow-md"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Calculate Freight Rate
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={siteConfig.phoneLink}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors border border-white/15"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    <Phone className="w-4 h-4 text-[#B6D94C]" />
                    {siteConfig.phone}
                  </a>
                </div>

                {/* Industries Benefiting */}
                <div className="pt-6 border-t border-white/10 space-y-3">
                  <h4 className="text-xs font-bold text-[#B6D94C] uppercase tracking-wider">
                    Ideal Industries
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {svc.idealIndustries.map((ind) => (
                      <span
                        key={ind}
                        className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white/90 font-medium"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Other Services Navigation */}
                <div className="pt-6 border-t border-white/10 space-y-2">
                  <h4 className="text-xs font-bold text-white/60 uppercase tracking-wider mb-2">
                    Other Services
                  </h4>
                  {servicesData
                    .filter((s) => s.slug !== svc.slug)
                    .map((other) => (
                      <Link
                        key={other.slug}
                        href={`/services/${other.slug}`}
                        className="flex items-center justify-between text-xs text-white/80 hover:text-[#B6D94C] py-1 transition-colors"
                      >
                        <span>{other.shortTitle}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
