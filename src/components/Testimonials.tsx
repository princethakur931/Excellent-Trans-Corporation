"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonials = siteConfig.testimonials;

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-[#F8F5E6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 md:mb-12">
          <div>
            <p className="eyebrow">CLIENT TESTIMONIALS</p>
            <h2
              className="text-[26px] sm:text-[32px] lg:text-[40px] font-bold text-[#171C2C] leading-tight"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              What Our Clients Say
            </h2>
            <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-medium text-[#697586] bg-white border border-slate-200 px-3 py-1 rounded-full self-start sm:self-auto">
            Sample Placeholder Feedback
          </span>
        </div>

        <div className="relative max-w-3xl mx-auto flex items-center gap-2 sm:gap-5">
          {/* Left Prev Button (Light Grey/White Circle) */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous client testimonial"
            className="w-11 h-11 min-w-[44px] rounded-full bg-white border border-slate-200 shadow-sm hover:bg-slate-100 flex items-center justify-center text-[#171C2C] transition-colors shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Card */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.article
                key={testimonials[current].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm border border-slate-100"
              >
                <div className="flex items-start gap-3 sm:gap-4 mb-5">
                  <Quote
                    className="w-7 h-7 sm:w-9 sm:h-9 text-[#1937A5] shrink-0 fill-[#1937A5]/15"
                    aria-hidden="true"
                  />
                  <p className="text-[14px] sm:text-base lg:text-lg text-[#171C2C]/85 leading-relaxed">
                    &ldquo;{testimonials[current].testimonial}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3">
                    {/* Client Photo Placeholder Badge */}
                    <div
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#0D2858] to-[#1937A5] text-white flex items-center justify-center font-bold text-sm shrink-0 ring-2 ring-[#EAF1FC]"
                      aria-hidden="true"
                    >
                      {testimonials[current].initials}
                    </div>
                    <div>
                      <h3
                        className="text-sm sm:text-base font-bold text-[#171C2C]"
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {testimonials[current].name}
                      </h3>
                      <p className="text-xs text-[#697586]">
                        {testimonials[current].designation}
                      </p>
                    </div>
                  </div>

                  {/* Optional Company Logo Badge */}
                  <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-lg bg-[#EAF1FC] text-[#1937A5] text-[11px] font-bold tracking-wider">
                    {testimonials[current].companyTag}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === current ? "w-7 bg-[#1937A5]" : "w-2.5 bg-[#1937A5]/25"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Next Button (Lime Green Circle matching reference!) */}
          <button
            type="button"
            onClick={next}
            aria-label="Next client testimonial"
            className="w-11 h-11 min-w-[44px] rounded-full bg-[#B6D94C] shadow-md hover:brightness-95 flex items-center justify-center text-[#171C2C] transition-all shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
