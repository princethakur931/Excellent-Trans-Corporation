"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, FleetVehicle } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Ruler, Weight, X, ArrowRight } from "lucide-react";

export default function Fleet() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = direction === "right" ? 240 : -240;
    el.scrollBy({ left: step, behavior: "smooth" });
  };

  const handleRequestVehicle = (vehicle: FleetVehicle) => {
    setSelectedVehicle(null);
    window.dispatchEvent(
      new CustomEvent("etc:select-cargo", {
        detail: {
          cargoType:
            vehicle.id === "container-truck"
              ? "Full Truck Load (FTL)"
              : "General Commercial Goods",
          vehicleNote: vehicle.name,
        },
      })
    );
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="fleet" className="section-padding bg-[#F8F5E6]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 md:mb-11">
          <div>
            <p className="eyebrow">OUR FLEET</p>
            <h2
              className="text-[26px] sm:text-[32px] lg:text-[40px] font-bold text-[#171C2C] leading-tight"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Right Vehicles for Every Load
            </h2>
            <div className="w-11 h-1 rounded-full bg-[#B6D94C] mt-2.5" aria-hidden="true" />
            <p className="text-sm sm:text-base text-[#697586] mt-3 max-w-2xl">
              A modern and well-maintained fleet built for different types of industrial and
              commercial cargo.
            </p>
          </div>

          {/* Desktop link to full fleet page & Mobile Carousel Controls */}
          <div className="flex items-center gap-3 self-end">
            <Link
              href="/fleet"
              className="hidden md:inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1937A5] hover:text-[#3159E8] transition-colors pb-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <span>View Full Fleet Specs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount("left")}
                aria-label="Scroll fleet left"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#171C2C] hover:bg-[#F5F7F9] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("right")}
                aria-label="Scroll fleet right"
                className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#171C2C] hover:bg-[#F5F7F9] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile: Horizontal Card Carousel */}
        <div className="relative md:hidden">
          <div
            ref={scrollRef}
            className="flex gap-3.5 overflow-x-auto scroll-snap-x hide-scrollbar pb-3 -mx-4 px-4"
          >
            {siteConfig.fleet.map((vehicle, i) => (
              <FleetCard
                key={vehicle.id}
                vehicle={vehicle}
                index={i}
                mobile
                onExplore={() => setSelectedVehicle(vehicle)}
              />
            ))}
          </div>
        </div>

        {/* Desktop & Tablet: Clean 5-Card Responsive Grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-5 gap-5">
          {siteConfig.fleet.map((vehicle, i) => (
            <FleetCard
              key={vehicle.id}
              vehicle={vehicle}
              index={i}
              onExplore={() => setSelectedVehicle(vehicle)}
            />
          ))}
        </div>
      </div>

      {/* Fleet Details Modal */}
      {selectedVehicle && (
        <div
          className="fixed inset-0 z-[70] bg-[#171C2C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fleet-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="relative h-52 bg-[#F5F7F9]">
              <Image
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                fill
                sizes="448px"
                className="object-contain p-4"
              />
              <button
                type="button"
                onClick={() => setSelectedVehicle(null)}
                aria-label="Close vehicle details"
                className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white shadow flex items-center justify-center text-[#171C2C] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="eyebrow">FLEET SPECIFICATION PLACEHOLDER</p>
                <h3
                  id="fleet-modal-title"
                  className="text-2xl font-bold text-[#171C2C]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {selectedVehicle.name}
                </h3>
                <p className="text-sm text-[#697586] mt-1">{selectedVehicle.idealFor}</p>
              </div>

              <div className="rounded-2xl bg-[#F5F7F9] p-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-[#171C2C]">
                  <Weight className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span>{selectedVehicle.capacityPlaceholder}</span>
                </div>
                <div className="flex items-center gap-2 text-[#171C2C]">
                  <Ruler className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span>{selectedVehicle.dimensionsPlaceholder}</span>
                </div>
                <p className="text-[11px] text-[#697586] pt-1">
                  Exact payload and body dimensions vary by route permit and vehicle model. Update{" "}
                  <code className="font-mono">siteConfig.ts</code> with verified fleet data.
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRequestVehicle(selectedVehicle)}
                className="w-full min-h-[48px] rounded-xl bg-[#B6D94C] text-[#171C2C] font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-95 transition-all cursor-pointer"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Request Quote for {selectedVehicle.name}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function FleetCard({
  vehicle,
  index,
  mobile,
  onExplore,
}: {
  vehicle: FleetVehicle;
  index: number;
  mobile?: boolean;
  onExplore: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#3159E8]/40 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between ${
        mobile ? "w-[56vw] max-w-[220px] shrink-0" : ""
      }`}
    >
      <div>
        <div className="relative h-32 sm:h-36 bg-[#F5F7F9] overflow-hidden">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            fill
            sizes={mobile ? "220px" : "(max-width: 1024px) 50vw, 20vw"}
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-4">
          <h3
            className="text-[16px] sm:text-[17px] font-semibold text-[#171C2C] mb-2"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {vehicle.name}
          </h3>
          <div className="space-y-1.5 text-xs text-[#697586]">
            <div className="flex items-start gap-1.5">
              <Weight className="w-3.5 h-3.5 text-[#1937A5] shrink-0 mt-0.5" />
              <span>{vehicle.capacityPlaceholder}</span>
            </div>
            <div className="flex items-start gap-1.5">
              <Ruler className="w-3.5 h-3.5 text-[#1937A5] shrink-0 mt-0.5" />
              <span>{vehicle.dimensionsPlaceholder}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4 flex items-center justify-between border-t border-slate-200/50 pt-2">
        <Link
          href={`/fleet#${vehicle.id}`}
          className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-bold text-[#1937A5] hover:text-[#3159E8] hover:gap-1.5 transition-all py-1"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <span>Explore Details</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
