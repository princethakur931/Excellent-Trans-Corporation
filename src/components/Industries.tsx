"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, IndustryItem } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import { ArrowRight, Factory, CarFront, FlaskConical, ShoppingBag, HardHat, Cog } from "lucide-react";

const industryIcons = {
  Factory,
  CarFront,
  FlaskConical,
  ShoppingBag,
  HardHat,
  Cog,
} as const;

export default function Industries() {
  const [currentPair, setCurrentPair] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Group industries into pairs of 2 for mobile screen
  const industryPairs: IndustryItem[][] = [];
  for (let i = 0; i < siteConfig.industries.length; i += 2) {
    industryPairs.push(siteConfig.industries.slice(i, i + 2));
  }
  const totalPairs = industryPairs.length;

  const goToNext = () => {
    setCurrentPair((prev) => (prev + 1 < totalPairs ? prev + 1 : 0));
  };

  const goToPrev = () => {
    setCurrentPair((prev) => (prev > 0 ? prev - 1 : totalPairs - 1));
  };

  // Auto-swipe every 3.5 seconds on mobile carousel
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentPair((prev) => (prev + 1 < totalPairs ? prev + 1 : 0));
    }, 3500);

    return () => clearInterval(timer);
  }, [isPaused, totalPairs]);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const mouseStartX = useRef<number | null>(null);
  const isMouseDown = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      setIsPaused(false);
      return;
    }
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = (touchStartY.current || 0) - (touchEndY.current || 0);

    if (Math.abs(diffX) > 30 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;

    // Resume auto-swipe after 2.5 seconds of inactivity
    setTimeout(() => {
      setIsPaused(false);
    }, 2500);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsPaused(true);
    mouseStartX.current = e.clientX;
    isMouseDown.current = true;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isMouseDown.current || mouseStartX.current === null) {
      setIsPaused(false);
      return;
    }
    const diffX = mouseStartX.current - e.clientX;
    if (Math.abs(diffX) > 30) {
      if (diffX > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
    isMouseDown.current = false;
    mouseStartX.current = null;
    setTimeout(() => {
      setIsPaused(false);
    }, 2500);
  };

  const handleIndustryClick = (industry: IndustryItem) => {
    window.dispatchEvent(
      new CustomEvent("etc:select-cargo", {
        detail: {
          cargoType:
            industry.id === "automotive"
              ? "Automotive Components"
              : industry.id === "pharmaceuticals"
              ? "Pharmaceutical & Cold Chain"
              : industry.id === "fmcg"
              ? "FMCG Consumer Goods"
              : industry.id === "construction"
              ? "Construction Materials"
              : "Industrial Machinery",
          vehicleNote: `${industry.name} Logistics`,
        },
      })
    );
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      id="industries"
      className="px-4 pt-4 pb-12 md:px-8 lg:px-12 xl:px-16 md:py-16 lg:py-20 bg-[#F8F5E6]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 md:mb-11"
        >
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] text-[#1937A5] uppercase">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#1937A5]"
              />
              INDUSTRIES WE SERVE
            </span>
            <h2
              className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-[#171C2C] leading-[1.18] tracking-tight text-balance"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Trusted by{" "}
              <span className="text-[#1937A5]">Leading Industries</span>
            </h2>
            <div className="pl-3.5 border-l-2 border-[#B6D94C]">
              <p className="text-[13.5px] sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                Specialized freight handling tailored to strict manufacturing, pharma, auto, and project schedules.
              </p>
            </div>
          </div>

          <Link
            href="/industries"
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EAF1FC] border border-slate-200/90 hover:border-[#1937A5]/35 text-xs sm:text-sm font-bold text-[#171C2C] hover:text-[#1937A5] shadow-sm transition-all shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <span>Explore Industries</span>
            <ArrowRight className="w-4 h-4 text-[#1937A5] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Mobile: Exactly 2 complete cards at a time with smooth left/right swipe & auto-swipe */}
        <div
          className="md:hidden w-full overflow-hidden select-none touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex w-full transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(calc(-${currentPair * 100}% - ${currentPair * 16}px))`,
              gap: "16px",
            }}
          >
            {industryPairs.map((pair, pIdx) => (
              <div key={pIdx} className="grid grid-cols-2 gap-3 min-w-full w-full shrink-0">
                {pair.map((industry, i) => (
                  <IndustryCard
                    key={industry.id}
                    industry={industry}
                    index={pIdx * 2 + i}
                    mobile
                    onSelect={() => handleIndustryClick(industry)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop & Tablet: 6-Card Grid */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-6 gap-4">
          {siteConfig.industries.map((industry, i) => (
            <IndustryCard
              key={industry.id}
              industry={industry}
              index={i}
              onSelect={() => handleIndustryClick(industry)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({
  industry,
  index,
  mobile,
  onSelect,
}: {
  industry: IndustryItem;
  index: number;
  mobile?: boolean;
  onSelect: () => void;
}) {
  const Icon = industryIcons[industry.icon];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className={`group relative rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all cursor-pointer ${
        mobile ? "w-full aspect-[4/5] min-h-[160px]" : "aspect-[4/5]"
      }`}
      aria-label={`Request logistics quote for ${industry.name}`}
    >
      <Image
        src={industry.image}
        alt={`${industry.name} industrial freight operations`}
        fill
        sizes={mobile ? "50vw" : "(max-width: 1024px) 33vw, 17vw"}
        className="object-cover group-hover:scale-110 transition-transform duration-500 pointer-events-none select-none"
        draggable={false}
      />
      {/* Dark Navy Readability Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(23,28,44,0.18) 0%, rgba(23,28,44,0.52) 52%, rgba(13,40,88,0.92) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 flex flex-col gap-1.5 pointer-events-none">
        <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white group-hover:bg-[#B6D94C] group-hover:text-[#171C2C] group-hover:border-[#B6D94C] transition-colors">
          <Icon className="w-4 h-4" />
        </div>
        <h3
          className="text-[13px] sm:text-[15px] font-semibold text-white leading-snug"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          {industry.name}
        </h3>
      </div>
    </motion.button>
  );
}
