"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import NorthlineLogo from "./NorthlineLogo";
import MobileMenu from "./MobileMenu";
import TrackingModal from "./TrackingModal";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [trackingOpen, setTrackingOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#F8F5E6]/95 backdrop-blur-md shadow-[0_6px_24px_rgba(23,28,44,0.08)] border-slate-300/70"
            : "bg-[#F8F5E6] border-slate-300/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[76px] gap-1.5 sm:gap-2">
            {/* Left — Brand Logo */}
            <Link href="/" className="shrink-0" aria-label="Excellent Trans Corporation Home">
              <NorthlineLogo variant="light" size="sm" />
            </Link>

            {/* Center — Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Main navigation">
              {siteConfig.navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative px-2.5 xl:px-3 py-2 text-[14px] font-medium transition-colors rounded-lg ${
                      isActive
                        ? "text-[#1937A5] font-semibold"
                        : "text-[#171C2C]/80 hover:text-[#1937A5] hover:bg-[#EAF1FC]/50"
                    }`}
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-[#B6D94C]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right — Phone, Get Quote & Mobile Hamburger */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {/* Desktop phone number */}
              <a
                href={siteConfig.phoneLink}
                className="hidden lg:flex items-center gap-1.5 text-[13px] font-medium text-[#171C2C] hover:text-[#1937A5] transition-colors pr-1"
              >
                <span className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-[#1937A5]">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span className="hidden xl:inline whitespace-nowrap">{siteConfig.phone}</span>
              </a>

              {/* Mobile circular phone icon matching reference */}
              <a
                href={siteConfig.phoneLink}
                className="lg:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-300 bg-[#F8F5E6] text-[#1937A5] hover:bg-[#EAF1FC] transition-colors"
                aria-label={`Call ${siteConfig.phone}`}
              >
                <Phone className="w-4 h-4" />
              </a>

              {/* Lime Green Get Quote CTA */}
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-[#B6D94C] text-[#171C2C] font-bold text-[11.5px] min-[390px]:text-[12.5px] sm:text-[14px] h-9 sm:h-10 lg:h-11 px-2.5 min-[390px]:px-3 sm:px-4.5 rounded-full hover:brightness-95 active:scale-[0.98] transition-all shadow-sm whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <span className="lg:hidden">Get Quote</span>
                <span className="hidden lg:inline">Get a Quote</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="lg:hidden flex items-center justify-center w-9 h-10 min-h-[44px] rounded-lg hover:bg-[#F5F7F9] text-[#171C2C] transition-colors cursor-pointer"
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isOpen}
        activeHref={pathname}
        onClose={() => setIsOpen(false)}
        onOpenTracking={() => setTrackingOpen(true)}
      />

      <TrackingModal isOpen={trackingOpen} onClose={() => setTrackingOpen(false)} />
    </>
  );
}
