"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Globe, ArrowRight, Radio, Navigation } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const corridors = [
  {
    id: "delhi-ahmedabad",
    from: "Delhi NCR",
    to: "Ahmedabad",
    path: "M 444 276 Q 320 310 269 420",
    dur: "2.8s",
  },
  {
    id: "ahmedabad-mumbai",
    from: "Ahmedabad",
    to: "Mumbai",
    path: "M 269 420 Q 238 472 248 529",
    dur: "2.2s",
  },
  {
    id: "mumbai-bengaluru",
    from: "Mumbai",
    to: "Bengaluru",
    path: "M 248 529 Q 292 625 344 715",
    dur: "3.0s",
  },
  {
    id: "bengaluru-chennai",
    from: "Bengaluru",
    to: "Chennai",
    path: "M 344 715 Q 405 770 476 762",
    dur: "2.0s",
  },
  {
    id: "delhi-hyderabad",
    from: "Delhi NCR",
    to: "Hyderabad",
    path: "M 444 276 Q 475 435 441 601",
    dur: "3.2s",
  },
  {
    id: "delhi-kolkata",
    from: "Delhi NCR",
    to: "Kolkata",
    path: "M 444 276 Q 580 350 672 472",
    dur: "3.1s",
  },
  {
    id: "mumbai-hyderabad",
    from: "Mumbai",
    to: "Hyderabad",
    path: "M 248 529 Q 350 545 441 601",
    dur: "2.5s",
  },
  {
    id: "hyderabad-bengaluru",
    from: "Hyderabad",
    to: "Bengaluru",
    path: "M 441 601 Q 380 655 344 715",
    dur: "2.6s",
  },
  {
    id: "hyderabad-chennai",
    from: "Hyderabad",
    to: "Chennai",
    path: "M 441 601 Q 480 680 476 762",
    dur: "2.4s",
  },
  {
    id: "hyderabad-kolkata",
    from: "Hyderabad",
    to: "Kolkata",
    path: "M 441 601 Q 570 540 672 472",
    dur: "2.9s",
  },
  {
    id: "kolkata-chennai",
    from: "Kolkata",
    to: "Chennai",
    path: "M 672 472 Q 545 575 476 762",
    dur: "3.4s",
  },
];

export default function Network({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  const [selectedHub, setSelectedHub] = useState<(typeof siteConfig.networkHubs)[number]>(
    siteConfig.networkHubs[0]
  );

  return (
    <section id="network" className="relative w-full overflow-hidden bg-[#071329] py-12 md:py-16 lg:py-20 border-y border-blue-900/40">
      {/* Subtle technical ambient backlight */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#B6D94C]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Copy & Controls */}
          <div className="lg:col-span-4 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="space-y-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B6D94C]/12 border border-[#B6D94C]/30 text-[11px] font-bold tracking-[0.14em] uppercase text-[#B6D94C]">
                <Radio className="w-3.5 h-3.5 animate-pulse text-[#B6D94C]" />
                PAN-INDIA LOGISTICS GRID
              </span>
              <h2
                className="text-[26px] sm:text-[32px] lg:text-[38px] font-extrabold text-white leading-[1.18] tracking-tight text-balance"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Connected Across{" "}
                <span className="text-[#B6D94C]">Every Major Hub</span>
              </h2>
              <div className="pl-3.5 border-l-2 border-[#B6D94C]">
                <p className="text-[13.5px] sm:text-sm text-blue-100/80 leading-relaxed max-w-sm">
                  Express freight corridors linking India&apos;s top industrial zones and maritime ports.
                </p>
              </div>
            </motion.div>

            {/* Selected Active Hub Card */}
            <div className="rounded-2xl bg-gradient-to-br from-white/12 to-white/[0.04] backdrop-blur-md border border-white/15 p-4 space-y-2.5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-[#B6D94C] font-bold">
                  Active Hub
                </span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B6D94C]/15 border border-[#B6D94C]/30 text-[#B6D94C] text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B6D94C] animate-ping" />
                  Live
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                    {selectedHub.name}
                  </h3>
                  <p className="text-xs text-blue-100/65">{selectedHub.region}</p>
                </div>
                <Link
                  href={`/quote?origin=${encodeURIComponent(selectedHub.name)}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#B6D94C]/15 hover:bg-[#B6D94C] text-[#B6D94C] hover:text-[#071329] text-xs font-bold transition-all shrink-0"
                >
                  Book Route
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Quick Hub Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {siteConfig.networkHubs.map((hub) => {
                const isActive = selectedHub.name === hub.name;
                return (
                  <button
                    key={hub.name}
                    type="button"
                    onClick={() => setSelectedHub(hub)}
                    className={`text-[11px] font-semibold px-3 py-1 rounded-full transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#B6D94C] text-[#071329] shadow-sm font-bold"
                        : "bg-white/10 text-white/80 hover:bg-white/20 border border-white/10"
                    }`}
                  >
                    {hub.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Neon Map with Exact Image 1 Design & Motion Animation (Floating with No Inner Box) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[540px] aspect-[1024/951]">
              {/* Exact High-Res Glowing Map Graphic matching Image 1 */}
              <Image
                src="/images/india-network-map.webp"
                alt="Excellent Trans Corporation exact glowing India logistics network map"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 540px"
                className="object-contain pointer-events-none select-none mix-blend-screen"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 96% 96% at 50% 50%, black 75%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 96% 96% at 50% 50%, black 75%, transparent 100%)",
                }}
              />

              {/* Dynamic Motion SVG Overlay for Active Highway Pulses & Beacons */}
              <svg
                viewBox="0 0 1024 951"
                className="absolute inset-0 w-full h-full pointer-events-auto"
                role="img"
                aria-label="Interactive transit corridors and active GPS freight fleet telemetry"
              >
                <defs>
                  {/* Glowing Filter for Traveling Freight Pulses */}
                  <filter id="motionGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Super Bright Beacon Halo */}
                  <filter id="beaconGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="superBlur" />
                    <feMerge>
                      <feMergeNode in="superBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Active Flowing Highway Dash Layer */}
                {corridors.map((c) => {
                  const isConnected =
                    selectedHub.name === c.from || selectedHub.name === c.to;
                  return (
                    <g key={`flow-${c.id}`}>
                      {/* Flowing animated dash track */}
                      <path
                        d={c.path}
                        fill="none"
                        stroke="#B6D94C"
                        strokeWidth={isConnected ? "3" : "1.8"}
                        strokeDasharray="6 8"
                        strokeOpacity={isConnected ? "0.95" : "0.5"}
                        filter={isConnected ? "url(#motionGlow)" : undefined}
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          values="0;-28"
                          dur="1.8s"
                          repeatCount="indefinite"
                        />
                      </path>

                      {/* Traveling Freight Packet / Moving Chevron Arrow */}
                      <g>
                        <circle
                          r={isConnected ? "5.5" : "4"}
                          fill="#FFFFFF"
                          filter="url(#motionGlow)"
                        >
                          <animateMotion
                            path={c.path}
                            dur={c.dur}
                            repeatCount="indefinite"
                          />
                        </circle>
                        <polygon
                          points="-8,-4 3,0 -8,4 -5,0"
                          fill="#B6D94C"
                          filter="url(#motionGlow)"
                        >
                          <animateMotion
                            path={c.path}
                            dur={c.dur}
                            repeatCount="indefinite"
                            rotate="auto"
                          />
                        </polygon>
                      </g>
                    </g>
                  );
                })}

                {/* Hub City Pulsing Radar Rings & Interactive Hotspots */}
                {siteConfig.networkHubs.map((hub, idx) => {
                  const isSelected = selectedHub.name === hub.name;
                  return (
                    <g
                      key={`hub-${hub.name}`}
                      onClick={() => setSelectedHub(hub)}
                      className="cursor-pointer group"
                    >
                      {/* Outer Expanding Radar Wave 1 */}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r="9"
                        fill="#B6D94C"
                        fillOpacity="0.4"
                      >
                        <animate
                          attributeName="r"
                          values="9;36"
                          dur="2.4s"
                          begin={`${(idx * 0.32) % 2.4}s`}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.85;0"
                          dur="2.4s"
                          begin={`${(idx * 0.32) % 2.4}s`}
                          repeatCount="indefinite"
                        />
                      </circle>

                      {/* Outer Expanding Radar Wave 2 (offset) */}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r="9"
                        fill="#38BDF8"
                        fillOpacity="0.3"
                      >
                        <animate
                          attributeName="r"
                          values="9;28"
                          dur="2.4s"
                          begin={`${((idx * 0.32) + 1.2) % 2.4}s`}
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.75;0"
                          dur="2.4s"
                          begin={`${((idx * 0.32) + 1.2) % 2.4}s`}
                          repeatCount="indefinite"
                        />
                      </circle>

                      {/* Selected Hub Spotlight Halo */}
                      {isSelected && (
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r="18"
                          fill="none"
                          stroke="#B6D94C"
                          strokeWidth="2.5"
                          filter="url(#beaconGlow)"
                        >
                          <animate
                            attributeName="r"
                            values="16;22;16"
                            dur="1.5s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}

                      {/* Center Vibrant Glow Node */}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r={isSelected ? "8" : "6"}
                        fill="#FFFFFF"
                        stroke="#B6D94C"
                        strokeWidth="2.5"
                        filter="url(#motionGlow)"
                      />

                      {/* Invisible Larger Touch / Click Target */}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r="28"
                        fill="transparent"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>

          {/* Right Summary Telemetry Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-gradient-to-br from-[#132B5C]/90 via-[#0E2046]/95 to-[#09152E] backdrop-blur-xl p-5 sm:p-6 shadow-2xl border border-blue-400/20 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#B6D94C]/15 border border-[#B6D94C]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#B6D94C]" />
                </div>
                <div>
                  <span
                    className="block text-2xl font-extrabold text-white leading-none"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {siteConfig.networkSummary.domesticStat}
                  </span>
                  <span className="block text-xs text-blue-100/70 mt-1 font-medium">
                    {siteConfig.networkSummary.domesticLabel}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-[#B6D94C]" />
                </div>
                <div>
                  <span
                    className="block text-sm font-bold text-white leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {siteConfig.networkSummary.internationalLabel}
                  </span>
                  <span className="block text-xs text-blue-100/65 mt-0.5">
                    {siteConfig.networkSummary.internationalSublabel}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <Navigation className="w-5 h-5 text-[#B6D94C]" />
                </div>
                <div>
                  <span
                    className="block text-sm font-bold text-white leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    24/7 GPS Tracking
                  </span>
                  <span className="block text-xs text-blue-100/65 mt-0.5">
                    Daily golden quadrilateral dispatches
                  </span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <Link
                  href={isStandalonePage ? "/quote" : "/network"}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#B6D94C] hover:brightness-95 text-[#071329] text-xs font-bold transition-all shadow-md active:scale-[0.98]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  <span>{isStandalonePage ? "Request Route Quote" : "Explore Full Network"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
