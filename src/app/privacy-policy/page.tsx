import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.companyFullName}`,
  description:
    "How Excellent Trans Corporation handles and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Page Hero Banner matching About Us header */}
      <section className="relative bg-[#171C2C] text-white pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:24px_24px]" />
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
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              LEGAL &amp; COMPLIANCE
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Privacy Policy &amp;{" "}
              <span className="text-[#B6D94C]">Data Protection</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              How Excellent Trans Corporation handles and protects your information across our logistics and freight operations.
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

      {/* 2. Main Policy Content */}
      <section className="py-14 md:py-20 bg-[#FAF9F6] text-[#171C2C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-10 md:p-12 shadow-sm border border-slate-200/80 space-y-10">
            <div>
              <h2
                className="text-xl sm:text-2xl font-bold text-[#171C2C] mb-3"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                1. Information We Collect
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                When you submit an enquiry through our website or contact us via phone or email, we may collect details including your name, contact phone number, email address, company name, pickup and delivery locations, and goods description.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2
                className="text-xl sm:text-2xl font-bold text-[#171C2C] mb-3"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                2. How We Use Your Information
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                We use the collected information solely to:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#4A5568] pl-1">
                <li className="flex items-start gap-2.5">
                  <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                  <span>Respond to your transportation enquiries and provide accurate quotations.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                  <span>Coordinate vehicle allocation, pickup, transit, and delivery of shipments.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                  <span>Communicate consignment updates and administrative notices.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-lg leading-tight text-[#1937A5] font-bold">•</span>
                  <span>Comply with applicable legal, GST, and transport documentation regulations.</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2
                className="text-xl sm:text-2xl font-bold text-[#171C2C] mb-3"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                3. Data Security &amp; Sharing
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                We do not sell, rent, or trade your personal or business data to third-party marketing agencies. Information is shared only with operational personnel, vehicle drivers, and regulatory authorities as required to complete transportation services safely.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2
                className="text-xl sm:text-2xl font-bold text-[#171C2C] mb-3"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                4. Contact Information
              </h2>
              <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                For any questions regarding this Privacy Policy or your data, please contact us at:
              </p>
              <div className="bg-[#F8F5E6] rounded-xl p-5 border border-slate-200/80 space-y-2 text-sm sm:text-base">
                <p className="font-bold text-[#171C2C] text-base">Excellent Trans Corporation</p>
                <p className="text-[#4A5568] flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span>
                    Email:{" "}
                    <a
                      href="mailto:info@excellenttranscorp.com"
                      className="text-[#1937A5] font-semibold hover:underline"
                    >
                      info@excellenttranscorp.com
                    </a>
                  </span>
                </p>
                <p className="text-[#4A5568] flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span>
                    Phone:{" "}
                    <a
                      href="tel:+919870407755"
                      className="text-[#1937A5] font-semibold hover:underline"
                    >
                      +91 98704 07755
                    </a>
                  </span>
                </p>
                <p className="text-[#4A5568] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span>Pune, Maharashtra, India</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
