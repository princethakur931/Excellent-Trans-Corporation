"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronRight,
  ArrowRight,
  Phone,
  Anchor,
  MapPin,
  Building2,
  Radio,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

interface StateCoverage {
  state: string;
  cities: string[];
  image?: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  imageWidth?: number;
  imageHeight?: number;
  imageClassName?: string;
}

const stateCoverageList: StateCoverage[] = [
  {
    state: "Maharashtra",
    cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane", "Kolhapur", "JNPT"],
    image: "/images/state-maharashtra.png",
    imageAlt: "Mumbai Landmarks - Maharashtra Logistics Network",
    imagePosition: "left",
    imageWidth: 708,
    imageHeight: 839,
  },
  {
    state: "Gujarat",
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Vapi", "Ankleshwar", "Mundra", "Gandhidham"],
    image: "/images/state-gujarat.png",
    imageAlt: "Statue of Unity - Gujarat Logistics Network",
    imagePosition: "right",
    imageWidth: 433,
    imageHeight: 583,
  },
  {
    state: "Delhi NCR & Haryana",
    cities: ["New Delhi", "Gurugram", "Faridabad", "Noida", "Manesar", "Panipat", "Sonipat", "Bawal"],
    image: "/images/state-delhi.png",
    imageAlt: "Delhi Landmarks - Delhi NCR & Haryana Logistics Network",
    imagePosition: "left",
    imageWidth: 710,
    imageHeight: 947,
  },
  {
    state: "Uttar Pradesh",
    cities: ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Meerut", "Varanasi", "Prayagraj", "Moradabad"],
    image: "/images/state-uttar-pradesh.png",
    imageAlt: "Taj Mahal, Agra - Uttar Pradesh Logistics Network",
    imagePosition: "right",
    imageWidth: 736,
    imageHeight: 668,
  },
  {
    state: "Rajasthan",
    cities: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bhiwadi", "Neemrana", "Ajmer", "Alwar"],
    image: "/images/state-rajasthan.png",
    imageAlt: "Rajasthani Heritage - Rajasthan Logistics Network",
    imagePosition: "left",
    imageWidth: 687,
    imageHeight: 988,
  },
  {
    state: "Punjab",
    cities: ["Ludhiana", "Amritsar", "Jalandhar", "Mohali", "Patiala", "Bathinda"],
    image: "/images/state-punjab-golden-temple.png",
    imageAlt: "Golden Temple, Amritsar - Punjab Logistics Network",
    imagePosition: "right",
    imageWidth: 736,
    imageHeight: 414,
  },
  {
    state: "Karnataka",
    cities: ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi", "Tumakuru"],
    image: "/images/download.png",
    imageAlt: "Karnataka Cultural Heritage - Karnataka Logistics Network",
    imagePosition: "left",
    imageWidth: 543,
    imageHeight: 502,
  },
  {
    state: "Tamil Nadu",
    cities: ["Chennai", "Coimbatore", "Hosur", "Tiruppur", "Madurai", "Salem", "Trichy", "Sriperumbudur"],
    image: "/images/state-tamil-nadu.png",
    imageAlt: "Tamil Nadu Temple Heritage - Tamil Nadu Logistics Network",
    imagePosition: "right",
    imageWidth: 720,
    imageHeight: 992,
  },
  {
    state: "Telangana",
    cities: ["Hyderabad", "Patancheru", "Medchal", "Warangal", "Nizamabad", "Karimnagar"],
    image: "/images/state-telangana.png",
    imageAlt: "Charminar, Hyderabad - Telangana Logistics Network",
    imagePosition: "left",
    imageWidth: 675,
    imageHeight: 851,
  },
  {
    state: "Andhra Pradesh",
    cities: ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Nellore", "Kakinada"],
    image: "/images/state-andhra-pradesh.png",
    imageAlt: "Andhra Pradesh Temple Heritage - Andhra Pradesh Logistics Network",
    imagePosition: "right",
    imageWidth: 482,
    imageHeight: 760,
  },
  {
    state: "Kerala",
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Palakkad"],
    image: "/images/state-kerala.png",
    imageAlt: "Kathakali Cultural Heritage - Kerala Logistics Network",
    imagePosition: "left",
    imageWidth: 710,
    imageHeight: 801,
    imageClassName:
      "-ml-3 sm:-ml-4 max-w-[140px] min-[400px]:max-w-[165px] sm:max-w-[230px] md:max-w-[280px] lg:max-w-[330px]",
  },
  {
    state: "West Bengal",
    cities: ["Kolkata", "Howrah", "Haldia", "Durgapur", "Siliguri", "Asansol", "Dankuni"],
    image: "/images/state-west-bengal.png",
    imageAlt: "Howrah Bridge, Kolkata - West Bengal Logistics Network",
    imagePosition: "right",
    imageWidth: 736,
    imageHeight: 839,
  },
  {
    state: "Odisha & Jharkhand",
    cities: ["Bhubaneswar", "Cuttack", "Rourkela", "Paradip", "Jamshedpur", "Ranchi", "Dhanbad"],
    image: "/images/state-odisha.png",
    imageAlt: "Jagannath Puri Temple - Odisha & Jharkhand Logistics Network",
    imagePosition: "left",
    imageWidth: 952,
    imageHeight: 806,
  },
  {
    state: "Madhya Pradesh & Chhattisgarh",
    cities: ["Indore", "Bhopal", "Pithampur", "Jabalpur", "Gwalior", "Raipur", "Bhilai"],
    image: "/images/state-madhya-pradesh.png",
    imageAlt: "Khajuraho Temple & Madhya Pradesh Map - Logistics Network",
    imagePosition: "right",
    imageWidth: 978,
    imageHeight: 704,
  },
];

const portGateways = [
  {
    name: "JNPT / Nhava Sheva",
    location: "Maharashtra · West Coast",
    focus: "20ft & 40ft Container Haulage, Exim FCL/LCL",
  },
  {
    name: "Mundra Port",
    location: "Gujarat · West Coast",
    focus: "Industrial Machinery, Bulk & Container Lines",
  },
  {
    name: "Chennai Port",
    location: "Tamil Nadu · East Coast",
    focus: "Automotive, Engineering & Export Containers",
  },
  {
    name: "Visakhapatnam Port",
    location: "Andhra Pradesh · East Coast",
    focus: "Heavy Steel, Project Cargo & ODC Trailers",
  },
  {
    name: "Kolkata & Haldia",
    location: "West Bengal · East Coast",
    focus: "Eastern Industrial & Nepal/Bhutan Transit",
  },
  {
    name: "Cochin Port",
    location: "Kerala · South Coast",
    focus: "Southern Coastal & Reefer Container Cargo",
  },
];

export default function NetworkClientView() {
  return (
    <div className="bg-[#F8F5E6]">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#071329] text-white min-h-[calc(100svh-8rem)] md:min-h-0 flex flex-col pt-6 pb-6 md:block md:pt-14 md:pb-20 overflow-hidden border-b border-white/10">
        {/* Mobile Background: Framed at bottom so globe, ship, airplane & full truck stay uncropped */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[58%] min-h-[280px] max-h-[380px] pointer-events-none select-none"
        >
          <Image
            src="/images/network-hero-bg.jpg"
            alt="Global and Pan-India sea, air, and road logistics network"
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[88%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071329] via-[#071329]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#071329]/65 to-transparent" />
        </div>

        {/* Desktop Background */}
        <Image
          src="/images/network-hero-bg.jpg"
          alt="Global and Pan-India sea, air, and road logistics network"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="hidden md:block object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#071329]/95 via-[#071329]/65 to-[#071329]/25 pointer-events-none"
        />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col md:block">
          <div>
            <motion.nav
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-2.5 md:mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#B6D94C] font-semibold">Network &amp; Coverage</span>
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="max-w-3xl mt-2 min-[390px]:mt-3 md:mt-0"
            >
              <span
                className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#B6D94C] uppercase mb-2"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                PAN-INDIA &amp; PORT CONNECTIVITY
              </span>
              <h1
                className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-2.5 md:mb-4"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Nationwide{" "}
                <span className="text-[#B6D94C]">Logistics Coverage</span>
              </h1>
              <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl">
                100+ industrial cities connected across major Indian states, highway corridors, and maritime ports.
              </p>

              <div className="mt-4 md:mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md whitespace-nowrap"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Route Inquiry
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>
                <a
                  href={siteConfig.phoneLink}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#071329]/55 hover:bg-[#071329]/75 backdrop-blur-sm text-white font-semibold text-xs sm:text-sm px-3 sm:px-5 py-2.5 sm:py-3 rounded-full transition-all border border-white/25 whitespace-nowrap"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B6D94C] shrink-0" />
                  {siteConfig.phone}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Single-Row Compact Animated Coverage Metrics Strip */}
          <div className="mt-4 md:mt-10 grid grid-cols-4 gap-1.5 sm:gap-3.5 max-w-4xl">
            {[
              { value: "100+", label: "Cities Connected", icon: MapPin },
              { value: "7", label: "Primary Hubs", icon: Building2 },
              { value: "6", label: "Major Sea Ports", icon: Anchor },
              { value: "24/7", label: "GPS Tracking", icon: Radio },
            ].map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.16 + idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0B1B38]/85 via-[#071329]/75 to-[#112A58]/75 backdrop-blur-md border border-white/15 hover:border-[#B6D94C]/55 ring-1 ring-inset ring-white/10 px-2 py-2 sm:px-4 sm:py-3.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(182,217,76,0.25)] transition-[border-color,box-shadow] duration-300"
                >
                  {/* Subtle hover sheen sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  {/* Top accent bar */}
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[#B6D94C] to-[#3159E8] transition-all duration-300"
                  />
                  <div className="flex items-center justify-between gap-1 relative z-10">
                    <p
                      className="text-[15px] min-[390px]:text-[17px] sm:text-2xl font-extrabold text-[#B6D94C] leading-none"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {stat.value}
                    </p>
                    <StatIcon className="w-3 h-3 sm:w-4 sm:h-4 text-[#B6D94C]/70 group-hover:text-[#B6D94C] group-hover:scale-110 transition-all shrink-0" />
                  </div>
                  <p className="relative z-10 text-[9.5px] min-[390px]:text-[10.5px] sm:text-xs text-blue-100/80 mt-1 font-medium leading-[1.2]">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. State-wise City Directory */}
      <section className="py-14 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8F5E6]">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="pb-10 md:pb-12 border-b border-[#171C2C]/15 space-y-3"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] uppercase text-[#1937A5]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#1937A5]"
              />
              CONNECTING BUSINESSES ACROSS INDIA
            </span>
            <h2
              className="text-[28px] sm:text-4xl lg:text-[42px] font-extrabold text-[#171C2C] tracking-tight leading-[1.18] text-balance"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Our{" "}
              <span className="text-[#1937A5]">Logistics Network</span>
            </h2>
            <div className="pl-3.5 border-l-2 border-[#B6D94C]">
              <p className="text-[14px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                We provide reliable transportation and logistics services across multiple states and major cities, ensuring seamless connectivity and timely deliveries.
              </p>
            </div>
          </motion.div>

          {/* Full-Width Responsive Transparent India Map (No Card) */}
          <div className="py-8 sm:py-10 md:py-12 w-full flex justify-center border-b border-[#171C2C]/15">
            <Image
              src="/images/india-states-map.png"
              alt="India Logistics Network Map"
              width={1199}
              height={1312}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 896px"
              className="w-full max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl h-auto object-contain"
            />
          </div>

          {/* Vertical State-by-State Directory */}
          <div className="divide-y divide-[#171C2C]/10">
            {stateCoverageList.map((item) => (
              <div key={item.state} className="py-7 sm:py-9">
                {/* State Heading (always left-aligned) */}
                <div>
                  <h3
                    className="text-lg sm:text-xl font-extrabold tracking-wide uppercase text-[#171C2C]"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {item.state}
                  </h3>
                  <div className="w-8 h-[2.5px] rounded-full bg-[#B6D94C] mt-2" aria-hidden="true" />
                </div>

                {/* Cities + Optional State Illustration */}
                <div
                  className={
                    item.image
                      ? `mt-5 flex items-center gap-4 sm:gap-12 md:gap-16 ${
                          item.imagePosition === "left"
                            ? "flex-row-reverse justify-end"
                            : "justify-start"
                        }`
                      : "mt-5"
                  }
                >
                  <ol
                    className={`flex flex-col gap-2.5 shrink-0 ${
                      item.image && item.imagePosition === "left"
                        ? "pl-0"
                        : "pl-4 sm:pl-7"
                    }`}
                  >
                    {item.cities.map((city, idx) => (
                      <li key={city} className="flex items-baseline gap-3">
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#6F8E16] w-7 shrink-0 select-none">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <Link
                          href={`/quote?origin=${encodeURIComponent(city)}`}
                          className="text-sm sm:text-base font-medium text-[#171C2C] hover:text-[#1937A5] transition-colors"
                        >
                          {city}
                        </Link>
                      </li>
                    ))}
                  </ol>

                  {item.image && (
                    <div
                      className={`flex items-center justify-start min-w-0 ${
                        item.imageClassName ??
                        "max-w-[195px] min-[400px]:max-w-[225px] sm:max-w-[300px] md:max-w-[360px] lg:max-w-[420px]"
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt ?? `${item.state} landmark`}
                        width={item.imageWidth ?? 736}
                        height={item.imageHeight ?? 414}
                        sizes="(max-width: 640px) 220px, (max-width: 1024px) 340px, 420px"
                        className={`w-auto max-w-full h-auto object-contain ${
                          item.state === "Kerala"
                            ? "max-h-[200px] sm:max-h-[270px] md:max-h-[310px]"
                            : "max-h-[260px] sm:max-h-[340px] md:max-h-[390px]"
                        }`}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Port Gateways */}
      <section className="py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-[#071329] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B6D94C]/12 border border-[#B6D94C]/30 text-[11px] font-bold tracking-[0.14em] uppercase text-[#B6D94C]">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#B6D94C]"
                />
                MARITIME &amp; EXIM LANES
              </span>
              <h2
                className="text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold text-white leading-[1.18] tracking-tight text-balance"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Major{" "}
                <span className="text-[#B6D94C]">Port Gateways</span>
              </h2>
            </div>
            <div className="pl-3.5 border-l-2 border-[#B6D94C] md:max-w-sm">
              <p className="text-[13.5px] sm:text-sm text-blue-100/80 leading-relaxed">
                Direct container haulage and inland connectivity across India&apos;s busiest seaports.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {portGateways.map((port, idx) => (
              <div
                key={port.name}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/10 hover:border-[#B6D94C]/50 p-5 hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-[#B6D94C]/0 group-hover:bg-[#B6D94C] transition-colors duration-300"
                />
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#B6D94C]/15 border border-[#B6D94C]/30 flex items-center justify-center shrink-0 text-[#B6D94C] group-hover:bg-[#B6D94C] group-hover:text-[#071329] group-hover:scale-105 transition-all duration-300">
                    <Anchor className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-extrabold tracking-widest text-white/25 stat-number">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3
                  className="text-base font-bold text-white leading-snug"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  {port.name}
                </h3>
                <p className="text-[11px] font-semibold text-[#B6D94C] mt-0.5">
                  {port.location}
                </p>
                <p className="text-xs sm:text-[13px] text-blue-100/75 mt-2 leading-relaxed">
                  {port.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom CTA Banner */}
      <section className="w-full py-12 md:py-16 bg-gradient-to-r from-[#1937A5] via-[#152E8A] to-[#0D2056] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <h2
              className="text-xl sm:text-2xl font-bold text-white"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Need a dedicated lane or custom route?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/80 mt-1.5 max-w-xl">
              Share your pickup and delivery locations for immediate truck availability.
            </p>
          </div>
          <Link
            href="/quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B6D94C] text-[#071329] font-bold text-sm px-7 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Get a Route Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
