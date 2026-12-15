"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-[#0D2858] overflow-hidden">
      {/* Background Photo */}
      <div className="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[660px] flex flex-col justify-between">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-truck.webp"
            alt="Excellent Trans Corporation blue shipping container truck operating at a commercial seaport terminal"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[88%_center] sm:object-[78%_center] lg:object-center"
          />
          {/* Deep dark-navy & cobalt readability overlays */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(13,40,88,0.96) 0%, rgba(13,40,88,0.88) 28%, rgba(13,40,88,0.22) 44%, rgba(13,40,88,0.02) 64%, transparent 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(23,28,44,0.45) 0%, rgba(23,28,44,0.08) 45%, rgba(13,40,88,0.88) 100%)",
            }}
          />
        </div>

        {/* Hero Text Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12 pt-8 sm:pt-12 lg:pt-20 pb-8 md:pb-12">
          <div className="max-w-[270px] sm:max-w-lg lg:max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-white/90 mb-3"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              END-TO-END LOGISTICS SOLUTIONS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-[38px] sm:text-[46px] lg:text-[62px] font-extrabold text-white leading-[1.06] tracking-tight mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Moving
              <br />
              Industries
              <br />
              Across <span className="text-[#B6D94C]">Borders</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-[14px] sm:text-base lg:text-lg text-white/85 leading-relaxed mb-6 max-w-md"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Reliable, scalable, and cost-efficient transportation for factories,
              industries, and global businesses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5"
            >
              <a
                href="#fleet"
                onClick={(e) => {
                  const fleetSection = document.getElementById("fleet");
                  if (fleetSection) {
                    e.preventDefault();
                    fleetSection.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-[15px] lg:text-base min-h-[46px] px-5 sm:px-6 rounded-full hover:brightness-95 active:scale-[0.98] transition-all shadow-lg whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Get a Transport Truck
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white font-bold text-[15px] lg:text-base min-h-[46px] px-5 sm:px-6 rounded-full hover:bg-white/25 transition-all border border-white/25 whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Our Services
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip inside Hero (above overlapping Quote Form) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="relative z-10 w-full bg-[#0D2858]/85 backdrop-blur-md border-t border-white/15 pb-12 sm:pb-16 lg:pb-20"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-12 py-3.5 sm:py-4">
            <div className="grid grid-cols-3 divide-x divide-white/15">
              {[
                { icon: "/images/icon-safe-cargo.png", label: "Safe & Secure Cargo" },
                { icon: "/images/icon-ontime-clock.png", label: "On-Time Delivery" },
                { icon: "/images/icon-pan-india.png", label: "Pan-India & International Reach" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 px-2 text-center sm:text-left"
                >
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={28}
                    height={28}
                    className="w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0 drop-shadow-sm"
                  />
                  <span className="text-[11px] sm:text-xs lg:text-sm font-medium text-white/90 leading-tight">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
