"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Truck, Users, MapPin, Award } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const statIconMap = {
  Truck,
  Users,
  MapPin,
  Award,
} as const;

function parseStatValue(val: string) {
  const numeric = parseInt(val.replace(/,/g, ""), 10);
  const suffix = val.replace(/[\d,]/g, "");
  return { numeric, suffix };
}

function AnimatedCounter({
  target,
  suffix,
  delay = 0,
  isInView,
  className,
}: {
  target: number;
  suffix: string;
  delay?: number;
  isInView: boolean;
  className: string;
}) {
  const [displayValue, setDisplayValue] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let frameId = 0;
    const duration = 1250;

    const timeoutId = window.setTimeout(() => {
      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(target * eased));
        if (progress < 1) {
          frameId = requestAnimationFrame(tick);
        }
      };
      frameId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      cancelAnimationFrame(frameId);
    };
  }, [isInView, target, delay]);

  return (
    <p className={className}>
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </p>
  );
}

export default function AboutStatsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.25 });

  return (
    <div
      ref={gridRef}
      className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4 lg:pt-2"
    >
      {siteConfig.stats.map((stat, idx) => {
        const StatIcon = statIconMap[stat.icon];
        const { numeric, suffix } = parseStatValue(stat.value);

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.95 }
            }
            transition={{
              duration: 0.5,
              delay: idx * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              y: -6,
              scale: 1.02,
              transition: { type: "spring", stiffness: 340, damping: 20 },
            }}
            whileTap={{ scale: 0.97 }}
            className="group relative overflow-hidden rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 bg-gradient-to-br from-[#1937A5] via-[#2247C8] to-[#3159E8] text-white border border-white/15 hover:border-[#B6D94C]/70 shadow-lg hover:shadow-[0_18px_36px_-10px_rgba(25,55,165,0.55)] transition-[border-color,box-shadow] duration-300 cursor-pointer"
          >
            {/* Shimmer light sweep on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            {/* Ambient corner glow expands on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/15 group-hover:bg-[#B6D94C]/30 group-hover:scale-150 blur-2xl transition-all duration-500"
            />
            {/* Bottom lime accent bar thickens & brightens on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1 group-hover:h-1.5 bg-[#B6D94C]/80 group-hover:bg-[#B6D94C] transition-all duration-300"
            />

            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={
                isInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.7, opacity: 0 }
              }
              transition={{
                duration: 0.4,
                delay: idx * 0.09 + 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-10 h-10"
            >
              <span className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 backdrop-blur-sm flex items-center justify-center text-[#B6D94C] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#B6D94C] group-hover:border-[#B6D94C] group-hover:text-[#171C2C]">
                <StatIcon className="w-5 h-5" />
              </span>
            </motion.div>

            <div className="relative z-10 pb-0.5 transition-transform duration-300 group-hover:translate-x-0.5">
              <AnimatedCounter
                target={numeric}
                suffix={suffix}
                delay={idx * 90}
                isInView={isInView}
                className="text-2xl sm:text-[28px] font-extrabold tracking-tight stat-number leading-none text-white"
              />
              <p className="text-xs font-medium mt-1.5 leading-snug text-white/85 group-hover:text-white transition-colors duration-300">
                {stat.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
