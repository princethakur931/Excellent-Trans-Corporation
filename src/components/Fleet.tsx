"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, FleetVehicle } from "@/lib/siteConfig";
import { motion } from "framer-motion";
import { ChevronRight, Ruler, Weight, X, ArrowRight } from "lucide-react";

export default function Fleet() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState<FleetVehicle | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || selectedVehicle) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1 < siteConfig.fleet.length ? prev + 1 : 0));
    }, 2800);
    return () => clearInterval(timer);
  }, [isPaused, selectedVehicle, currentIndex]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1 < siteConfig.fleet.length ? prev + 1 : 0));
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : siteConfig.fleet.length - 1));
  };

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  const mouseStartX = useRef<number | null>(null);
  const isMouseDown = useRef(false);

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
    <section
      id="fleet"
      className="scroll-mt-16 md:scroll-mt-20 px-4 pt-10 pb-4 md:px-8 lg:px-12 xl:px-16 md:py-16 lg:py-20 bg-[#F8F5E6]"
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
              OUR FLEET
            </span>
            <h2
              className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-[#171C2C] leading-[1.18] tracking-tight text-balance"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Right Vehicles for{" "}
              <span className="text-[#1937A5]">Every Load</span>
            </h2>
            <div className="pl-3.5 border-l-2 border-[#B6D94C]">
              <p className="text-[13.5px] sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                A modern and well-maintained fleet built for different types of industrial and commercial cargo.
              </p>
            </div>
          </div>

          {/* Desktop link to full fleet page */}
          <Link
            href="/fleet"
            className="group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#EAF1FC] border border-slate-200/90 hover:border-[#1937A5]/35 text-xs sm:text-sm font-bold text-[#171C2C] hover:text-[#1937A5] shadow-sm transition-all shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <span>View Full Fleet Specs</span>
            <ArrowRight className="w-4 h-4 text-[#1937A5] transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        {/* Mobile: 1 complete card at a time with smooth auto-swipe & gesture */}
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
            {siteConfig.fleet.map((vehicle, i) => (
              <motion.div
                key={vehicle.id}
                className="min-w-full w-full shrink-0"
                animate={{
                  scale: i === currentIndex ? 1 : 0.94,
                  opacity: i === currentIndex ? 1 : 0.65,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <FleetCard
                  vehicle={vehicle}
                  index={i}
                  mobile
                  onExplore={() => setSelectedVehicle(vehicle)}
                  onNext={goToNext}
                />
              </motion.div>
            ))}
          </motion.div>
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
            <div className="relative aspect-[800/597] w-full bg-[#F5F7F9] overflow-hidden">
              <Image
                src={selectedVehicle.image}
                alt={selectedVehicle.name}
                fill
                sizes="448px"
                className="object-cover"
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

            <div className="p-6">
              <h3
                id="fleet-modal-title"
                className="text-xl font-bold text-[#171C2C] mb-2"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                {selectedVehicle.name}
              </h3>
              <p className="text-sm text-[#697586] mb-5 leading-relaxed">
                {selectedVehicle.idealFor}
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 space-y-3 mb-6 border border-slate-100">
                <div className="flex items-center gap-3 text-sm text-[#171C2C]">
                  <Weight className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span className="font-semibold">{selectedVehicle.capacityPlaceholder}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#171C2C]">
                  <Ruler className="w-4 h-4 text-[#1937A5] shrink-0" />
                  <span className="font-semibold">{selectedVehicle.dimensionsPlaceholder}</span>
                </div>
                <p className="text-[11px] text-[#697586]/90 pt-1 border-t border-slate-200/70">
                  Ideal for: {selectedVehicle.idealFor}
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
  onNext,
}: {
  vehicle: FleetVehicle;
  index: number;
  mobile?: boolean;
  onExplore: () => void;
  onNext?: () => void;
}) {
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
        <div className="relative aspect-[800/597] w-full bg-[#F5F7F9] overflow-hidden border-b border-[#171C2C]/10">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            fill
            sizes={mobile ? "100vw" : "(max-width: 1024px) 50vw, 20vw"}
            className="object-cover group-hover:scale-[1.07] transition-transform duration-500 ease-out pointer-events-none select-none"
            draggable={false}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171C2C]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        </div>
        <div className="p-4 sm:p-5">
          <h3
            className="text-[17px] sm:text-[17px] font-bold text-[#171C2C] mb-2 tracking-tight"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            {vehicle.name}
          </h3>
          <div className="space-y-1.5 text-xs text-[#171C2C]/80 font-medium">
            <div className="flex items-start gap-1.5">
              <Weight className="w-3.5 h-3.5 text-[#0D2858] shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
              <span>{vehicle.capacityPlaceholder}</span>
            </div>
            <div className="flex items-start gap-1.5">
              <Ruler className="w-3.5 h-3.5 text-[#0D2858] shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
              <span>{vehicle.dimensionsPlaceholder}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-4 sm:px-5 pb-4 pt-2.5 flex items-center justify-between border-t border-[#171C2C]/12">
        <Link
          href={`/fleet#${vehicle.id}`}
          className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-bold text-[#0D2858] hover:text-[#171C2C] transition-colors py-1"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <span>Explore Details</span>
          <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        {mobile && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext?.();
            }}
            aria-label="Next vehicle card"
            className="w-9 h-9 min-w-[36px] rounded-full bg-[#171C2C] text-[#B6D94C] flex items-center justify-center transition-all cursor-pointer shadow-sm hover:bg-[#0D2858] active:scale-90"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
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
      className="flex flex-col justify-between"
    >
      {cardContent}
    </motion.article>
  );
}