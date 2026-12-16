"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-[#081936] md:bg-[#0D2858] overflow-hidden">
      {/* Background Photo */}
      <div className="relative min-h-[calc(100svh-8rem)] md:min-h-[580px] lg:min-h-[660px] flex flex-col md:justify-between">
        {/* Mobile Background: Framed at bottom so full EXCELLENT TRANS truck & plane stay uncropped and clear */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[74vw] min-h-[265px] max-h-[330px] pointer-events-none select-none"
        >
          <Image
            src="/images/hero-truck.webp"
            alt="Excellent Trans Corporation blue shipping container truck operating at a commercial seaport terminal"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[92%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#081936] via-[#081936]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#081936]/65 to-transparent" />
        </div>

        {/* Desktop Background */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/hero-truck.webp"
            alt="Excellent Trans Corporation blue shipping container truck operating at a commercial seaport terminal"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[78%_center] lg:object-center"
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
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12 pt-9 min-[390px]:pt-11 sm:pt-12 lg:pt-20 pb-6 md:pb-12">
          <div className="max-w-full sm:max-w-lg lg:max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-[#B6D94C] sm:text-white/90 mb-2 sm:mb-3"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              END-TO-END LOGISTICS SOLUTIONS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-[32px] min-[390px]:text-[36px] sm:text-[46px] lg:text-[62px] font-extrabold text-white leading-[1.06] tracking-tight mb-2.5 sm:mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Moving Industries
              <br />
              Across <span className="text-[#B6D94C]">Borders</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-[13px] min-[390px]:text-[14px] sm:text-base lg:text-lg text-white/85 leading-relaxed mb-4 sm:mb-6 max-w-md"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Reliable, scalable, and cost-efficient transportation for factories,
              industries, and global businesses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="grid grid-cols-[1.35fr_1fr] sm:flex sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3.5"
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
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-[12px] min-[390px]:text-[13px] sm:text-[15px] lg:text-base min-h-[42px] sm:min-h-[46px] px-3 sm:px-6 rounded-full hover:brightness-95 active:scale-[0.98] transition-all shadow-lg whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Get a Transport Truck
                <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white/15 backdrop-blur-sm text-white font-bold text-[12px] min-[390px]:text-[13px] sm:text-[15px] lg:text-base min-h-[42px] sm:min-h-[46px] px-3 sm:px-6 rounded-full hover:bg-white/25 transition-all border border-white/25 whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Our Services
              </a>
            </motion.div>

            {/* Mobile Compact Trust Strip directly below CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:hidden mt-4 rounded-2xl bg-[#0B2046]/80 backdrop-blur-md border border-white/15 py-2.5 px-1.5 shadow-lg"
            >
              <div className="grid grid-cols-3 divide-x divide-white/15">
                {[
                  { icon: "/images/icon-safe-cargo.png", label: "Safe & Secure Cargo" },
                  { icon: "/images/icon-ontime-clock.png", label: "On-Time Delivery" },
                  { icon: "/images/icon-pan-india.png", label: "Pan-India & Global" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center justify-center gap-1 px-1.5 text-center"
                  >
                    <Image
                      src={item.icon}
                      alt={item.label}
                      width={24}
                      height={24}
                      className="w-5 h-5 object-contain shrink-0 drop-shadow-sm"
                    />
                    <span className="text-[10px] font-medium text-white/90 leading-tight">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Desktop Bottom Trust Strip inside Hero (above overlapping Quote Form) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32 }}
          className="hidden md:block relative z-10 w-full bg-[#0D2858]/85 backdrop-blur-md border-t border-white/15 pb-16 lg:pb-20"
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
