"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ArrowRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import NorthlineLogo from "./NorthlineLogo";

type InfoModalType = "privacy" | "terms" | "sitemap" | null;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subError, setSubError] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState("");
  const [openAccordion, setOpenAccordion] = useState<string | null>("quick");
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubError("Please enter a valid business email address.");
      return;
    }
    setSubError("");
    setSubscribedEmail(trimmed);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="bg-[#171C2C] text-white pt-14 md:pt-20 pb-24 md:pb-10 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-3 space-y-5">
            <Link href="/" aria-label="Excellent Trans Corporation Home">
              <NorthlineLogo variant="dark" />
            </Link>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              {siteConfig.companyDescription}
            </p>
            <div className="flex items-center gap-3">
              {(
                [
                  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: "/images/social-linkedin.png" },
                  { label: "Facebook", href: siteConfig.social.facebook, icon: "/images/social-facebook.png" },
                  { label: "Twitter", href: siteConfig.social.twitter, icon: "/images/social-twitter.png" },
                  { label: "Instagram", href: siteConfig.social.instagram, icon: "/images/social-instagram.png" },
                ] as const
              ).map(({ label, href, icon }) => {
                const isExternal = href.startsWith("http");
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl overflow-hidden hover:scale-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 shadow-sm block"
                  >
                    <Image
                      src={icon}
                      alt={label}
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 — Quick Links (Accordion on mobile, list on md+) */}
          <div className="lg:col-span-2 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleAccordion("quick")}
              className="md:hidden w-full flex items-center justify-between py-2 text-left"
              aria-expanded={openAccordion === "quick"}
            >
              <span
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Quick Links
              </span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform ${
                  openAccordion === "quick" ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3
              className="hidden md:block text-base font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Quick Links
            </h3>
            <ul
              className={`space-y-2.5 mt-2 md:mt-0 ${
                openAccordion === "quick" ? "block" : "hidden md:block"
              }`}
            >
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Our Fleet", href: "/fleet" },
                { label: "Industries", href: "/industries" },
                { label: "Network", href: "/network" },
                { label: "Get a Quote", href: "/quote" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center py-1 text-sm text-white/70 hover:text-[#B6D94C] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Our Services */}
          <div className="lg:col-span-2 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleAccordion("services")}
              className="md:hidden w-full flex items-center justify-between py-2 text-left"
              aria-expanded={openAccordion === "services"}
            >
              <span
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Our Services
              </span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform ${
                  openAccordion === "services" ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3
              className="hidden md:block text-base font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Our Services
            </h3>
            <ul
              className={`space-y-2.5 mt-2 md:mt-0 ${
                openAccordion === "services" ? "block" : "hidden md:block"
              }`}
            >
              {[
                { name: "Full Truck Load (FTL)", href: "/services#ftl" },
                { name: "Part Truck Load (PTL)", href: "/services#ptl" },
                { name: "Industrial Cargo", href: "/services#industrial" },
                { name: "Loading & Unloading", href: "/services#loading" },
                { name: "Domestic Transportation", href: "/services#domestic" },
                { name: "International Freight", href: "/services#international" },
              ].map((serviceItem) => (
                <li key={serviceItem.name}>
                  <Link
                    href={serviceItem.href}
                    className="inline-flex items-center py-1 text-sm text-white/70 hover:text-[#B6D94C] transition-colors"
                  >
                    {serviceItem.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Us */}
          <div className="lg:col-span-2 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
            <button
              type="button"
              onClick={() => toggleAccordion("contact")}
              className="md:hidden w-full flex items-center justify-between py-2 text-left"
              aria-expanded={openAccordion === "contact"}
            >
              <span
                className="text-base font-bold text-white"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Contact Us
              </span>
              <ChevronDown
                className={`w-5 h-5 text-white/60 transition-transform ${
                  openAccordion === "contact" ? "rotate-180" : ""
                }`}
              />
            </button>
            <h3
              className="hidden md:block text-base font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Contact Us
            </h3>
            <ul
              className={`space-y-3.5 mt-2 md:mt-0 ${
                openAccordion === "contact" ? "block" : "hidden md:block"
              }`}
            >
              <li>
                <a
                  href={siteConfig.phoneLink}
                  className="flex items-start gap-2.5 text-sm text-white/75 hover:text-[#B6D94C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B6D94C] shrink-0 mt-0.5" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-2.5 text-sm text-white/75 hover:text-[#B6D94C] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#B6D94C] shrink-0 mt-0.5" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/70">
                <MapPin className="w-4 h-4 text-[#B6D94C] shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>

          {/* Column 5 — Newsletter */}
          <div className="lg:col-span-3 border-t border-white/10 pt-6 lg:border-t-0 lg:pt-0">
            <h3
              className="text-base font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Stay Connected
            </h3>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Get logistics updates, industry news, and company announcements.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subError) setSubError("");
                }}
                placeholder="Enter your work email"
                aria-invalid={Boolean(subError)}
                className="w-full h-12 rounded-xl bg-white/10 border border-white/15 px-4 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#B6D94C] transition-colors"
              />
              {subError && (
                <p className="text-xs text-red-300" role="alert">
                  {subError}
                </p>
              )}
              {subscribedEmail && (
                <div className="flex items-start gap-2 rounded-xl bg-[#B6D94C]/15 border border-[#B6D94C]/30 p-3 text-xs text-[#B6D94C]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Email validated for <strong>{subscribedEmail}</strong>. Connect an email
                    marketing service in production to complete live subscriptions.
                  </span>
                </div>
              )}
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#B6D94C] text-[#171C2C] font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; 2026 {siteConfig.companyFullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors py-1 cursor-pointer"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors py-1 cursor-pointer"
            >
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={() => setInfoModal("sitemap")}
              className="hover:text-white transition-colors py-1 cursor-pointer"
            >
              Sitemap
            </button>
          </div>
        </div>
      </div>

      {/* Legal & Sitemap Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white text-[#171C2C] rounded-2xl max-w-lg w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h4
                className="text-lg font-bold"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {infoModal === "privacy" && "Privacy Policy"}
                {infoModal === "terms" && "Terms & Conditions"}
                {infoModal === "sitemap" && "Website Sitemap"}
              </h4>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close dialog"
                className="w-9 h-9 rounded-lg bg-[#F5F7F9] flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {infoModal === "privacy" && (
              <p className="text-sm text-[#697586] leading-relaxed">
                This prototype website for {siteConfig.companyFullName} demonstrates quote enquiry
                and newsletter interfaces on the client side. Replace this placeholder text with your
                published corporate privacy and data-handling policy prior to production launch.
              </p>
            )}

            {infoModal === "terms" && (
              <p className="text-sm text-[#697586] leading-relaxed">
                All transport bookings, freight schedules, payload capacities, and transit timelines
                are subject to formal commercial agreements and verified dispatch confirmations.
                Replace this placeholder notice with your legal terms and conditions before deployment.
              </p>
            )}

            {infoModal === "sitemap" && (
              <div className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#697586] mb-2.5">
                    Main Pages
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-sm">
                    {[
                      ...siteConfig.navLinks,
                      { label: "Get a Quote", href: siteConfig.quoteLink },
                    ].map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setInfoModal(null)}
                          className="block px-3 py-2 rounded-lg bg-[#F5F7F9] hover:bg-[#EAF1FC] text-[#1937A5] font-medium transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#697586] mb-2.5">
                    Transport &amp; Logistics Services
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-sm">
                    {siteConfig.services.map((svc) => (
                      <li key={svc.id}>
                        <Link
                          href={`/services/${svc.id}`}
                          onClick={() => setInfoModal(null)}
                          className="block px-3 py-2 rounded-lg bg-[#F5F7F9] hover:bg-[#EAF1FC] text-[#1937A5] font-medium transition-colors"
                        >
                          {svc.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#697586] mb-2.5">
                    Legal &amp; XML Sitemap
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-sm">
                    <li>
                      <Link
                        href="/privacy-policy"
                        onClick={() => setInfoModal(null)}
                        className="block px-3 py-2 rounded-lg bg-[#F5F7F9] hover:bg-[#EAF1FC] text-[#1937A5] font-medium transition-colors"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/terms-and-conditions"
                        onClick={() => setInfoModal(null)}
                        className="block px-3 py-2 rounded-lg bg-[#F5F7F9] hover:bg-[#EAF1FC] text-[#1937A5] font-medium transition-colors"
                      >
                        Terms &amp; Conditions
                      </Link>
                    </li>
                    <li className="col-span-2">
                      <a
                        href="/sitemap.xml"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setInfoModal(null)}
                        className="block px-3 py-2 rounded-lg bg-[#EAF1FC] hover:bg-[#d8e5fb] text-[#1937A5] font-semibold transition-colors text-center"
                      >
                        View XML Sitemap (/sitemap.xml)
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
