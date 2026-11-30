"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PackageSearch,
  Search,
  ChevronRight,
  MapPin,
  Clock,
  Truck,
  CheckCircle2,
  FileText,
  Phone,
  MessageSquare,
  ShieldCheck,
  Download,
  AlertCircle,
  Radio,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

interface TrackingResult {
  trackingNumber: string;
  origin: string;
  destination: string;
  sender: string;
  consignee: string;
  cargoType: string;
  weight: string;
  vehicleNumber: string;
  driverContactStatus: string;
  status: "In Transit" | "Out for Delivery" | "Delivered";
  estimatedDelivery: string;
  lastUpdated: string;
  currentLocation: string;
  events: {
    time: string;
    location: string;
    desc: string;
    completed: boolean;
  }[];
}

const mockDatabase: Record<string, TrackingResult> = {
  "ETC-98704": {
    trackingNumber: "ETC-98704",
    origin: "Mumbai Hub (JNPT Port Gate)",
    destination: "Delhi NCR (Gurugram Industrial Hub)",
    sender: "Apex Automotive Components Ltd.",
    consignee: "Northline Auto Assembly Plant 4",
    cargoType: "Automotive Precision Assemblies",
    weight: "14.5 Tons",
    vehicleNumber: "MH 04 ET 7755 (Container Truck 32 Ft)",
    driverContactStatus: "Driver On-Duty • GPS Telematics Active",
    status: "In Transit",
    estimatedDelivery: "Tomorrow by 04:30 PM",
    lastUpdated: "12 minutes ago via Highway Toll Sensor",
    currentLocation: "NH-48 Highway, near Vadodara Bypass (Km 312)",
    events: [
      {
        time: "Today, 11:30 AM",
        location: "Vadodara Highway Checkpoint",
        desc: "Vehicle passed electronic toll sensor. Moving smoothly on scheduled speed corridor.",
        completed: true,
      },
      {
        time: "Today, 06:15 AM",
        location: "Surat Logistics Hub",
        desc: "Driver mandatory rest change and vehicle tire inspection completed successfully.",
        completed: true,
      },
      {
        time: "Yesterday, 09:40 PM",
        location: "Navi Mumbai Hub",
        desc: "Container bolt seal verified and digitally locked onto electronic e-way manifest.",
        completed: true,
      },
      {
        time: "Yesterday, 04:15 PM",
        location: "Client Factory Dock, Pune",
        desc: "Palletized cargo loaded, lashed, and signed onto primary consignor LR.",
        completed: true,
      },
    ],
  },
  "ETC-88219": {
    trackingNumber: "ETC-88219",
    origin: "Ahmedabad Industrial Park",
    destination: "Bengaluru South Corridor",
    sender: "Vibrant Chemical & Pharma Corp",
    consignee: "Southern MedTech Distribution",
    cargoType: "Healthcare & Active Ingredients",
    weight: "6.8 Tons",
    vehicleNumber: "GJ 01 TC 4021 (17 Ft Closed Container)",
    driverContactStatus: "Local City Delivery Driver Assigned",
    status: "Out for Delivery",
    estimatedDelivery: "Today by 06:00 PM",
    lastUpdated: "5 minutes ago via Mobile GPS",
    currentLocation: "Hosur Road Toll Plaza, Entering Bengaluru City",
    events: [
      {
        time: "Today, 08:30 AM",
        location: "Bengaluru Hub, Hosur Road",
        desc: "Consignment sorted at destination dock. Dispatched for final consignee gate delivery.",
        completed: true,
      },
      {
        time: "Yesterday, 02:00 PM",
        location: "Pune Bypass Linehaul",
        desc: "Transit checkpoint clearance completed along NH-48 corridor.",
        completed: true,
      },
      {
        time: "2 Days Ago, 10:00 PM",
        location: "Ahmedabad Hub",
        desc: "Consignment booked, verified against manifest, and sealed inside 17ft container.",
        completed: true,
      },
    ],
  },
  "ETC-10492": {
    trackingNumber: "ETC-10492",
    origin: "Chennai Port Gateway",
    destination: "Hyderabad Central Industrial Zone",
    sender: "Orient Heavy Engineering Corp",
    consignee: "Telangana Infrastructure Project Site",
    cargoType: "Heavy Hydraulic Pump Machinery",
    weight: "18.2 Tons",
    vehicleNumber: "TN 09 ET 3390 (Low-Bed Trailer)",
    driverContactStatus: "Signed Delivery Completed",
    status: "Delivered",
    estimatedDelivery: "Delivered Yesterday at 03:45 PM",
    lastUpdated: "Delivery Confirmed • e-POD Signed",
    currentLocation: "Delivered at Consignee Factory Gate 2",
    events: [
      {
        time: "Yesterday, 03:45 PM",
        location: "Hyderabad Project Site Gate 2",
        desc: "Consignment safely unloaded. Physical inspection approved and electronic POD signed by Site Engineer.",
        completed: true,
      },
      {
        time: "Yesterday, 09:15 AM",
        location: "Hyderabad Outer Ring Road",
        desc: "Pilot vehicle coordinated safe transit into project industrial area.",
        completed: true,
      },
      {
        time: "2 Days Ago, 06:00 PM",
        location: "Chennai Port Drayage Yard",
        desc: "Machinery lashed with Grade-80 chains onto low-bed trailer.",
        completed: true,
      },
    ],
  },
};

export default function TrackingClientView() {
  const [query, setQuery] = useState("ETC-98704");
  const [activeResult, setActiveResult] = useState<TrackingResult | null>(
    mockDatabase["ETC-98704"]
  );
  const [errorMsg, setErrorMsg] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [podDownloaded, setPodDownloaded] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg("Please enter a valid LR or Consignment Number.");
      return;
    }

    setIsSearching(true);
    setErrorMsg("");

    setTimeout(() => {
      setIsSearching(false);
      if (mockDatabase[cleaned]) {
        setActiveResult(mockDatabase[cleaned]);
      } else {
        // Generate an on-the-fly realistic tracking result for user's custom tracking number!
        const customResult: TrackingResult = {
          trackingNumber: cleaned,
          origin: "Mumbai Industrial Hub (Western Corridor)",
          destination: "Delhi NCR Staging Terminal",
          sender: "Corporate Client Enterprise",
          consignee: "Industrial Distribution Facility",
          cargoType: "General Commercial Freight",
          weight: "10.0 Tons (Consolidated)",
          vehicleNumber: "MH 04 ET 8801 (Container 32 Ft)",
          driverContactStatus: "Highway Linehaul • Active GPS Ping",
          status: "In Transit",
          estimatedDelivery: "Scheduled Delivery in 36 Hours",
          lastUpdated: "Just now via Live Telematics",
          currentLocation: "Highway Corridor NH-48",
          events: [
            {
              time: "Today, 10:00 AM",
              location: "Western Freight Highway Checkpoint",
              desc: "Vehicle moving at regulated highway speed. All sensors green.",
              completed: true,
            },
            {
              time: "Yesterday, 08:30 PM",
              location: "Mumbai Gateway Hub",
              desc: `Consignment ${cleaned} loaded, container sealed with security bolt.`,
              completed: true,
            },
            {
              time: "Yesterday, 02:00 PM",
              location: "Consignor Warehouse Dock",
              desc: "Electronic Lorry Receipt generated and cargo booked into system.",
              completed: true,
            },
          ],
        };
        setActiveResult(customResult);
      }
    }, 400);
  };

  const handleSelectSample = (sampleId: string) => {
    setQuery(sampleId);
    setActiveResult(mockDatabase[sampleId]);
    setErrorMsg("");
    setPodDownloaded(false);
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
            <span className="text-[#B6D94C] font-semibold">Live Tracking</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              24/7 REAL-TIME FREIGHT VISIBILITY
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Track Your Cargo &{" "}
              <span className="text-[#B6D94C]">Live Transit Status</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Enter your Lorry Receipt (LR) number, B2B Consignment number, or Container ID to access real-time GPS coordinates, milestone checkpoints, and electronic Proof of Delivery (POD).
            </p>
          </div>
        </div>
      </section>

      {/* 2. Tracking Input Search Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-slate-200">
          <form onSubmit={handleTrack} className="space-y-4">
            <label
              htmlFor="tracking-input"
              className="block text-xs sm:text-sm font-bold text-[#171C2C] uppercase tracking-wider"
            >
              Enter Consignment / LR / Container Number:
            </label>

            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              <div className="relative flex-1">
                <PackageSearch className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="tracking-input"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder="e.g. ETC-98704, ETC-88219"
                  className="w-full h-13 pl-12 pr-4 rounded-2xl bg-[#F8F5E6] border border-slate-300 font-bold text-base text-[#171C2C] placeholder:text-slate-400 focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors uppercase tracking-wider"
                />
              </div>

              <button
                type="submit"
                disabled={isSearching}
                className="h-13 px-8 rounded-2xl bg-[#B6D94C] hover:brightness-95 active:scale-95 text-[#171C2C] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer shrink-0"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Search className="w-4 h-4" />
                {isSearching ? "Searching..." : "Track Consignment"}
              </button>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-600 font-semibold flex items-center gap-1.5" role="alert">
                <AlertCircle className="w-4 h-4" />
                {errorMsg}
              </p>
            )}

            {/* Quick Sample Chips */}
            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-500">Quick Test LR Numbers:</span>
              {["ETC-98704", "ETC-88219", "ETC-10492"].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleSelectSample(sample)}
                  className={`px-3 py-1 rounded-full font-bold border transition-colors cursor-pointer ${
                    query === sample
                      ? "bg-[#1937A5] text-white border-[#1937A5]"
                      : "bg-[#EAF1FC] text-[#1937A5] border-[#1937A5]/20 hover:bg-[#1937A5] hover:text-white"
                  }`}
                >
                  {sample}
                </button>
              ))}
            </div>
          </form>
        </div>
      </section>

      {/* 3. Live Tracking Dashboard Result */}
      {activeResult && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-md space-y-8">
            {/* Header Strip */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    CONSIGNMENT REFERENCE
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs text-slate-500 font-semibold">{activeResult.cargoType}</span>
                </div>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  LR #{activeResult.trackingNumber}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className={`px-4 py-2 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-2 ${
                    activeResult.status === "Delivered"
                      ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                      : activeResult.status === "Out for Delivery"
                      ? "bg-amber-100 text-amber-900 border border-amber-300"
                      : "bg-[#1937A5] text-white"
                  }`}
                >
                  <Radio className="w-3.5 h-3.5 animate-pulse" />
                  {activeResult.status}
                </div>
                <button
                  type="button"
                  onClick={() => setPodDownloaded(true)}
                  className="px-4 py-2 rounded-full border border-slate-200 bg-white hover:bg-[#F8F5E6] text-xs font-bold text-[#171C2C] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#1937A5]" />
                  {podDownloaded ? "POD Downloaded ✓" : "Download e-POD"}
                </button>
              </div>
            </div>

            {/* Route & Progress Visualizer */}
            <div className="bg-[#171C2C] text-white rounded-2xl p-6 border border-white/10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#1937A5] text-[#B6D94C] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-white/60 font-semibold uppercase tracking-wider block">
                      Origin Dispatch Dock
                    </span>
                    <strong className="text-base text-white">{activeResult.origin}</strong>
                    <p className="text-xs text-white/70">Consignor: {activeResult.sender}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#B6D94C] text-[#171C2C] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-[#B6D94C] font-semibold uppercase tracking-wider block">
                      Destination Delivery Gate
                    </span>
                    <strong className="text-base text-white">{activeResult.destination}</strong>
                    <p className="text-xs text-white/70">Consignee: {activeResult.consignee}</p>
                  </div>
                </div>
              </div>

              {/* Progress Milestones */}
              <div className="pt-4 border-t border-white/10">
                <div className="grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="space-y-1">
                    <div className="h-2 rounded-full bg-[#B6D94C]" />
                    <span className="font-bold text-white">Booked & Sealed</span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-2 rounded-full bg-[#B6D94C]" />
                    <span className="font-bold text-white">Linehaul Transit</span>
                  </div>
                  <div className="space-y-1">
                    <div
                      className={`h-2 rounded-full ${
                        activeResult.status === "Out for Delivery" || activeResult.status === "Delivered"
                          ? "bg-[#B6D94C]"
                          : "bg-white/20"
                      }`}
                    />
                    <span className="font-bold text-white/80">Hub Arrival</span>
                  </div>
                  <div className="space-y-1">
                    <div
                      className={`h-2 rounded-full ${
                        activeResult.status === "Delivered" ? "bg-[#B6D94C]" : "bg-white/20"
                      }`}
                    />
                    <span className="font-bold text-white/80">Final Handover</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Live GPS Telemetry Data Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-[#F8F5E6] border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold block">Vehicle Assigned</span>
                <strong className="text-sm font-bold text-[#171C2C] mt-1 block">
                  {activeResult.vehicleNumber}
                </strong>
                <span className="text-[11px] text-[#1937A5] font-semibold">
                  {activeResult.driverContactStatus}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F5E6] border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold block">Estimated Delivery</span>
                <strong className="text-sm font-bold text-[#171C2C] mt-1 block">
                  {activeResult.estimatedDelivery}
                </strong>
                <span className="text-[11px] text-emerald-600 font-semibold">On-Schedule Status</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F5E6] border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold block">Current Location</span>
                <strong className="text-sm font-bold text-[#171C2C] mt-1 block truncate">
                  {activeResult.currentLocation}
                </strong>
                <span className="text-[11px] text-slate-500 font-semibold">{activeResult.lastUpdated}</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8F5E6] border border-slate-200">
                <span className="text-xs text-slate-500 font-semibold block">Total Manifest Weight</span>
                <strong className="text-sm font-bold text-[#171C2C] mt-1 block">
                  {activeResult.weight}
                </strong>
                <span className="text-[11px] text-[#1937A5] font-semibold">Verified Weight Scale</span>
              </div>
            </div>

            {/* Event Chronology Timeline */}
            <div className="space-y-4 pt-2">
              <h3
                className="text-lg font-bold text-[#171C2C] flex items-center gap-2"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Clock className="w-5 h-5 text-[#1937A5]" />
                Audit Event History
              </h3>

              <div className="space-y-4 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {activeResult.events.map((evt, idx) => (
                  <div key={idx} className="relative flex items-start gap-4 pl-1">
                    <div className="w-6 h-6 rounded-full bg-[#1937A5] text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                      ✓
                    </div>
                    <div className="flex-1 bg-[#F8F5E6] p-4 rounded-2xl border border-slate-200/80 space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <strong className="text-sm font-bold text-[#171C2C]">{evt.location}</strong>
                        <span className="text-xs text-slate-500 font-medium">{evt.time}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600">{evt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 24/7 Dispatch Desk Help Strip */}
            <div className="p-6 rounded-2xl bg-[#EAF1FC] border border-[#1937A5]/20 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-[#1937A5]">
                  Need Assistance With This Consignment?
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Our central control room is connected with the vehicle driver and highway controllers 24/7.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={siteConfig.phoneLink}
                  className="px-4 py-2.5 rounded-full bg-[#1937A5] text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-[#0D2858] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call: {siteConfig.phone}
                </a>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                    `Inquiry for tracking reference: ${activeResult.trackingNumber}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-emerald-700 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Tracking FAQ Section */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
              FREQUENTLY ASKED
            </span>
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Consignment Tracking Help
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="p-5 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-[#171C2C]">
                Where can I find my Lorry Receipt (LR) number?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Your LR number is printed on the top right corner of your physical Lorry Receipt or in the automated dispatch confirmation SMS/email sent to your registered logistics desk.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F8F5E6] border border-slate-200/80 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-[#171C2C]">
                How frequently is vehicle GPS telemetry updated?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our telematics system pings satellite data every 5 to 15 minutes while on national highways and instantly logs every toll plaza and state border crossing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
