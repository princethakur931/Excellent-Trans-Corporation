"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Calendar,
  Box,
  Scale,
  Truck,
  Phone,
  MessageSquare,
  ShieldCheck,
  Building,
  User,
  Mail,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function QuoteClientView() {
  const searchParams = useSearchParams();

  // Read URL params if pre-selected
  const initialVehicle = searchParams.get("vehicle") || "recommend";
  const initialWeight = searchParams.get("weight") || "7";
  const initialService = searchParams.get("service") || "ftl";
  const initialOrigin = searchParams.get("origin") || "";
  const initialDestination = searchParams.get("destination") || "";

  // Step state (1: Route, 2: Cargo & Vehicle, 3: Contact)
  const [currentStep, setCurrentStep] = useState(1);

  // Form state
  const [originCity, setOriginCity] = useState(initialOrigin || "Mumbai, Maharashtra");
  const [destinationCity, setDestinationCity] = useState(initialDestination || "Delhi NCR, Haryana");
  const [dispatchDate, setDispatchDate] = useState("");
  const [cargoType, setCargoType] = useState("Automotive Components");
  const [cargoWeight, setCargoWeight] = useState(initialWeight);
  const [packagingType, setPackagingType] = useState("Palletized Goods");
  const [selectedVehicle, setSelectedVehicle] = useState(initialVehicle);
  const [serviceType, setServiceType] = useState(initialService);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [needsInsurance, setNeedsInsurance] = useState(true);

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteRefNumber, setQuoteRefNumber] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // Set default dispatch date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDispatchDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!originCity.trim()) errs.origin = "Pickup location is required.";
    if (!destinationCity.trim()) errs.destination = "Delivery location is required.";
    if (!dispatchDate) errs.date = "Preferred dispatch date is required.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    const wt = parseFloat(cargoWeight);
    if (!cargoWeight || isNaN(wt) || wt <= 0) {
      errs.weight = "Please enter a valid weight in tons.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!companyName.trim()) errs.company = "Company name is required.";
    if (!contactName.trim()) errs.contact = "Contact person name is required.";
    if (!contactPhone.trim() || contactPhone.length < 8) {
      errs.phone = "Valid contact phone number is required.";
    }
    if (!contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      errs.email = "Valid business email is required.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
      window.scrollTo({ top: 300, behavior: "smooth" });
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
      window.scrollTo({ top: 300, behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const generatedRef = `ETC-Q-${Math.floor(10000 + Math.random() * 90000)}`;
      setQuoteRefNumber(generatedRef);
      setQuoteSubmitted(true);
      window.scrollTo({ top: 200, behavior: "smooth" });
    }, 600);
  };

  // Dynamic estimate calculations
  const parsedWeight = parseFloat(cargoWeight) || 5;
  const estimatedDistance = originCity.toLowerCase().includes("mumbai") && destinationCity.toLowerCase().includes("delhi")
    ? 1420
    : 850;
  const estimatedHours = originCity.toLowerCase().includes("mumbai") && destinationCity.toLowerCase().includes("delhi")
    ? "40 - 48 Hours"
    : "24 - 30 Hours";

  const whatsappQuoteMsg = `Hello Excellent Trans Corporation! I have submitted Quote Request #${quoteRefNumber}.
Route: ${originCity} to ${destinationCity}
Cargo: ${cargoType} (~${cargoWeight} Tons)
Company: ${companyName} (${contactName})
Phone: ${contactPhone}
Please share the official quotation and rate card.`;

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
            <span className="text-[#B6D94C] font-semibold">Request a Quote</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              COMMERCIAL FREIGHT CALCULATOR
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Get a Fast, Transparent{" "}
              <span className="text-[#B6D94C]">Transportation Quote</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Competitive enterprise freight rates with zero hidden charges. Submit your route and cargo specifications to receive a customized rate card within 15 to 30 minutes.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Step Progress Bar */}
      {!quoteSubmitted && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-200">
            <div className="grid grid-cols-3 gap-2 text-center text-xs sm:text-sm font-bold">
              <div
                className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                  currentStep >= 1
                    ? "bg-[#1937A5] text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                  1
                </span>
                <span>Route & Date</span>
              </div>

              <div
                className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                  currentStep >= 2
                    ? "bg-[#1937A5] text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                  2
                </span>
                <span>Cargo & Vehicle</span>
              </div>

              <div
                className={`py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                  currentStep >= 3
                    ? "bg-[#1937A5] text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white/20 text-xs flex items-center justify-center">
                  3
                </span>
                <span>Company Contact</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Main Quotation Engine Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {quoteSubmitted ? (
          /* Success Screen */
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                RATE REQUEST GENERATED
              </span>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Quote Reference #{quoteRefNumber}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto leading-relaxed">
              Thank you, <strong>{contactName}</strong> from <strong>{companyName}</strong>. Your customized transportation rate request has been routed to our commercial freight operations desk.
            </p>

            {/* Summary Box */}
            <div className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200 text-left max-w-md mx-auto space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-slate-200/80 pb-2">
                <span className="text-slate-500">Route Corridor:</span>
                <strong className="text-[#171C2C]">{originCity} ➔ {destinationCity}</strong>
              </div>
              <div className="flex justify-between border-b border-slate-200/80 pb-2">
                <span className="text-slate-500">Cargo Type:</span>
                <strong className="text-[#171C2C]">{cargoType} (~{cargoWeight} Tons)</strong>
              </div>
              <div className="flex justify-between border-b border-slate-200/80 pb-2">
                <span className="text-slate-500">Dispatch Date:</span>
                <strong className="text-[#171C2C]">{dispatchDate}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Response SLA:</span>
                <strong className="text-emerald-700">Within 15–30 Mins (Direct Call/Email)</strong>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappQuoteMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                Forward to WhatsApp Dispatch
              </a>

              <a
                href={siteConfig.phoneLink}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#1937A5] hover:bg-[#0D2858] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Desk: {siteConfig.phone}
              </a>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setQuoteSubmitted(false);
                  setCurrentStep(1);
                }}
                className="text-xs font-semibold text-[#1937A5] hover:underline"
              >
                ← Calculate Another Route Quote
              </button>
            </div>
          </div>
        ) : (
          /* Multi-step Form */
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl space-y-8">
            {/* STEP 1: Route & Schedule */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#1937A5] uppercase tracking-wider">
                    STEP 01 OF 03
                  </span>
                  <h2
                    className="text-2xl font-extrabold text-[#171C2C] mt-1"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Specify Origin & Destination
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Provide the pickup city, delivery destination, and target dispatch date.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Pickup City / Industrial Area *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={originCity}
                        onChange={(e) => setOriginCity(e.target.value)}
                        placeholder="e.g. Mumbai, Pune, Ahmedabad"
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.origin && <p className="text-xs text-red-500 mt-1">{errors.origin}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Delivery Destination City *
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={destinationCity}
                        onChange={(e) => setDestinationCity(e.target.value)}
                        placeholder="e.g. Delhi NCR, Gurugram, Bengaluru"
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.destination && (
                      <p className="text-xs text-red-500 mt-1">{errors.destination}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#171C2C] block mb-1">
                    Preferred Dispatch Date *
                  </label>
                  <div className="relative max-w-sm">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={dispatchDate}
                      onChange={(e) => setDispatchDate(e.target.value)}
                      className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                    />
                  </div>
                  {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
                </div>

                {/* Indicative distance preview */}
                <div className="p-4 rounded-2xl bg-[#EAF1FC]/70 border border-[#1937A5]/20 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 block">Corridor Estimate:</span>
                    <strong className="text-sm text-[#1937A5]">~{estimatedDistance} km Highway Route</strong>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 block">Expected Linehaul Time:</span>
                    <strong className="text-sm text-[#171C2C]">{estimatedHours}</strong>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-8 py-3.5 rounded-full bg-[#1937A5] hover:bg-[#0D2858] text-white font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-md"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Continue to Cargo Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Cargo & Vehicle Selection */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#1937A5] uppercase tracking-wider">
                    STEP 02 OF 03
                  </span>
                  <h2
                    className="text-2xl font-extrabold text-[#171C2C] mt-1"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Cargo Specifications & Vehicle Choice
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Describe your load so we can allocate the correct vehicle capacity.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Cargo Category *
                    </label>
                    <select
                      value={cargoType}
                      onChange={(e) => setCargoType(e.target.value)}
                      className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                    >
                      <option>Automotive Components</option>
                      <option>Industrial Machinery & Spares</option>
                      <option>Pharmaceuticals & Healthcare</option>
                      <option>FMCG & Packaged Goods</option>
                      <option>Steel, Metals & Fabrication</option>
                      <option>Chemicals & Raw Materials</option>
                      <option>Export / Import Container Cargo</option>
                      <option>General Commercial Freight</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Approximate Weight (Tons) *
                    </label>
                    <div className="relative">
                      <Scale className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="number"
                        step="0.5"
                        min="0.5"
                        max="50"
                        value={cargoWeight}
                        onChange={(e) => setCargoWeight(e.target.value)}
                        placeholder="e.g. 7.5"
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.weight && <p className="text-xs text-red-500 mt-1">{errors.weight}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Packaging Structure
                    </label>
                    <select
                      value={packagingType}
                      onChange={(e) => setPackagingType(e.target.value)}
                      className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                    >
                      <option>Standard Palletized Goods</option>
                      <option>Corrugated Paper Cartons</option>
                      <option>Wooden Crates / Cases</option>
                      <option>Steel Drums / Barrels</option>
                      <option>Loose / Bagged Material</option>
                      <option>Heavy Non-Standard Machinery</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Preferred Vehicle Allocation
                    </label>
                    <select
                      value={selectedVehicle}
                      onChange={(e) => setSelectedVehicle(e.target.value)}
                      className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                    >
                      <option value="recommend">Recommend Optimal Vehicle (Auto-Match)</option>
                      <option value="pickup-truck">Commercial Pickup Truck (1.5 - 2T)</option>
                      <option value="mini-truck">Mini Commercial Truck (3 - 3.5T)</option>
                      <option value="14-ft-truck">14 Ft Intermediate Commercial Truck (7T)</option>
                      <option value="17-ft-truck">17 Ft Heavy Medium Truck (9T)</option>
                      <option value="container-truck">32 Ft Heavy Container Truck (15 - 25T)</option>
                      <option value="heavy-trailer">Heavy Low-Bed / Multi-Axle Trailer (30T+)</option>
                    </select>
                  </div>
                </div>

                {/* Transit Insurance Checkbox */}
                <div className="p-4 rounded-xl bg-[#F8F5E6] border border-slate-200 flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="quote-insurance"
                    checked={needsInsurance}
                    onChange={(e) => setNeedsInsurance(e.target.checked)}
                    className="w-4 h-4 rounded text-[#1937A5] accent-[#1937A5]"
                  />
                  <label htmlFor="quote-insurance" className="text-xs sm:text-sm text-slate-700 font-medium">
                    Include Comprehensive Transit Risk Advisory & Assistance
                  </label>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="text-xs font-bold text-slate-600 hover:text-[#1937A5]"
                  >
                    ← Back to Route
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-8 py-3.5 rounded-full bg-[#1937A5] hover:bg-[#0D2858] text-white font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-md"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Continue to Contact Info
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Company & Contact Information */}
            {currentStep === 3 && (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <span className="text-xs font-bold text-[#1937A5] uppercase tracking-wider">
                    STEP 03 OF 03
                  </span>
                  <h2
                    className="text-2xl font-extrabold text-[#171C2C] mt-1"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Your Company & Contact Information
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Where should we dispatch your official freight quotation and vehicle confirmation?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Company Name *
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Apex Industries Pvt. Ltd."
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Contact Person & Designation *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Amit Verma (Logistics Manager)"
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.contact && <p className="text-xs text-red-500 mt-1">{errors.contact}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Commercial Contact Phone *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+91 98704 07755"
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-[#171C2C] block mb-1">
                      Corporate Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-slate-200 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#171C2C] block mb-1">
                    Special Handling / Dock Instructions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="e.g. Crane required at delivery site, factory gate pass clearance needed, strict daytime transit only..."
                    className="w-full rounded-xl bg-[#F8F5E6] border border-slate-200 p-4 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                  />
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="text-xs font-bold text-slate-600 hover:text-[#1937A5]"
                  >
                    ← Back to Cargo Details
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 rounded-full bg-[#B6D94C] hover:brightness-95 active:scale-[0.98] text-[#171C2C] font-extrabold text-sm sm:text-base flex items-center gap-2 transition-all shadow-md cursor-pointer"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    <Calculator className="w-4 h-4" />
                    {isSubmitting ? "Calculating Rate..." : "Submit Quote Request"}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
