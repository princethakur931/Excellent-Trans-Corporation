"use client";

import { motion, type Variants } from "framer-motion";
import {
  FileText,
  CalendarCheck2,
  Truck,
  PackageCheck,
  ArrowRight,
  ArrowDown,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Request a Quote",
    description: "Share your transport requirements, cargo type, pickup, and delivery destination.",
    highlight: "Quick & Paperless",
  },
  {
    icon: CalendarCheck2,
    number: "02",
    title: "Get the Best Plan",
    description: "Receive tailored vehicle allocation, optimized lane routing, and competitive pricing.",
    highlight: "Tailored Fleet & Route",
  },
  {
    icon: Truck,
    number: "03",
    title: "Pickup & Loading",
    description: "Our verified fleet arrives on schedule with professional cargo lashing and safety protocols.",
    highlight: "Safe On-Site Loading",
  },
  {
    icon: PackageCheck,
    number: "04",
    title: "Timely Delivery",
    description: "Track your shipment in real-time until safe doorstep delivery and digital POD handover.",
    highlight: "Live GPS & POD",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 12,
      mass: 0.8,
    },
  },
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full bg-[#071329] py-10 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p
              className="text-[11px] md:text-xs font-bold tracking-[0.18em] uppercase text-[#B6D94C] mb-1.5"
              style={{ color: "#B6D94C" }}
            >
              HOW IT WORKS
            </p>
            <h2
              className="text-[20px] min-[360px]:text-[22px] min-[400px]:text-[24px] sm:text-[32px] lg:text-[40px] font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              A Simple &amp; Reliable Process
            </h2>
            <div className="w-12 h-1.5 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
          </div>

          <p className="text-xs sm:text-sm text-blue-100/70 max-w-md leading-relaxed">
            From seamless booking to verified delivery, our streamlined 4-step workflow ensures your cargo moves with zero friction.
          </p>
        </div>

        {/* Process Cards Grid (Desktop & Tablet) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 relative"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-2xl lg:rounded-3xl p-6 lg:p-7 bg-gradient-to-br from-[#1937A5] via-[#152E8A] to-[#0D2056] text-white border border-blue-400/20 shadow-lg shadow-[#1937A5]/15 hover:shadow-2xl hover:shadow-[#1937A5]/30 transition-all flex flex-col justify-between"
            >
              {/* Radial Glow Accents */}
              <div
                className="absolute -top-12 -right-12 w-32 h-32 bg-[#3159E8]/35 rounded-full blur-2xl pointer-events-none group-hover:bg-[#B6D94C]/25 transition-all duration-500"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Card Header: Icon & Step Badge */}
              <div>
                <div className="relative z-10 flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#B6D94C] shadow-inner group-hover:bg-[#B6D94C] group-hover:text-[#0D2056] transition-all duration-300">
                    <step.icon className="w-7 h-7 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <span
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black tracking-wider bg-[#B6D94C] text-[#0D2858] shadow-sm group-hover:brightness-105 transition-all"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    STEP {step.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3
                  className="text-lg lg:text-xl font-bold text-white mb-2 leading-snug"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-blue-100/85 leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Card Footer: Highlight pill & arrow */}
              <div className="relative z-10 pt-3.5 border-t border-white/15 flex items-center justify-between text-xs font-semibold text-[#B6D94C]">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 opacity-80" />
                  {step.highlight}
                </span>
                <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </div>

              {/* Connecting indicator between cards on desktop */}
              {i < steps.length - 1 && (
                <div
                  className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-[#B6D94C] text-[#0D2858] items-center justify-center shadow-md ring-2 ring-white pointer-events-none"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Process Flow for Mobile (< sm) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex sm:hidden flex-col gap-3"
        >
          {steps.map((step, i) => (
            <div key={step.number} className="flex flex-col items-center">
              <motion.div
                variants={cardVariants}
                whileTap={{ scale: 0.98 }}
                className="w-full relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-[#1937A5] via-[#152E8A] to-[#0D2056] text-white border border-blue-400/20 shadow-md shadow-[#1937A5]/15"
              >
                {/* Radial Glow Accent */}
                <div
                  className="absolute -top-10 -right-10 w-28 h-28 bg-[#3159E8]/35 rounded-full blur-xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Top Row: Icon and Step Pill */}
                <div className="relative z-10 flex items-center justify-between mb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#B6D94C] shadow-inner">
                      <step.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span
                        className="inline-block text-[11px] font-black tracking-wider text-[#B6D94C] uppercase"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        Step {step.number}
                      </span>
                      <h3
                        className="text-base font-bold text-white leading-tight"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <span className="w-7 h-7 rounded-full bg-[#B6D94C]/20 border border-[#B6D94C]/40 text-[#B6D94C] flex items-center justify-center font-bold text-xs shrink-0">
                    {step.number}
                  </span>
                </div>

                {/* Description */}
                <p className="relative z-10 text-xs text-blue-100/85 leading-relaxed mb-3">
                  {step.description}
                </p>

                {/* Highlight Tag */}
                <div className="relative z-10 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] font-semibold text-[#B6D94C]">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 opacity-80" />
                    {step.highlight}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-80" />
                </div>
              </motion.div>

              {/* Downward Connector Arrow for mobile */}
              {i < steps.length - 1 && (
                <div className="py-1.5 flex items-center justify-center" aria-hidden="true">
                  <div className="w-7 h-7 rounded-full bg-[#B6D94C] flex items-center justify-center text-[#0D2858] shadow-md">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Bottom CTA Bar */}
        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p
              className="text-sm sm:text-base font-bold text-white"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Have a freight requirement ready to transport?
            </p>
            <p className="text-xs text-blue-100/60 mt-0.5">
              Get an instant quote tailored for your cargo volume and delivery lanes.
            </p>
          </div>
          <Link
            href="/quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-sm shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Request Instant Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
