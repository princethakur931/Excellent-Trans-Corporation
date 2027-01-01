"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Truck,
  Boxes,
  Factory,
  PackageCheck,
  Route,
  Globe2,
  ChevronRight,
} from "lucide-react";
import { siteConfig, ServiceItem } from "@/lib/siteConfig";
import { motion } from "framer-motion";

const serviceIcons = {
  Truck,
  Boxes,
  Factory,
  PackageCheck,
  Route,
  Globe2,
} as const;

export default function Services() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 < siteConfig.services.length ? prev + 1 : 0));
    }, 2800);
    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const mouseStartX = useRef<number | null>(null);
  const isMouseDown = useRef(false);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1 < siteConfig.services.length ? prev + 1 : 0));
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : siteConfig.services.length - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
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
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = (touchStartY.current || 0) - (touchEndY.current || 0);

    // Only swipe if horizontal drag is greater than vertical drag and > 30px
    if (Math.abs(diffX) > 30 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) {
        // Swiped Left -> Next Card
        goToNext();
      } else {
        // Swiped Right -> Prev Card
        goToPrev();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    mouseStartX.current = e.clientX;
    isMouseDown.current = true;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isMouseDown.current || mouseStartX.current === null) return;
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
  };

  const handleSelectService = (service: ServiceItem) => {
    window.dispatchEvent(
      new CustomEvent("etc:select-cargo", {
        detail: {
          cargoType: service.cargoOption,
          vehicleNote: service.shortTitle,
        },
      })
    );
    const quoteEl = document.getElementById("quote");
    quoteEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="services" className="section-padding bg-[#F8F5E6]">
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
              OUR SERVICES
            </span>
            <h2
              className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-[#171C2C] leading-[1.18] tracking-tight text-balance"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              End-to-End{" "}
              <span className="text-[#1937A5]">Transport Solutions</span>
            </h2>
            <div className="pl-3.5 border-l-2 border-[#B6D94C]">
              <p className="text-[13.5px] sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                Dedicated FTL, PTL, industrial, and cross-border freight built for reliable B2B dispatch.
              </p>
            </div>
          </div>

          <Link
            href="/services"
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EAF1FC] border border-slate-200/90 hover:border-[#1937A5]/35 text-xs sm:text-sm font-bold text-[#171C2C] hover:text-[#1937A5] shadow-sm transition-all shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 text-[#1937A5] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Mobile: 1 complete card at a time with auto-swipe + gesture and card -> arrow */}
        <div
          className="md:hidden w-full overflow-hidden select-none touch-pan-y"
          onTouchStart={(e) => {
            setIsPaused(true);
            handleTouchStart(e);
          }}
          onTouchMove={handleTouchMove}
          onTouchEnd={() => {
            handleTouchEnd();
            setIsPaused(false);
          }}
          onTouchCancel={() => {
            handleTouchEnd();
            setIsPaused(false);
          }}
          onMouseDown={(e) => {
            setIsPaused(true);
            handleMouseDown(e);
          }}
          onMouseUp={(e) => {
            handleMouseUp(e);
            setIsPaused(false);
          }}
        >
          <motion.div
            className="flex w-full"
            style={{ gap: "16px" }}
            animate={{
              x: `calc(-${currentIndex * 100}% - ${currentIndex * 16}px)`,
            }}
            transition={{
              type: "spring",
              stiffness: 170,
              damping: 24,
              mass: 0.9,
            }}
          >
            {siteConfig.services.map((service, i) => (
              <motion.div
                key={service.id}
                className="min-w-full w-full shrink-0"
                animate={{
                  scale: i === currentIndex ? 1 : 0.94,
                  opacity: i === currentIndex ? 1 : 0.65,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ServiceCard
                  service={service}
                  index={i}
                  mobile
                  onSelect={() => handleSelectService(service)}
                  onNext={goToNext}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Desktop & Tablet: 6-Card Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              onSelect={() => handleSelectService(service)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  mobile,
  onSelect,
  onNext,
}: {
  service: ServiceItem;
  index: number;
  mobile?: boolean;
  onSelect: () => void;
  onNext?: () => void;
}) {
  const Icon = serviceIcons[service.icon];

  const cardContent = (
    <motion.div
      whileHover={{ y: -8, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative bg-gradient-to-br from-[#C2E35B] via-[#B6D94C] to-[#A4C839] rounded-2xl overflow-hidden border border-[#96BA32]/80 hover:border-[#0D2858]/35 shadow-[0_10px_28px_-10px_rgba(23,28,44,0.18)] hover:shadow-[0_22px_45px_-12px_rgba(13,40,88,0.28)] ring-1 ring-inset ring-white/35 transition-[border-color,box-shadow] duration-300 flex flex-col justify-between w-full h-full"
    >
      {/* Subtle diagonal sheen sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />

      <div>
        <div className="relative h-44 sm:h-44 overflow-hidden bg-[#171C2C]/10 border-b border-[#171C2C]/10">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes={mobile ? "100vw" : "(max-width: 1024px) 50vw, 33vw"}
            className="object-cover group-hover:scale-[1.07] transition-transform duration-500 ease-out pointer-events-none select-none"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171C2C]/20 via-transparent to-transparent pointer-events-none" />
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-8 h-8 rounded-lg bg-[#171C2C] text-[#B6D94C] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-110">
              <Icon className="w-4 h-4" />
            </span>
            <h3
              className="text-[17px] sm:text-lg font-bold text-[#171C2C] leading-snug tracking-tight"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {service.title}
            </h3>
          </div>
          <p className="text-[13px] sm:text-sm text-[#171C2C]/80 font-medium leading-relaxed line-clamp-2">
            {service.description}
          </p>
        </div>
      </div>

      <div className="relative z-10 px-4 sm:px-5 pb-4 pt-2.5 flex items-center justify-between border-t border-[#171C2C]/12">
        <Link
          href={`/services#${service.id}`}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#0D2858] hover:text-[#171C2C] transition-colors py-1"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <span>Explore Details</span>
          <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (mobile && onNext) {
              onNext();
            } else {
              onSelect();
            }
          }}
          aria-label={mobile ? "Next service" : `Request quote for ${service.title}`}
          className="w-9 h-9 min-w-[36px] rounded-full bg-[#171C2C] text-[#B6D94C] hover:bg-[#0D2858] flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-90"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  if (mobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35 }}
        className="w-full select-none py-2"
      >
        {cardContent}
      </motion.div>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="w-full flex"
    >
      {cardContent}
    </motion.article>
  );
}
