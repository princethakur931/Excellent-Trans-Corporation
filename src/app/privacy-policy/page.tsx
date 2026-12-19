import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Lock,
  FileText,
  Clock,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `Privacy Policy & Data Protection | ${siteConfig.companyFullName} (Pune, Maharashtra, India)`,
  description:
    "Read the official Privacy Policy of Excellent Trans Corporation (Excellent Transport Corporation), Pune, Maharashtra, India. Learn how we safeguard B2B shipper data, GST/E-Way bill records, GPS tracking, and freight enquiry details.",
  keywords: [
    "Excellent Trans Corporation privacy policy",
    "Excellent Transport Corporation Pune",
    "transport company in Pune Maharashtra India",
    "B2B logistics data protection",
    "freight forwarding privacy policy India",
    "DPDP Act logistics compliance",
  ],
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: `Privacy Policy & Data Protection | ${siteConfig.companyFullName}`,
    description:
      "How Excellent Trans Corporation (Pune, Maharashtra, India) collects, secures, and manages corporate shipping, consignment, and enquiry information.",
    url: "/privacy-policy",
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.companyFullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${siteConfig.companyFullName}`,
    description:
      "Corporate data protection and privacy standards for B2B freight and industrial transport operations in Pune, Maharashtra, and across India.",
  },
};

const policySections = [
  { id: "scope", number: "01", title: "Introduction & Scope" },
  { id: "collection", number: "02", title: "Information We Collect" },
  { id: "usage", number: "03", title: "How We Use Your Information" },
  { id: "sharing", number: "04", title: "Data Sharing & Operational Disclosure" },
  { id: "security", number: "05", title: "Data Security & Retention" },
  { id: "cookies", number: "06", title: "Cookies & Website Analytics" },
  { id: "rights", number: "07", title: "Your Rights & Consent" },
  { id: "contact", number: "08", title: "Grievance & Contact Officer" },
];

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Privacy Policy | ${siteConfig.companyFullName}`,
    description:
      "Official Privacy Policy and Data Protection standards for Excellent Trans Corporation (Excellent Transport Corporation), Pune, Maharashtra, India.",
    url: "https://excellenttranscorporation.in/privacy-policy",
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
          name: "Privacy Policy",
          item: "https://excellenttranscorporation.in/privacy-policy",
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
            <span className="text-[#B6D94C] font-semibold">Privacy Policy</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#B6D94C] uppercase bg-[#B6D94C]/10 border border-[#B6D94C]/30 px-3 py-1 rounded-full"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Legal &amp; Data Compliance
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                <Clock className="w-3.5 h-3.5 text-[#B6D94C]" />
                Effective: December 2026
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 bg-white/10 border border-white/15 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-[#B6D94C]" />
                Pune, Maharashtra, India
              </span>
            </div>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Privacy Policy &amp;{" "}
              <span className="text-[#B6D94C]">Corporate Data Protection</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Transparency and confidentiality form the foundation of{" "}
              <strong className="text-white">{siteConfig.companyFullName}</strong>{" "}
              (also referred to as <em>Excellent Transport Corporation</em>). This policy
              explains how we collect, process, and protect business and consignment data
              across Pune, Maharashtra, and pan-India logistics operations.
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
              <Link
                href="/terms-and-conditions"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <FileText className="w-4 h-4 text-[#B6D94C]" />
                View Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Policy Content with Sticky TOC */}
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
                  <FileText className="w-4 h-4 text-[#1937A5]" />
                  Table of Contents
                </h2>
                <nav aria-label="Privacy policy sections">
                  <ul className="space-y-1.5">
                    {policySections.map((sec) => (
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

              {/* Trust & Compliance Card */}
              <div className="bg-[#171C2C] text-white rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#B6D94C]/15 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-[#B6D94C]" />
                  </div>
                  <h3
                    className="text-base font-bold"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Zero Data Monetization
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  We never sell, rent, or share corporate client lists, freight rates,
                  or route manifests with third-party marketers. All GST, E-Way Bill,
                  and Lorry Receipt (L.R.) records remain strictly confidential.
                </p>
                <div className="pt-2 border-t border-white/10 space-y-2 text-xs text-white/80">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0" />
                    <span>Aligned with Indian IT Act &amp; DPDP Act principles</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B6D94C] shrink-0" />
                    <span>Role-based access to dispatch &amp; POD records</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Content */}
            <div className="lg:col-span-8 space-y-6">
              <article className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-slate-200/80 space-y-10">
                {/* 01 */}
                <section id="scope" className="scroll-mt-24">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      01
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Introduction &amp; Scope
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-3">
                    <strong>{siteConfig.companyFullName}</strong> (widely recognized as{" "}
                    <strong>Excellent Transport Corporation</strong>), headquartered at{" "}
                    {siteConfig.address}, is committed to protecting the privacy and
                    commercial confidentiality of our corporate clients, consignors,
                    consignees, fleet partners, and website visitors.
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    This Privacy Policy applies to all information collected through our
                    website, freight quotation forms, WhatsApp/phone dispatch desk, email
                    communications, and B2B transportation agreements across Pune,
                    Maharashtra, and India.
                  </p>
                </section>

                {/* 02 */}
                <section id="collection" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      02
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Information We Collect
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                    Depending on your interaction with our transport and logistics desk,
                    we may collect the following categories of business and operational
                    information:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#FAF9F6] rounded-xl p-4 border border-slate-200/70">
                      <h3 className="font-bold text-sm text-[#171C2C] mb-1.5">
                        Business &amp; Contact Details
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                        Authorized representative name, designation, company name,
                        business email address, phone/WhatsApp number, and factory or
                        warehouse billing address.
                      </p>
                    </div>
                    <div className="bg-[#FAF9F6] rounded-xl p-4 border border-slate-200/70">
                      <h3 className="font-bold text-sm text-[#171C2C] mb-1.5">
                        Consignment &amp; Route Data
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                        Origin and destination cities, cargo description, weight,
                        dimensions, vehicle type (FTL/PTL/Container), and preferred
                        pickup schedules.
                      </p>
                    </div>
                    <div className="bg-[#FAF9F6] rounded-xl p-4 border border-slate-200/70">
                      <h3 className="font-bold text-sm text-[#171C2C] mb-1.5">
                        Statutory &amp; Billing Records
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                        GSTIN, E-Way Bill numbers, Tax Invoices, Lorry Receipts (L.R. /
                        Bilty), and Delivery Challans required for lawful road transit
                        in India.
                      </p>
                    </div>
                    <div className="bg-[#FAF9F6] rounded-xl p-4 border border-slate-200/70">
                      <h3 className="font-bold text-sm text-[#171C2C] mb-1.5">
                        Technical &amp; Enquiry Logs
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                        Browser type, device viewport, referral source, and basic
                        server logs used to maintain website performance and security.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 03 */}
                <section id="usage" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      03
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      How We Use Your Information
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                    We process collected data strictly for legitimate logistics,
                    operational, and statutory purposes:
                  </p>
                  <ul className="space-y-3 text-sm sm:text-base text-[#4A5568]">
                    {[
                      "Preparing accurate freight quotations for Full Truck Load (FTL), Part Truck Load (PTL), industrial machinery, and container movements.",
                      "Allocating verified vehicles, scheduling dockside loading/unloading, and coordinating point-to-point transit.",
                      "Providing real-time GPS route updates, milestone notifications, and digital Proof of Delivery (e-POD) to your logistics team.",
                      "Generating GST-compliant freight invoices, Lorry Receipts (L.R.), and fulfilling Motor Vehicles Act / E-Way Bill mandates.",
                      "Improving our regional hubs, route efficiency, and customer support response times.",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#1937A5] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 04 */}
                <section id="sharing" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      04
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Data Sharing &amp; Operational Disclosure
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                    We do <strong>not</strong> sell, lease, or trade your commercial or
                    personal data to third-party advertisers. Information is disclosed
                    only on a strict need-to-know basis to:
                  </p>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#4A5568] pl-1">
                    <li className="flex items-start gap-2.5">
                      <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                      <span>
                        <strong>Operational Fleet &amp; Drivers:</strong> Pickup/drop
                        addresses and site contact numbers shared solely to execute
                        scheduled cargo movement.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                      <span>
                        <strong>Port, ICD &amp; Customs Authorities:</strong> Container
                        and manifest details when handling JNPT, Mundra, Chennai, or
                        cross-border port drayage.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                      <span>
                        <strong>Statutory &amp; Law Enforcement Bodies:</strong>{" "}
                        Disclosures required under Indian tax (GST), transport, or
                        judicial regulations.
                      </span>
                    </li>
                  </ul>
                </section>

                {/* 05 */}
                <section id="security" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      05
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Data Security &amp; Retention
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-3">
                    We implement administrative, technical, and physical safeguards—such
                    as HTTPS encryption, restricted dispatch-desk access, and secure
                    record archiving—to protect your data against unauthorized access or
                    disclosure.
                  </p>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    Consignment notes, GST billing records, and e-PODs are retained only
                    for as long as required to fulfill contractual obligations and
                    statutory accounting/tax retention periods under Indian law.
                  </p>
                </section>

                {/* 06 */}
                <section id="cookies" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      06
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Cookies &amp; Website Analytics
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    Our website may use essential functional cookies to ensure smooth
                    navigation, form state handling, and responsive performance. You may
                    configure your browser to block or clear cookies at any time,
                    though certain interactive features may be affected.
                  </p>
                </section>

                {/* 07 */}
                <section id="rights" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      07
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Your Rights &amp; Consent
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                    By submitting a freight enquiry or engaging our services, you
                    consent to the collection and use of information in accordance with
                    this policy. In line with applicable Indian data protection
                    principles, you may request access to, correction of, or deletion
                    of your contact records (subject to statutory billing retention
                    requirements) by contacting our office below.
                  </p>
                </section>

                {/* 08 */}
                <section id="contact" className="scroll-mt-24 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-extrabold text-[#1937A5] bg-[#EAF1FC] px-2.5 py-1 rounded-lg">
                      08
                    </span>
                    <h2
                      className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Grievance &amp; Contact Officer
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-5">
                    For any privacy-related queries, data correction requests, or
                    compliance questions, please reach out to our Pune Head Office:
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
                    Need clarity on our freight operations or legal terms?
                  </p>
                  <p className="text-xs sm:text-sm text-[#4A5568]">
                    Review our Terms &amp; Conditions or connect with our Pune dispatch team.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href="/terms-and-conditions"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EAF1FC] text-[#1937A5] font-bold text-sm hover:bg-[#d8e5fb] transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1937A5] text-white font-bold text-sm hover:brightness-110 transition-all"
                  >
                    Contact Us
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
