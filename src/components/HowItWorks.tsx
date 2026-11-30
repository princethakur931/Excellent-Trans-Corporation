"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { FileText, CalendarCheck2, Truck, PackageCheck, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Request a Quote",
    description: "Share your transport requirements.",
  },
  {
    icon: CalendarCheck2,
    number: "02",
    title: "Get the Best Plan",
    description: "Choose the right vehicle and route.",
  },
  {
    icon: Truck,
    number: "03",
    title: "Pickup & Loading",
    description: "We coordinate your cargo pickup and loading.",
  },
  {
    icon: PackageCheck,
    number: "04",
    title: "Timely Delivery",
    description: "Your goods reach their destination.",
  },
];

export default function HowItWorks() {
  return (
    <section className="px-3.5 sm:px-6 lg:px-8 py-6 md:py-12 bg-[#F8F5E6]">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl p-5 sm:p-8 lg:p-12 border border-slate-200/80 shadow-sm">
        <div className="mb-7 md:mb-12">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2
            className="text-[18px] min-[360px]:text-[20px] min-[400px]:text-[22px] sm:text-[32px] lg:text-[40px] font-bold text-[#171C2C] leading-tight whitespace-nowrap"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            A Simple &amp; Reliable Process
          </h2>
          <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
        </div>

        {/* Desktop — Connected Horizontal Process Timeline */}
        <div className="hidden md:grid grid-cols-4 gap-5 lg:gap-8 relative">
          {/* Connecting Line */}
          <div
            className="absolute top-9 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#1937A5] via-[#3159E8] to-[#B6D94C]"
            aria-hidden="true"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative bg-white rounded-2xl p-6 shadow-xs border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#EAF1FC] flex items-center justify-center mb-4 relative z-10 ring-4 ring-white">
                <step.icon className="w-7 h-7 text-[#1937A5]" />
              </div>
              <span
                className="inline-block text-xs font-extrabold tracking-wider text-[#1937A5] bg-[#B6D94C]/35 px-2.5 py-0.5 rounded-full mb-2"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {step.number}
              </span>
              <h3
                className="text-lg font-semibold text-[#171C2C] mb-1.5"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {step.title}
              </h3>
              <p className="text-sm text-[#697586] leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile — Compact Horizontally Scrollable Step Cards with Arrows */}
        <div className="flex md:hidden items-center gap-2 overflow-x-auto scroll-snap-x hide-scrollbar pb-2 -mx-1 px-1">
          {steps.map((step, i) => (
            <Fragment key={step.number}>
              <motion.div
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="min-w-[160px] w-[44vw] max-w-[188px] shrink-0 bg-white rounded-2xl p-4 border border-slate-200/70 shadow-xs text-center flex flex-col items-center"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EAF1FC] flex items-center justify-center mb-2.5">
                  <step.icon className="w-5 h-5 text-[#1937A5]" />
                </div>
                <span
                  className="text-[11px] font-bold text-[#1937A5]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {step.number}. {step.title}
                </span>
                <p className="text-[11px] text-[#697586] mt-1 leading-snug">
                  {step.description}
                </p>
              </motion.div>

              {i < steps.length - 1 && (
                <ArrowRight
                  className="w-4 h-4 text-[#1937A5]/60 shrink-0"
                  aria-hidden="true"
                />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
