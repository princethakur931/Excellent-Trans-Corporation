"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  Phone,
  ArrowRight,
  ChevronDown,
  PackageSearch,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import NorthlineLogo from "./NorthlineLogo";

interface MobileMenuProps {
  isOpen: boolean;
  activeHref: string;
  onClose: () => void;
  onOpenTracking: () => void;
}

interface SubItem {
  label: string;
  href: string;
  tag?: string;
}

interface MenuItem {
  label: string;
  href: string;
  icon?: any;
  subItems?: SubItem[];
}

const menuItems: MenuItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
    subItems: [
      { label: "Full Truck Load (FTL)", href: "/services/ftl", tag: "7T - 25T" },
      { label: "Part Truck Load (PTL)", href: "/services/ptl", tag: "Consolidated" },
      { label: "Industrial Cargo", href: "/services/industrial", tag: "Heavy Lift" },
      { label: "Loading & Unloading", href: "/services/loading", tag: "Dock Handling" },
      { label: "Domestic Transportation", href: "/services/domestic", tag: "150+ Cities" },
      { label: "International Freight", href: "/services/international", tag: "Port Drayage" },
    ],
  },
  {
    label: "Fleet",
    href: "/fleet",
    subItems: [
      { label: "Commercial Pickup Truck", href: "/fleet#pickup-truck", tag: "Up to 2T" },
      { label: "Mini Commercial Truck", href: "/fleet#mini-truck", tag: "Up to 3.5T" },
      { label: "14 Ft Commercial Truck", href: "/fleet#14-ft-truck", tag: "Up to 7T" },
      { label: "17 Ft Heavy Linehaul", href: "/fleet#17-ft-truck", tag: "Up to 9T" },
      { label: "Container Truck 32 Ft", href: "/fleet#container-truck", tag: "15 - 25T" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    subItems: [
      { label: "Manufacturing Plants", href: "/industries#manufacturing" },
      { label: "Automotive & JIT Lines", href: "/industries#automotive" },
      { label: "Pharmaceuticals & Healthcare", href: "/industries#pharmaceuticals" },
      { label: "FMCG Distribution", href: "/industries#fmcg" },
      { label: "Construction & Infra", href: "/industries#construction" },
      { label: "Engineering & Machinery", href: "/industries#engineering" },
    ],
  },
  {
    label: "Network",
    href: "/network",
  },
  {
    label: "Tracking",
    href: "/tracking",
    icon: PackageSearch,
  },
  {
    label: "Contact",
    href: "/contact",
  },
];

export default function MobileMenu({
  isOpen,
  activeHref,
  onClose,
  onOpenTracking,
}: MobileMenuProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleSection = (label: string) => {
    setExpandedSection((prev) => (prev === label ? null : label));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ type: "spring", damping: 28, stiffness: 240 }}
          className="fixed inset-0 z-[60] bg-[#F8F5E6] flex flex-col justify-between overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div>
            {/* Top Bar */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-amber-900/10 sticky top-0 bg-[#F8F5E6]/95 backdrop-blur-md z-10">
              <Link href="/" onClick={onClose} aria-label="Excellent Trans Corporation Home">
                <NorthlineLogo variant="light" size="sm" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="w-11 h-11 rounded-xl bg-[#B6D94C] hover:brightness-95 flex items-center justify-center transition-all cursor-pointer shadow-xs"
              >
                <X className="w-5 h-5 text-[#171C2C]" />
              </button>
            </div>

            {/* Menu Items */}
            <nav className="px-4 py-4 space-y-1.5" aria-label="Mobile Navigation Links">
              {menuItems.map((item, i) => {
                const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
                const isExpanded = expandedSection === item.label;
                const isActive =
                  item.href === "/"
                    ? activeHref === "/"
                    : activeHref.startsWith(item.href);

                const Icon = item.icon;

                // 1. Items WITH Sub-Items (Parent links directly to page, arrow toggles dropdown)
                if (hasSubItems) {
                  return (
                    <div key={item.label} className="rounded-xl overflow-hidden">
                      <div
                        className={`flex items-center justify-between min-h-[48px] rounded-xl transition-all ${
                          isActive
                            ? "bg-[#1937A5] text-white"
                            : isExpanded
                            ? "bg-amber-900/[0.04] text-[#171C2C]"
                            : "text-[#171C2C] hover:bg-amber-900/[0.04]"
                        }`}
                      >
                        {/* Parent Title: Direct Navigation on click */}
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex-1 py-3 pl-4 pr-2 text-base font-semibold flex items-center gap-2 cursor-pointer"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          <span>{item.label}</span>
                        </Link>

                        {/* Dropdown Toggle Arrow & Count Badge */}
                        <button
                          type="button"
                          onClick={() => toggleSection(item.label)}
                          aria-label={`Toggle ${item.label} dropdown sub-items`}
                          aria-expanded={isExpanded}
                          className={`py-3 px-3.5 flex items-center gap-2 cursor-pointer transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-slate-500 hover:text-[#1937A5]"
                          }`}
                        >
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold transition-colors ${
                              isActive
                                ? "bg-white text-[#1937A5]"
                                : "bg-amber-900/10 text-slate-700"
                            }`}
                          >
                            {item.subItems!.length}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            } ${
                              isActive
                                ? "text-white"
                                : isExpanded
                                ? "text-[#1937A5]"
                                : "text-slate-400"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Sub-Items Accordion Drawer */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden bg-[#F8F5E6] rounded-xl mt-1 p-1.5 space-y-0.5 border border-amber-900/10"
                          >
                            {item.subItems!.map((sub) => (
                              <Link
                                key={sub.label}
                                href={sub.href}
                                onClick={onClose}
                                className="flex items-center px-3.5 py-2.5 text-sm text-slate-700 hover:text-[#1937A5] hover:bg-amber-900/[0.05] rounded-lg font-medium transition-colors"
                              >
                                <span>{sub.label}</span>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                // 2. Items WITHOUT Sub-Items
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`flex items-center min-h-[48px] px-4 py-3 text-base font-semibold rounded-xl transition-colors ${
                        isActive
                          ? "bg-[#1937A5] text-white"
                          : "text-[#171C2C] hover:bg-amber-900/[0.04]"
                      }`}
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      <span className="flex items-center gap-2.5">
                        {Icon && <Icon className="w-4 h-4 text-[#1937A5]" />}
                        <span>{item.label}</span>
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          {/* Drawer Bottom CTAs */}
          <div className="p-4 border-t border-amber-900/10 bg-[#F8F5E6] space-y-3 sticky bottom-0">
            <Link
              href="/quote"
              onClick={onClose}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-[15px] rounded-xl shadow-sm hover:brightness-95 transition-all"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Get a Transport Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={siteConfig.phoneLink}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-[#1937A5] text-white font-bold text-[15px] rounded-xl hover:bg-[#0D2858] transition-colors"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <Phone className="w-4 h-4" />
              {siteConfig.phone}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
