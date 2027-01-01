"use client";

import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface StepItem {
  image: string;
  number: string;
  title: string;
  description: string;
  highlight: string;
}

const steps: StepItem[] = [
  {
    image: "/images/icon-step-quote.png",
    number: "01",
    title: "Request a Quote",
    description: "Submit your cargo weight, dimensions, pickup origin, and destination lane in under a minute.",
    highlight: "Fast Turnaround",
  },
  {
    image: "/images/icon-step-plan-v2.png",
    number: "02",
    title: "Get the Best Plan",
    description: "Get matched with the right vehicle class, optimized transit route, and transparent freight pricing.",
    highlight: "Tailored Fleet & Pricing",
  },
  {
    image: "/images/Glossy Green Eco Delivery Truck.png",
    number: "03",
    title: "Pickup & Loading",
    description: "Verified drivers arrive on schedule with proper lashing, tarpaulin cover, and loading checks.",
    highlight: "Scheduled & Secured",
  },
  {
    image: "/images/icon-step-delivery-v2.png",
    number: "04",
    title: "Timely Delivery",
    description: "Monitor live transit updates until safe unloading and instant digital POD confirmation.",
    highlight: "Live Tracking & POD",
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
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B6D94C]/12 border border-[#B6D94C]/30 text-[11px] font-bold tracking-[0.14em] text-[#B6D94C] uppercase">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#B6D94C]"
              />
              HOW IT WORKS
            </span>
            <h2
              className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-white leading-[1.18] tracking-tight text-balance"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              A Simple &amp;{" "}
              <span className="text-[#B6D94C]">Reliable Process</span>
            </h2>
          </div>

          <div className="pl-3.5 border-l-2 border-[#B6D94C] md:max-w-sm">
            <p className="text-[13.5px] sm:text-sm text-blue-100/80 leading-relaxed">
              Four structured stages from inquiry to proof of delivery—built for predictable transit times and complete cargo visibility.
            </p>
          </div>
        </motion.div>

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
                  <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-inner group-hover:bg-white/25 group-hover:border-[#B6D94C]/60 transition-all duration-300 p-2">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={48}
                      height={48}
                      className="w-12 h-12 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110"
                    />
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

              {/* Card Footer: Key assurance */}
              <div className="relative z-10 pt-3.5 border-t border-white/15 flex items-center gap-2 text-xs font-semibold text-[#B6D94C]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{step.highlight}</span>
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

                {/* Top Row: Icon, Title and Step Badge */}
                <div className="relative z-10 flex items-center justify-between gap-3 mb-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-inner shrink-0 p-1.5">
                      <Image
                        src={step.image}
                        alt={step.title}
                        width={44}
                        height={44}
                        className="w-11 h-11 object-contain drop-shadow-md"
                      />
                    </div>
                    <h3
                      className="text-base font-bold text-white leading-snug"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {step.title}
                    </h3>
                  </div>

                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider bg-[#B6D94C] text-[#0D2858] shadow-sm shrink-0"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    STEP {step.number}
                  </span>
                </div>

                {/* Description */}
                <p className="relative z-10 text-xs text-blue-100/85 leading-relaxed mb-3.5">
                  {step.description}
                </p>

                {/* Key assurance */}
                <div className="relative z-10 pt-2.5 border-t border-white/15 flex items-center gap-1.5 text-[11px] font-semibold text-[#B6D94C]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{step.highlight}</span>
                </div>
              </motion.div>

              {/* Subtle Downward Connector for mobile */}
              {i < steps.length - 1 && (
                <div className="py-1 flex items-center justify-center" aria-hidden="true">
                  <div className="w-5 h-5 rounded-full bg-[#B6D94C]/15 border border-[#B6D94C]/40 flex items-center justify-center text-[#B6D94C]">
                    <ArrowDown className="w-3 h-3" />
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
              Ready to schedule your next shipment?
            </p>
            <p className="text-xs text-blue-100/65 mt-0.5">
              Share your route and load details for a custom freight quote.
            </p>
          </div>
          <Link
            href="/quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-sm shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Get a Freight Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
