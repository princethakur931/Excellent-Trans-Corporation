"use client";

import { useState, useRef } from "react";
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
        {/* Header with single-line title on mobile and no extra chevrons */}
        <div className="flex items-center justify-between gap-3 mb-7 md:mb-11">
          <div>
            <p className="eyebrow">OUR SERVICES</p>
            <h2
              className="text-[18px] min-[360px]:text-[20px] min-[400px]:text-[22px] sm:text-[32px] lg:text-[40px] font-bold text-[#171C2C] leading-tight whitespace-nowrap"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              End-to-End Transport Solutions
            </h2>
            <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
          </div>

          <Link
            href="/services"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1937A5] hover:text-[#3159E8] transition-colors shrink-0 pb-1"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: 1 complete card at a time with swipe gesture and card -> arrow */}
        <div
          className="md:hidden w-full overflow-hidden select-none touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
        >
          <div
            className="flex w-full transition-transform duration-300 ease-out"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% - ${currentIndex * 16}px))`,
              gap: "16px",
            }}
          >
            {siteConfig.services.map((service, i) => (
              <div key={service.id} className="min-w-full w-full shrink-0">
                <ServiceCard
                  service={service}
                  index={i}
                  mobile
                  onSelect={() => handleSelectService(service)}
                  onNext={goToNext}
                />
              </div>
            ))}
          </div>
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
    <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 md:hover:border-[#3159E8]/40 shadow-xs md:hover:shadow-xl transition-all duration-300 flex flex-col justify-between w-full">
      <div>
        <div className="relative h-44 sm:h-44 overflow-hidden bg-[#EAF1FC]">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes={mobile ? "100vw" : "(max-width: 1024px) 50vw, 33vw"}
            className="object-cover md:group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171C2C]/45 via-transparent to-transparent pointer-events-none" />
          {/* Minimal Cobalt Blue Icon Badge */}
          <div className="absolute bottom-3 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-center text-[#1937A5] pointer-events-none">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <h3
            className="text-[17px] sm:text-lg font-semibold text-[#171C2C] leading-snug mb-1.5 md:group-hover:text-[#1937A5] transition-colors"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {service.title}
          </h3>
          <p className="text-[13px] sm:text-sm text-[#697586] leading-relaxed line-clamp-2">
            {service.description}
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 pt-1 flex items-center justify-between border-t border-slate-200/50">
        <Link
          href={`/services/${service.id}`}
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#1937A5] md:hover:text-[#3159E8] transition-colors py-1"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <span>Explore Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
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
          className="w-9 h-9 min-w-[36px] rounded-full bg-white border border-slate-200 md:group-hover:bg-[#1937A5] md:group-hover:border-[#1937A5] text-[#171C2C] md:group-hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-90"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  // On mobile touch: render stable card without framer-motion translateY to avoid scroll shifting
  if (mobile) {
    return <div className="w-full select-none">{cardContent}</div>;
  }

  // On desktop/tablet: smooth entry animation
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="w-full flex"
    >
      {cardContent}
    </motion.article>
  );
}
