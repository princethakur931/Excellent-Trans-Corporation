"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { motion, AnimatePresence } from "framer-motion";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -40 : 40,
    opacity: 0,
  }),
};

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const testimonials = siteConfig.testimonials;

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  // Auto-play: Automatically advance to next slide every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      next();
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section className="section-padding bg-[#F8F5E6]">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-8 md:mb-12 space-y-3"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] text-[#1937A5] uppercase">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#1937A5]"
            />
            CLIENT TESTIMONIALS
          </span>
          <h2
            className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-[#171C2C] leading-[1.18] tracking-tight text-balance"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            What Our <span className="text-[#1937A5]">Clients Say</span>
          </h2>
          <div className="pl-3.5 border-l-2 border-[#B6D94C]">
            <p className="text-[13.5px] sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
              Trusted by operations and supply chain leaders across India&apos;s manufacturing and industrial corridors.
            </p>
          </div>
        </motion.div>

        <div
          className="relative max-w-3xl mx-auto flex items-center gap-2 sm:gap-5"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Left Prev Button */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous client testimonial"
            className="w-11 h-11 min-w-[44px] rounded-full bg-[#B6D94C] shadow-md hover:brightness-95 active:scale-95 flex items-center justify-center text-[#171C2C] transition-all shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Testimonial Card Container */}
          <div className="flex-1 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.article
                key={testimonials[current].id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeOut" }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_e, { offset, velocity }) => {
                  const swipeThreshold = 40;
                  if (offset.x < -swipeThreshold || velocity.x < -300) {
                    next();
                  } else if (offset.x > swipeThreshold || velocity.x > 300) {
                    prev();
                  }
                }}
                className="bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm border border-slate-100 cursor-grab active:cursor-grabbing select-none"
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
                  onClick={() => goTo(i)}
                  aria-label={`View testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    i === current ? "w-7 bg-[#1937A5]" : "w-2.5 bg-[#1937A5]/25 hover:bg-[#1937A5]/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Next Button */}
          <button
            type="button"
            onClick={next}
            aria-label="Next client testimonial"
            className="w-11 h-11 min-w-[44px] rounded-full bg-[#B6D94C] shadow-md hover:brightness-95 active:scale-95 flex items-center justify-center text-[#171C2C] transition-all shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
