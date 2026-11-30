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
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, clientWidth } = carouselRef.current;
    if (clientWidth > 0) {
      const index = Math.round(scrollLeft / clientWidth);
      setActiveIndex(index);
    }
  };

  const scrollToIndex = (index: number) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollTo({
      left: index * carouselRef.current.clientWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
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
        {/* Header matching reference with lime accent bar */}
        <div className="flex items-end justify-between gap-4 mb-7 md:mb-11">
          <div>
            <p className="eyebrow">OUR SERVICES</p>
            <h2
              className="text-[26px] sm:text-[32px] lg:text-[40px] font-bold text-[#171C2C] leading-tight"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              End-to-End Transport Solutions
            </h2>
            <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1937A5] hover:text-[#3159E8] transition-colors shrink-0 pb-1"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile: 1 Complete Card at a time, 100% container width, perfectly centered */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="w-full flex overflow-x-auto snap-x snap-mandatory hide-scrollbar scroll-smooth"
          >
            {siteConfig.services.map((service, i) => (
              <div key={service.id} className="w-full shrink-0 snap-center">
                <ServiceCard
                  service={service}
                  index={i}
                  mobile
                  onSelect={() => handleSelectService(service)}
                />
              </div>
            ))}
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center justify-center gap-2 pt-4">
            {siteConfig.services.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToIndex(i)}
                aria-label={`Go to service card ${i + 1}`}
                className={`transition-all rounded-full cursor-pointer ${
                  activeIndex === i
                    ? "w-6 h-2 bg-[#1937A5]"
                    : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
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
}: {
  service: ServiceItem;
  index: number;
  mobile?: boolean;
  onSelect: () => void;
}) {
  const Icon = serviceIcons[service.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#3159E8]/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between w-full"
    >
      <div>
        <div className="relative h-44 sm:h-44 overflow-hidden bg-[#EAF1FC]">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes={mobile ? "100vw" : "(max-width: 1024px) 50vw, 33vw"}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171C2C]/45 via-transparent to-transparent" />
          {/* Minimal Cobalt Blue Icon Badge */}
          <div className="absolute bottom-3 left-3.5 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-center text-[#1937A5]">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <h3
            className="text-[17px] sm:text-lg font-semibold text-[#171C2C] leading-snug mb-1.5 group-hover:text-[#1937A5] transition-colors"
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
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#1937A5] hover:text-[#3159E8] transition-colors py-1"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <span>Explore Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </Link>

        <button
          type="button"
          onClick={onSelect}
          aria-label={`Request quote for ${service.title}`}
          className="w-9 h-9 min-w-[36px] rounded-full bg-white border border-slate-200 group-hover:bg-[#1937A5] group-hover:border-[#1937A5] text-[#171C2C] group-hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-xs"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.article>
  );
}
