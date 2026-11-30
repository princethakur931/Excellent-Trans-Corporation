"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Clock,
  Navigation,
  Globe2,
  Ship,
  Phone,
  Route as RouteIcon,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

interface HubDetail {
  id: string;
  name: string;
  state: string;
  role: string;
  description: string;
  dockBays: string;
  dailyDepartures: string;
  primaryCorridors: string[];
  x: number;
  y: number;
}

const hubs: HubDetail[] = [
  {
    id: "mumbai",
    name: "Mumbai & JNPT Gateway",
    state: "Maharashtra",
    role: "National Corporate & Maritime Port Gateway",
    description: "Primary western hub connecting JNPT port container haulage, Pune automotive belts, and western industrial SEZs to the rest of India.",
    dockBays: "24 Heavy Loading Bays",
    dailyDepartures: "35+ Scheduled Trucks / Day",
    primaryCorridors: ["Mumbai → Delhi NCR (NH-48)", "Mumbai → Bengaluru (NH-48)", "Mumbai → Ahmedabad (NH-48)"],
    x: 118,
    y: 258,
  },
  {
    id: "delhi",
    name: "Delhi NCR Northern Hub",
    state: "Delhi NCR / Haryana",
    role: "Northern Distribution & Manufacturing Center",
    description: "Connecting manufacturing clusters in Gurugram, Manesar, Noida, and Faridabad to Rajasthan, Punjab, and the Western Freight Corridor.",
    dockBays: "30 Loading Bays & Staging Yards",
    dailyDepartures: "40+ Scheduled Trucks / Day",
    primaryCorridors: ["Delhi NCR → Mumbai Linehaul", "Delhi NCR → Kolkata (NH-19)", "Delhi NCR → Ahmedabad"],
    x: 158,
    y: 122,
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad Industrial Belt",
    state: "Gujarat",
    role: "Chemical, Pharma & Engineering Transit Hub",
    description: "Strategically located along Changodar, Sanand auto cluster, and Mundra/Kandla port transit corridors.",
    dockBays: "18 High-Volume Bays",
    dailyDepartures: "25+ Scheduled Trucks / Day",
    primaryCorridors: ["Ahmedabad → Mumbai Corridor", "Ahmedabad → Delhi (NH-48)", "Ahmedabad → Mundra Port"],
    x: 108,
    y: 205,
  },
  {
    id: "bengaluru",
    name: "Bengaluru South Hub",
    state: "Karnataka",
    role: "Southern Tech, Precision & Auto Hub",
    description: "Serving Hosur industrial corridor, Peenya manufacturing belt, and electronics supply chains linking Karnataka and Tamil Nadu.",
    dockBays: "20 Automated Docks",
    dailyDepartures: "28+ Scheduled Trucks / Day",
    primaryCorridors: ["Bengaluru → Chennai (NH-48)", "Bengaluru → Mumbai (NH-48)", "Bengaluru → Hyderabad (NH-44)"],
    x: 158,
    y: 332,
  },
  {
    id: "chennai",
    name: "Chennai Port Gateway",
    state: "Tamil Nadu",
    role: "East Coast Maritime & Auto Linehaul Hub",
    description: "Direct port drayage from Chennai and Ennore ports; serving Oragadam and Sriperumbudur automotive manufacturing clusters.",
    dockBays: "22 Dedicated Port Bays",
    dailyDepartures: "26+ Scheduled Trucks / Day",
    primaryCorridors: ["Chennai → Bengaluru Expressway", "Chennai → Hyderabad (NH-16)", "Chennai → Mumbai Linehaul"],
    x: 192,
    y: 334,
  },
  {
    id: "kolkata",
    name: "Kolkata Eastern Hub",
    state: "West Bengal",
    role: "Eastern Industrial & Mining Gateway",
    description: "NH-16 hub facilitating heavy machinery and steel movement between West Bengal, Odisha, Jharkhand, and North-East transit points.",
    dockBays: "16 Heavy Equipment Bays",
    dailyDepartures: "20+ Scheduled Trucks / Day",
    primaryCorridors: ["Kolkata → Delhi (NH-19)", "Kolkata → Chennai (NH-16)", "Kolkata → Patna/Ranchi"],
    x: 256,
    y: 215,
  },
  {
    id: "hyderabad",
    name: "Hyderabad Central South Hub",
    state: "Telangana",
    role: "Pharma City & Central Corridor Junction",
    description: "Crossroads of North-South corridor, connecting major genome valley pharmaceutical facilities with central Indian markets.",
    dockBays: "18 Temperature-Controlled Docks",
    dailyDepartures: "22+ Scheduled Trucks / Day",
    primaryCorridors: ["Hyderabad → Bengaluru (NH-44)", "Hyderabad → Delhi (NH-44)", "Hyderabad → Mumbai (NH-65)"],
    x: 168,
    y: 282,
  },
];

// Corridor lookup matrix
interface CorridorInfo {
  distanceKm: number;
  transitHours: string;
  highway: string;
  departuresPerDay: string;
}

const corridorMatrix: Record<string, CorridorInfo> = {
  "mumbai-delhi": { distanceKm: 1420, transitHours: "40 - 48 Hours", highway: "Western Dedicated Corridor / NH-48", departuresPerDay: "6 Daily Express Runs" },
  "delhi-mumbai": { distanceKm: 1420, transitHours: "40 - 48 Hours", highway: "Western Dedicated Corridor / NH-48", departuresPerDay: "6 Daily Express Runs" },
  "mumbai-bengaluru": { distanceKm: 985, transitHours: "28 - 34 Hours", highway: "NH-48 via Pune & Belagavi", departuresPerDay: "4 Daily Runs" },
  "bengaluru-mumbai": { distanceKm: 985, transitHours: "28 - 34 Hours", highway: "NH-48 via Kolhapur & Pune", departuresPerDay: "4 Daily Runs" },
  "mumbai-ahmedabad": { distanceKm: 525, transitHours: "14 - 18 Hours", highway: "NH-48 Coastal Highway", departuresPerDay: "8 Daily Shuttle Runs" },
  "ahmedabad-mumbai": { distanceKm: 525, transitHours: "14 - 18 Hours", highway: "NH-48 Coastal Highway", departuresPerDay: "8 Daily Shuttle Runs" },
  "delhi-ahmedabad": { distanceKm: 935, transitHours: "24 - 28 Hours", highway: "NH-48 via Jaipur", departuresPerDay: "5 Daily Runs" },
  "ahmedabad-delhi": { distanceKm: 935, transitHours: "24 - 28 Hours", highway: "NH-48 via Jaipur", departuresPerDay: "5 Daily Runs" },
  "bengaluru-chennai": { distanceKm: 345, transitHours: "8 - 12 Hours", highway: "NH-48 Expressway", departuresPerDay: "6 Daily Runs" },
  "chennai-bengaluru": { distanceKm: 345, transitHours: "8 - 12 Hours", highway: "NH-48 Expressway", departuresPerDay: "6 Daily Runs" },
  "delhi-kolkata": { distanceKm: 1490, transitHours: "42 - 50 Hours", highway: "NH-19 Grand Trunk Corridor", departuresPerDay: "4 Daily Runs" },
  "kolkata-delhi": { distanceKm: 1490, transitHours: "42 - 50 Hours", highway: "NH-19 Grand Trunk Corridor", departuresPerDay: "4 Daily Runs" },
  "hyderabad-bengaluru": { distanceKm: 570, transitHours: "16 - 20 Hours", highway: "NH-44 North-South Linehaul", departuresPerDay: "4 Daily Runs" },
  "bengaluru-hyderabad": { distanceKm: 570, transitHours: "16 - 20 Hours", highway: "NH-44 North-South Linehaul", departuresPerDay: "4 Daily Runs" },
};

export default function NetworkClientView() {
  const [selectedHubId, setSelectedHubId] = useState<string>("mumbai");
  const [originCity, setOriginCity] = useState<string>("mumbai");
  const [destCity, setDestCity] = useState<string>("delhi");

  const currentHub = hubs.find((h) => h.id === selectedHubId) || hubs[0];

  const corridorKey = `${originCity}-${destCity}`;
  const corridorData: CorridorInfo =
    corridorMatrix[corridorKey] || {
      distanceKm: 1100,
      transitHours: "30 - 36 Hours (Estimated)",
      highway: "National Highway Inter-State Link",
      departuresPerDay: "Daily Linehaul Departures",
    };

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#171C2C] text-white pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">Network & Coverage</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              PAN-INDIA & MARITIME CONNECTIVITY
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              A Resilient Nationwide{" "}
              <span className="text-[#B6D94C]">Logistics Network</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Connecting 150+ industrial cities across India through primary staging hubs, dedicated highway freight corridors, and major port gateways. We ensure prompt dispatches with zero detour.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-sm md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Quote on Any Route
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all border border-white/20"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                Network Control: {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Transit Corridor Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1937A5] uppercase tracking-wider mb-1">
                <Navigation className="w-4 h-4 text-[#B6D94C]" />
                Linehaul Corridor Estimator
              </div>
              <h2
                className="text-xl sm:text-2xl font-extrabold text-[#171C2C]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Check Transit Time & Highway Distance
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
              Select origin and destination hubs to see standard linehaul parameters and departure frequencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            {/* Origin & Destination Selectors */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-[#171C2C] block mb-1.5 uppercase tracking-wider">
                  Origin Hub:
                </label>
                <select
                  value={originCity}
                  onChange={(e) => {
                    const val = e.target.value;
                    setOriginCity(val);
                    if (val === destCity) {
                      setDestCity(val === "mumbai" ? "delhi" : "mumbai");
                    }
                  }}
                  className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                >
                  {hubs.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.state})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#171C2C] block mb-1.5 uppercase tracking-wider">
                  Destination Hub:
                </label>
                <select
                  value={destCity}
                  onChange={(e) => setDestCity(e.target.value)}
                  className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                >
                  {hubs
                    .filter((h) => h.id !== originCity)
                    .map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name} ({h.state})
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* Corridor Result Card */}
            <div className="lg:col-span-7">
              <div className="bg-[#171C2C] text-white rounded-2xl p-6 border border-white/10 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <span className="text-xs text-[#B6D94C] font-bold uppercase tracking-wider">
                      Selected Freight Lane
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                      {hubs.find((h) => h.id === originCity)?.name} ➔ {hubs.find((h) => h.id === destCity)?.name}
                    </h3>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#1937A5] text-white font-medium">
                    Active Corridor
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-white/60 block">Distance</span>
                    <strong className="text-base text-[#B6D94C] mt-0.5 block">
                      ~{corridorData.distanceKm} km
                    </strong>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-white/60 block">Est. Transit</span>
                    <strong className="text-base text-white mt-0.5 block">
                      {corridorData.transitHours}
                    </strong>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-white/60 block">Departures</span>
                    <strong className="text-base text-white mt-0.5 block">
                      {corridorData.departuresPerDay}
                    </strong>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                    <span className="text-white/60 block">Tracking</span>
                    <strong className="text-base text-[#B6D94C] mt-0.5 block">
                      100% Live GPS
                    </strong>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-white/70">
                    <strong>Route Corridor:</strong> {corridorData.highway}
                  </span>
                  <Link
                    href={`/quote?origin=${originCity}&destination=${destCity}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-xs hover:brightness-95 transition-all shadow-sm"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Request Route Quote
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Hub & Facility Explorer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Hub list selector */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
                STRATEGIC HUBS
              </span>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#171C2C] mt-1 mb-2"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Regional Logistics Centers
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Click a hub below to inspect staging facilities, dock bays, and corridor departures.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              {hubs.map((hub) => (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHubId(hub.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    selectedHubId === hub.id
                      ? "bg-[#1937A5] text-white border-[#1937A5] shadow-md"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-[#EAF1FC]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        selectedHubId === hub.id
                          ? "bg-white text-[#1937A5]"
                          : "bg-[#EAF1FC] text-[#1937A5]"
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold">{hub.name}</h3>
                      <p
                        className={`text-xs ${
                          selectedHubId === hub.id ? "text-white/80" : "text-slate-500"
                        }`}
                      >
                        {hub.role}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 ${
                      selectedHubId === hub.id ? "text-[#B6D94C]" : "text-slate-400"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Detailed Selected Hub Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-md space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#1937A5] uppercase tracking-wider">
                      PRIMARY STAGING CENTER
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500 font-semibold">{currentHub.state}</span>
                  </div>
                  <h3
                    className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {currentHub.name}
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#EAF1FC] text-[#1937A5] flex items-center justify-center font-bold">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {currentHub.description}
              </p>

              {/* Hub Infrastructure Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#F8F5E6] border border-slate-200">
                  <span className="text-xs text-slate-500 font-medium">Facility Docks</span>
                  <p className="text-base font-bold text-[#171C2C] mt-1">{currentHub.dockBays}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#F8F5E6] border border-slate-200">
                  <span className="text-xs text-slate-500 font-medium">Daily Outbound Capacity</span>
                  <p className="text-base font-bold text-[#171C2C] mt-1">
                    {currentHub.dailyDepartures}
                  </p>
                </div>
              </div>

              {/* Primary Connected Corridors */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-[#171C2C] uppercase tracking-wider flex items-center gap-2">
                  <RouteIcon className="w-4 h-4 text-[#1937A5]" />
                  Direct Highway Corridors Handled
                </h4>
                <div className="space-y-2">
                  {currentHub.primaryCorridors.map((c) => (
                    <div
                      key={c}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#EAF1FC]/50 border border-[#1937A5]/10 text-xs sm:text-sm text-slate-700 font-semibold"
                    >
                      <span>{c}</span>
                      <span className="text-xs text-[#1937A5] font-bold">Direct Linehaul</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <Link
                  href={`/quote?hub=${currentHub.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1937A5] text-white font-bold text-xs sm:text-sm hover:bg-[#0D2858] transition-colors"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Book Outbound from {currentHub.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-semibold text-slate-600 hover:text-[#1937A5]"
                >
                  View Branch Contact Info →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Maritime Port Connectivity */}
      <section className="py-16 bg-[#171C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase">
              GLOBAL TRADE CONNECTIONS
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Major Maritime Port Gateways
            </h2>
            <p className="text-white/70 text-sm sm:text-base mt-2">
              Dedicated container skeletal chassis trailers connecting major Indian seaport terminals to inland dry ports (ICDs) and manufacturing SEZs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#B6D94C]/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1937A5] text-white flex items-center justify-center">
                <Ship className="w-6 h-6 text-[#B6D94C]" />
              </div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-manrope)" }}>
                JNPT / Nhava Sheva (Mumbai)
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Direct container drayage connecting Nhava Sheva terminals (GTI, NSICT, BMCT) to Pune, Nashik, Aurangabad, and the Western Industrial Corridor.
              </p>
              <div className="pt-2 border-t border-white/10 text-xs text-[#B6D94C] font-semibold">
                Daily Terminal Gate-In Tokens Handled
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#B6D94C]/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1937A5] text-white flex items-center justify-center">
                <Ship className="w-6 h-6 text-[#B6D94C]" />
              </div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-manrope)" }}>
                Mundra & Kandla Ports (Gujarat)
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Seamless haulage connecting northern industrial manufacturing zones in Rajasthan, Haryana, and NCR directly to Gujarat&apos;s deep-water ports.
              </p>
              <div className="pt-2 border-t border-white/10 text-xs text-[#B6D94C] font-semibold">
                Dedicated 40ft High-Cube Skeletal Fleet
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#B6D94C]/40 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#1937A5] text-white flex items-center justify-center">
                <Ship className="w-6 h-6 text-[#B6D94C]" />
              </div>
              <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-manrope)" }}>
                Chennai & Ennore Ports
              </h3>
              <p className="text-xs text-white/70 leading-relaxed">
                East Coast maritime conduit serving the automotive belt (Hyundai, Renault-Nissan, Ford ecosystem) and electronics exports in Tamil Nadu.
              </p>
              <div className="pt-2 border-t border-white/10 text-xs text-[#B6D94C] font-semibold">
                Time-Windowed Customs Clearance Transit
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Network Final CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-[#1937A5] to-[#3159E8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ fontFamily: "var(--font-manrope)" }}>
              Need Reliable Linehaul Across Any Indian City?
            </h2>
            <p className="text-white/80 text-sm sm:text-base mt-1">
              Contact our network dispatch controllers to schedule regular route allocations.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/quote"
              className="px-6 py-3 rounded-full bg-[#B6D94C] text-[#171C2C] font-bold text-sm sm:text-base hover:brightness-95 transition-all shadow-md"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Request Route Rate
            </Link>
            <a
              href={siteConfig.phoneLink}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base transition-all border border-white/20"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
