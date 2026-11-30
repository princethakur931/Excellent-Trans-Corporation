"use client";

import { useEffect, useRef, useState } from "react";
import { Truck, Users, MapPin, Award } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const iconMap = { Truck, Users, MapPin, Award } as const;

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1200;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span
      ref={ref}
      className="stat-number text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight"
    >
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

function parseStatValue(val: string) {
  const numeric = parseInt(val.replace(/,/g, ""), 10);
  const suffix = val.replace(/[\d,]/g, "");
  return { numeric, suffix };
}

export default function Statistics() {
  return (
    <section
      id="about"
      className="w-full bg-gradient-to-r from-[#0D2858] via-[#171C2C] to-[#0D2858] border-y border-white/10 shadow-md py-7 sm:py-9 mt-10 sm:mt-14 lg:mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/20 sm:border-t-0">
          {siteConfig.stats.map((stat, idx) => {
            const Icon = iconMap[stat.icon];
            const { numeric, suffix } = parseStatValue(stat.value);

            // Clean 2x2 grid dividers on mobile (top, middle, and bottom lines all the way across)
            const borderClass =
              idx === 0
                ? "border-r border-b border-white/20 sm:border-b-0"
                : idx === 1
                ? "border-b border-white/20 sm:border-b-0 sm:border-r"
                : idx === 2
                ? "border-r border-b border-white/20 sm:border-b-0"
                : "border-b border-white/20 sm:border-b-0";

            return (
              <div
                key={stat.label}
                className={`flex flex-col items-center text-center px-2.5 py-4 sm:py-2 ${borderClass}`}
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[#B6D94C]" />
                </div>
                <CountUp target={numeric} suffix={suffix} />
                <p className="text-[11px] sm:text-xs md:text-sm text-white/75 mt-1 leading-tight">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
