import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import NorthlineLogo from "./NorthlineLogo";

export default function Footer() {

  return (
    <footer
      id="contact"
      className="bg-[#171C2C] text-white pt-10 md:pt-20 pb-24 md:pb-10 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-7 md:gap-6 lg:gap-10 pb-8 md:pb-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link
              href="/"
              aria-label="Excellent Trans Corporation Home"
              className="inline-flex mb-3.5 md:mb-4"
            >
              <NorthlineLogo variant="dark" />
            </Link>
            <p className="text-[15px] md:text-sm text-white/75 md:text-white/70 leading-relaxed max-w-[340px] md:max-w-xs mb-5">
              {siteConfig.companyDescription}
            </p>
            <div className="flex items-center justify-center md:justify-start gap-3.5 md:gap-3">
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
                    className="w-8 h-8 md:w-9 md:h-9 rounded-lg md:rounded-xl overflow-hidden ring-1 ring-white/15 hover:ring-[#B6D94C]/60 hover:scale-105 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 shadow-sm block shrink-0"
                  >
                    <Image
                      src={icon}
                      alt={label}
                      width={36}
                      height={36}
                      className="w-full h-full object-cover"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-4 border-t border-white/10 pt-6 md:border-t-0 md:pt-0">
            <h3
              className="text-[18px] md:text-base font-bold text-white text-center md:text-left tracking-wide md:tracking-normal mb-2 md:mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Quick Links
            </h3>
            <span
              aria-hidden="true"
              className="block md:hidden w-10 h-0.5 rounded-full bg-[#B6D94C] mx-auto mb-5"
            />
            <ul className="grid grid-cols-2 gap-2.5 md:gap-x-4 md:gap-y-2.5 lg:gap-x-6">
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
                    className="flex md:inline-flex items-center justify-center md:justify-start w-full md:w-auto min-h-[44px] md:min-h-0 px-3 py-2.5 md:px-0 md:py-1 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 text-center md:text-left text-[15px] md:text-sm font-medium md:font-normal text-white/85 md:text-white/70 hover:text-[#B6D94C] hover:border-[#B6D94C]/40 hover:bg-white/[0.08] md:hover:bg-transparent md:hover:border-0 transition-all"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact Us */}
          <div className="lg:col-span-4 border-t border-white/10 pt-6 md:border-t-0 md:pt-0">
            <h3
              className="text-[18px] md:text-base font-bold text-white text-center md:text-left tracking-wide md:tracking-normal mb-2 md:mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Contact Us
            </h3>
            <span
              aria-hidden="true"
              className="block md:hidden w-10 h-0.5 rounded-full bg-[#B6D94C] mx-auto mb-5"
            />
            <ul className="space-y-2.5 md:space-y-3.5">
              <li>
                <a
                  href={siteConfig.phoneLink}
                  className="group flex items-center md:items-start gap-3 md:gap-2.5 p-3 md:p-0 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 hover:bg-white/[0.08] md:hover:bg-transparent hover:border-[#B6D94C]/40 md:hover:border-0 transition-all"
                >
                  <span className="w-9 h-9 md:w-auto md:h-auto rounded-lg md:rounded-none bg-[#B6D94C]/12 md:bg-transparent border border-[#B6D94C]/25 md:border-0 flex items-center justify-center shrink-0 md:mt-0.5">
                    <Phone className="w-4 h-4 text-[#B6D94C]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block md:hidden text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-0.5">
                      24x7 Dispatch Desk
                    </span>
                    <span className="block text-[15px] md:text-sm font-medium md:font-normal text-white/95 md:text-white/75 group-hover:text-[#B6D94C] transition-colors">
                      {siteConfig.phone}
                    </span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center md:items-start gap-3 md:gap-2.5 p-3 md:p-0 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 hover:bg-white/[0.08] md:hover:bg-transparent hover:border-[#B6D94C]/40 md:hover:border-0 transition-all"
                >
                  <span className="w-9 h-9 md:w-auto md:h-auto rounded-lg md:rounded-none bg-[#B6D94C]/12 md:bg-transparent border border-[#B6D94C]/25 md:border-0 flex items-center justify-center shrink-0 md:mt-0.5">
                    <Mail className="w-4 h-4 text-[#B6D94C]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block md:hidden text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-0.5">
                      Email Us
                    </span>
                    <span className="block text-[13.5px] sm:text-[14.5px] md:text-sm font-medium md:font-normal text-white/95 md:text-white/75 group-hover:text-[#B6D94C] transition-colors break-all">
                      {siteConfig.email}
                    </span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.headquartersMap.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center md:items-start gap-3 md:gap-2.5 p-3 md:p-0 rounded-xl md:rounded-none bg-white/[0.04] md:bg-transparent border border-white/10 md:border-0 hover:bg-white/[0.08] md:hover:bg-transparent hover:border-[#B6D94C]/40 md:hover:border-0 transition-all"
                >
                  <span className="w-9 h-9 md:w-auto md:h-auto rounded-lg md:rounded-none bg-[#B6D94C]/12 md:bg-transparent border border-[#B6D94C]/25 md:border-0 flex items-center justify-center shrink-0 md:mt-0.5">
                    <MapPin className="w-4 h-4 text-[#B6D94C]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block md:hidden text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-0.5">
                      Pune Head Office
                    </span>
                    <span className="block text-[15px] md:text-sm font-medium md:font-normal text-white/95 md:text-white/70 group-hover:text-[#B6D94C] transition-colors leading-snug">
                      {siteConfig.address}
                    </span>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-6 pb-1 sm:pb-0 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
          <p className="text-[13px] md:text-xs text-white/65 md:text-white/60 leading-relaxed">
            &copy; 2027{" "}
            <span className="font-semibold text-white/90 md:text-white/85">
              {siteConfig.companyFullName}
            </span>
            . All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-4 text-[13px] md:text-xs font-medium text-white/75 md:text-white/70">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#B6D94C] transition-colors py-1"
            >
              <span
                aria-hidden="true"
                className="w-1 h-1 rounded-full bg-[#B6D94C]/60 shrink-0"
              />
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#B6D94C] transition-colors py-1"
            >
              <span
                aria-hidden="true"
                className="w-1 h-1 rounded-full bg-[#B6D94C]/60 shrink-0"
              />
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
