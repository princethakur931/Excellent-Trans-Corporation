import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Scale,
  FileCheck2,
  ShieldAlert,
  Clock,
  CheckCircle2,
  Building2,
  Truck,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `Terms & Conditions of Freight & Logistics | ${siteConfig.companyFullName} (Pune, Maharashtra, India)`,
  description:
    "Official Terms & Conditions of Excellent Trans Corporation (Excellent Transport Corporation), Pune, Maharashtra, India. Governing FTL, PTL, industrial cargo, E-Way Bill compliance, Lorry Receipt (L.R.), transit insurance, and carrier liability.",
  keywords: [
    "Excellent Trans Corporation terms and conditions",
    "Excellent Transport Corporation Pune",
    "transport company in Pune Maharashtra India",
    "B2B freight terms India",
    "lorry receipt bilty terms",
    "E-way bill logistics compliance",
    "industrial cargo transport terms",
  ],
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: `Terms & Conditions | ${siteConfig.companyFullName}`,
    description:
      "Standard operating terms governing road transport, fleet dispatch, documentation, transit liability, and billing at Excellent Trans Corporation, Pune, Maharashtra.",
    url: "/terms-and-conditions",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.companyFullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms & Conditions | ${siteConfig.companyFullName}`,
    description:
      "Freight, fleet dispatch, E-Way Bill, and carrier liability terms for Excellent Trans Corporation (Pune, Maharashtra, India).",
  },
};

const termsSections = [
  { id: "agreement", number: "01", title: "Service Agreement & Scope" },
  { id: "booking", number: "02", title: "Quotations, Booking & Detention" },
  { id: "documentation", number: "03", title: "GST, E-Way Bill & Declarations" },
  { id: "packaging", number: "04", title: "Packaging, Loading & Lashing" },
  { id: "prohibited", number: "05", title: "Prohibited & Hazardous Cargo" },
  { id: "transit", number: "06", title: "Transit Timelines & Force Majeure" },
  { id: "billing", number: "07", title: "Freight Charges & Payment Terms" },
  { id: "insurance", number: "08", title: "Transit Insurance & Claims" },
  { id: "jurisdiction", number: "09", title: "Governing Law & Jurisdiction" },
  { id: "contact", number: "10", title: "Commercial & Legal Contact" },
];

export default function TermsAndConditionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Terms & Conditions | ${siteConfig.companyFullName}`,
    description:
      "Standard Terms and Conditions governing B2B road transportation, FTL/PTL dispatch, and industrial logistics services at Excellent Trans Corporation, Pune, Maharashtra, India.",
    url: "https://excellenttranscorporation.in/terms-and-conditions",
    inLanguage: "en-IN",
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.companyFullName,
      alternateName: "Excellent Transport Corporation",
      url: "https://excellenttranscorporation.in",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://excellenttranscorporation.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Terms & Conditions",
          item: "https://excellenttranscorporation.in/terms-and-conditions",
        },
      ],
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.companyFullName,
      alternateName: "Excellent Transport Corporation",
      telephone: siteConfig.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Transport Nagar - Nigdi",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
  };

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero Banner */}
      <section className="relative bg-[#171C2C] text-white pt-12 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:24px_24px]" />
        <div
          className="absolute -top-24 -right-24 w-96 h-96 bg-[#1937A5]/30 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[#B6D94C] font-semibold">Terms &amp; Conditions</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#B6D94C] uppercase bg-[#B6D94C]/10 border border-[#B6D94C]/30 px-3 py-1 rounded-full"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Scale className="w-3.5 h-3.5" />
                Terms of Service
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-[#B6D94C]" />
                Effective: December 2026
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-[#B6D94C]" />
                Jurisdiction: Pune, Maharashtra
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Terms &amp; Conditions of{" "}
              <span className="text-[#B6D94C]">Logistics &amp; Freight</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Standard commercial and operational terms governing road transport,
              Full Truck Load (FTL), Part Truck Load (PTL), industrial cargo handling,
              and port drayage by{" "}
              <strong className="text-white">{siteConfig.companyFullName}</strong>{" "}
              (<em>Excellent Transport Corporation</em>).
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

      {/* 2. Main Terms Content with Sticky TOC */}
      <section className="py-12 md:py-18 bg-[#FAF9F6] text-[#171C2C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              {/* Quick Navigation */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80">
                <h2
                  className="text-sm font-bold uppercase tracking-wider text-[#171C2C] mb-4 flex items-center gap-2"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  <FileCheck2 className="w-4 h-4 text-[#1937A5]" />
                  Clauses &amp; Sections
                </h2>
                <nav aria-label="Terms and conditions sections">
                  <ul className="space-y-1">
                    {termsSections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-[#4A5568] hover:bg-[#EAF1FC] hover:text-[#1937A5] font-medium transition-colors"
                        >
                          <span className="text-xs font-bold text-[#1937A5] bg-[#EAF1FC] px-2 py-0.5 rounded-md">
                            {sec.number}
                          </span>
                          <span>{sec.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Key Compliance Callout */}
              <div className="bg-[#171C2C] text-white rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#B6D94C]/15 flex items-center justify-center">
                    <Truck className="w-4 h-4 text-[#B6D94C]" />
                  </div>
                  <h3
                    className="text-base font-bold"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Mandatory Dispatch Checklist
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  To ensure uninterrupted transit across state borders and checkposts,
                  every consignment must be accompanied by valid statutory paperwork
                  prior to vehicle departure.
                </p>
                <div className="pt-2 border-t border-white/10 space-y-2 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0" />
                    <span>Valid GST Tax Invoice / Delivery Challan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0" />
                    <span>Active E-Way Bill (Part A &amp; Part B)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0" />
                    <span>Signed Lorry Receipt (L.R. / Bilty)</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Content */}
            <div className="lg:col-span-8 space-y-6">
              <article className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200/80 space-y-10">
                {/* 01 */}
                <section id="agreement" className="scroll-mt-24">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      01
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Service Agreement &amp; Scope
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-3">
                    By booking a vehicle, accepting a freight quotation, or handing over
                    cargo to <strong>{siteConfig.companyFullName}</strong> (also
                    operating as <strong>Excellent Transport Corporation</strong>),
                    headquartered in Pune, Maharashtra, India, the consignor/client
                    agrees to be bound by these Terms &amp; Conditions and the terms
                    printed on the Consignment Note (Lorry Receipt / Bilty).
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    Where a separate Master Service Agreement (MSA) or annual rate
                    contract is executed in writing between the client and{" "}
                    {siteConfig.companyFullName}, the specific commercial clauses of
                    that signed contract shall prevail in case of any conflict.
                  </p>
                </section>

                {/* 02 */}
                <section id="booking" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      02
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Quotations, Vehicle Placement &amp; Detention
                    </h2>
                  </div>
                  <ul className="space-y-3 text-sm sm:text-base text-[#4A5568]">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#1937A5] shrink-0 mt-0.5" />
                      <span>
                        <strong>Quote Validity:</strong> Freight quotations are based on
                        declared weight, cargo dimensions, route lane, and prevailing
                        diesel prices, and remain valid for 7 days unless stated
                        otherwise.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#1937A5] shrink-0 mt-0.5" />
                      <span>
                        <strong>Loading/Unloading Free Time &amp; Detention:</strong>{" "}
                        Standard free time for loading or unloading is subject to the
                        confirmed booking terms (typically 12–24 hours for FTL).
                        Delays beyond agreed free time at factory gates or warehouses
                        attract applicable per-day vehicle detention charges.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#1937A5] shrink-0 mt-0.5" />
                      <span>
                        <strong>Cancellation:</strong> If a confirmed vehicle is
                        cancelled after dispatch or placement at the loading point,
                        applicable placement/mobilization charges may be billed.
                      </span>
                    </li>
                  </ul>
                </section>

                {/* 03 */}
                <section id="documentation" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      03
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      GST, E-Way Bill &amp; Consignor Declarations
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                    The consignor is solely responsible for providing accurate, lawful,
                    and complete statutory documentation prior to vehicle departure,
                    including:
                  </p>
                  <div className="bg-[#F8F5E6] rounded-xl p-5 border border-slate-200/80 space-y-2 text-sm text-[#4A5568]">
                    <p>
                      • Valid GST Tax Invoice, Delivery Challan, and Packaging List
                      matching the physical cargo.
                    </p>
                    <p>
                      • Active E-Way Bill (with Part-A and accurate transporter/vehicle
                      Part-B details) as mandated under Indian GST laws.
                    </p>
                    <p>
                      • Accurate declaration of gross weight, dimensions, and nature of
                      goods. Overloading beyond RTO-permitted axle/gross vehicle weight
                      (GVW) limits is strictly prohibited.
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed mt-3">
                    Any penalties, tax seizures, or transit delays arising from
                    incomplete, expired, or misdeclared documents shall be borne
                    exclusively by the consignor/consignee.
                  </p>
                </section>

                {/* 04 */}
                <section id="packaging" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      04
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Packaging, Loading &amp; Cargo Safety
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-3">
                    Goods must be packed in road-worthy, weather-resistant industrial
                    packaging (pallets, crates, shrink-wrap, or sealed cartons) suitable
                    for long-haul road transit.
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    For heavy industrial machinery or oversized cargo, our crew
                    coordinates multi-point chain lashing and timber chocking. Unless
                    explicitly included in the scope of work, dockside crane/forklift
                    arrangements at origin and destination are the responsibility of
                    the shipper/consignee.
                  </p>
                </section>

                {/* 05 */}
                <section id="prohibited" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      05
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Prohibited &amp; Hazardous Cargo
                    </h2>
                  </div>
                  <div className="flex items-start gap-3 bg-amber-50 border border-amber-200/80 rounded-xl p-4 text-sm text-amber-950">
                    <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      {siteConfig.companyFullName} does not accept contraband,
                      narcotics, explosives, firearms, currency, precious bullion, or
                      unpermitted hazardous/flammable chemicals. Regulated industrial
                      chemicals are accepted only under prior written approval with
                      MSDS sheets and statutory ADR/explosive-license clearances.
                    </p>
                  </div>
                </section>

                {/* 06 */}
                <section id="transit" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      06
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Transit Timelines &amp; Force Majeure
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    Estimated transit durations are provided in good faith based on
                    standard highway corridors and GPS route planning. While we strive
                    for 100% on-time delivery, {siteConfig.companyFullName} shall not be
                    liable for delays caused by Force Majeure events—including severe
                    weather, floods, highway blockades, strikes, statutory/RTO
                    inspections, no-entry city restrictions, or natural calamities.
                  </p>
                </section>

                {/* 07 */}
                <section id="billing" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      07
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Freight Charges, Taxes &amp; Payment Terms
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    Freight invoices are payable as per the agreed credit cycle or
                    &ldquo;To-Pay / Paid&rdquo; terms stated on the Lorry Receipt. GST
                    is applicable as per prevailing Government of India notifications
                    (FCM or RCM as agreed). Unpaid balances beyond the agreed due date
                    may attract statutory commercial interest and carrier lien rights as
                    permitted by law.
                  </p>
                </section>

                {/* 08 */}
                <section id="insurance" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      08
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Transit Insurance &amp; Liability Limitations
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-3">
                    Unless explicitly booked under &ldquo;Carrier&apos;s Risk&rdquo;
                    with an agreed risk-coverage surcharge, consignments are generally
                    transported at &ldquo;Owner&apos;s Risk&rdquo; under the Carriage by
                    Road Act, 2007. We strongly advise corporate shippers to maintain
                    comprehensive marine/transit insurance for high-value machinery,
                    automotive, and pharmaceutical cargo.
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    Any visible shortage or transit damage must be endorsed on the
                    Proof of Delivery (POD) at the time of unloading and formally
                    notified to our desk in writing within 48 hours of delivery so a
                    Damage/Shortage Certificate can be issued for insurance processing.
                  </p>
                </section>

                {/* 09 */}
                <section id="jurisdiction" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      09
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Governing Law &amp; Jurisdiction
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    These Terms &amp; Conditions and all transport contracts entered
                    into by {siteConfig.companyFullName} shall be governed by and
                    construed in accordance with the laws of India. Any dispute arising
                    out of or in connection with our services shall be subject to the
                    exclusive jurisdiction of the competent courts in{" "}
                    <strong>Pune, Maharashtra, India</strong>.
                  </p>
                </section>

                {/* 10 */}
                <section id="contact" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      10
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Commercial &amp; Legal Contact
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-5">
                    For contract clarifications, rate agreements, or dispatch queries,
                    please contact our Pune Head Office:
                  </p>
                  <div className="bg-[#F8F5E6] rounded-2xl p-6 border border-slate-200/80 space-y-3 text-sm sm:text-base">
                    <div className="flex items-center gap-2.5 font-bold text-[#171C2C] text-base">
                      <Building2 className="w-5 h-5 text-[#1937A5]" />
                      <span>{siteConfig.companyFullName} (Head Office)</span>
                    </div>
                    <p className="text-[#4A5568] flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#1937A5] shrink-0" />
                      <span>{siteConfig.address}</span>
                    </p>
                    <p className="text-[#4A5568] flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#1937A5] shrink-0" />
                      <span>
                        24x7 Desk:{" "}
                        <a
                          href={siteConfig.phoneLink}
                          className="text-[#1937A5] font-semibold hover:underline"
                        >
                          {siteConfig.phone}
                        </a>
                      </span>
                    </p>
                    <p className="text-[#4A5568] flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#1937A5] shrink-0" />
                      <span>
                        Email:{" "}
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="text-[#1937A5] font-semibold hover:underline"
                        >
                          {siteConfig.email}
                        </a>
                      </span>
                    </p>
                  </div>
                </section>
              </article>

              {/* Bottom Navigation Strip */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#171C2C]">
                    Ready to book a reliable transport partner in Pune &amp; across India?
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A5568]">
                    Get an instant FTL/PTL quote or review our Privacy Policy.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/privacy-policy"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EAF1FC] text-[#1937A5] font-bold text-sm hover:bg-[#d8e5fb] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-sm hover:brightness-95 transition-all"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
