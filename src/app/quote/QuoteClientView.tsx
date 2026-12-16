"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calculator,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Calendar,
  Scale,
  Truck,
  Phone,
  MessageSquare,
  ShieldCheck,
  Building,
  User,
  Mail,
  Clock,
  Radio,
  Sparkles,
  Check,
  Boxes,
  Factory,
  Globe2,
  Route,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const serviceModes = [
  { id: "ftl", label: "Full Truck (FTL)", icon: Truck },
  { id: "ptl", label: "Part Load (PTL)", icon: Boxes },
  { id: "industrial", label: "Industrial / ODC", icon: Factory },
  { id: "domestic", label: "Domestic Linehaul", icon: Route },
  { id: "international", label: "Port Container", icon: Globe2 },
] as const;

const popularCorridors = [
  { origin: "Mumbai, Maharashtra", destination: "Delhi NCR, Haryana" },
  { origin: "Pune, Maharashtra", destination: "Bengaluru, Karnataka" },
  { origin: "Ahmedabad, Gujarat", destination: "Chennai, Tamil Nadu" },
  { origin: "JNPT Port, Navi Mumbai", destination: "Pune, Maharashtra" },
];

const heroMetrics = [
  { value: "15m", label: "Rate Response", icon: Clock },
  { value: "Zero", label: "Hidden Charges", icon: ShieldCheck },
  { value: "100%", label: "GPS & e-POD", icon: Radio },
  { value: "24/7", label: "Dispatch Desk", icon: Phone },
];

const stepsMeta = [
  { num: 1, title: "Route & Date", short: "Route" },
  { num: 2, title: "Cargo & Fleet", short: "Cargo" },
  { num: 3, title: "Contact & Submit", short: "Contact" },
];

function getTomorrowDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

export default function QuoteClientView() {
  const searchParams = useSearchParams();

  const initialVehicle = searchParams.get("vehicle") || "recommend";
  const initialWeight = searchParams.get("weight") || "7";
  const initialService = searchParams.get("service") || "ftl";
  const initialOrigin = searchParams.get("origin") || "";
  const initialDestination = searchParams.get("destination") || "";

  const [currentStep, setCurrentStep] = useState(1);

  const [originCity, setOriginCity] = useState(
    initialOrigin || "Mumbai, Maharashtra"
  );
  const [destinationCity, setDestinationCity] = useState(
    initialDestination || "Delhi NCR, Haryana"
  );
  const [dispatchDate, setDispatchDate] = useState<string>(getTomorrowDate);
  const [cargoType, setCargoType] = useState("Automotive Components");
  const [cargoWeight, setCargoWeight] = useState(initialWeight);
  const [packagingType, setPackagingType] = useState(
    "Standard Palletized Goods"
  );
  const [selectedVehicle, setSelectedVehicle] = useState(initialVehicle);
  const [serviceType, setServiceType] = useState(initialService);
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [needsInsurance, setNeedsInsurance] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteRefNumber, setQuoteRefNumber] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!originCity.trim()) errs.origin = "Pickup location is required.";
    if (!destinationCity.trim())
      errs.destination = "Delivery location is required.";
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
    if (
      !contactEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)
    ) {
      errs.email = "Valid business email is required.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && validateStep2()) {
      setCurrentStep(3);
    }
  };

  const handleStepClick = (targetStep: number) => {
    if (targetStep < currentStep) {
      setErrors({});
      setCurrentStep(targetStep);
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
      window.scrollTo({ top: 180, behavior: "smooth" });
    }, 600);
  };

  // Corridor estimate preview
  const isMumbaiDelhi =
    originCity.toLowerCase().includes("mumbai") &&
    destinationCity.toLowerCase().includes("delhi");
  const isJnptPune =
    originCity.toLowerCase().includes("jnpt") &&
    destinationCity.toLowerCase().includes("pune");

  const estimatedDistance = isMumbaiDelhi ? 1420 : isJnptPune ? 145 : 860;
  const estimatedHours = isMumbaiDelhi
    ? "40–48 Hours"
    : isJnptPune
      ? "4–6 Hours"
      : "24–30 Hours";

  const activeModeLabel =
    serviceModes.find((m) => m.id === serviceType)?.label || "Full Truck (FTL)";

  const whatsappQuoteMsg = `Hello Excellent Trans Corporation! I have submitted Quote Request #${quoteRefNumber}.
Service: ${activeModeLabel}
Route: ${originCity} to ${destinationCity}
Cargo: ${cargoType} (~${cargoWeight} Tons)
Company: ${companyName} (${contactName})
Phone: ${contactPhone}
Please share the official quotation and rate card.`;

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Premium Dark Navy Hero */}
      <section className="relative bg-[#071329] text-white min-h-[calc(100svh-8rem)] md:min-h-0 flex flex-col pt-5 pb-6 md:block md:pt-14 md:pb-20 overflow-hidden border-b border-white/10">
        {/* Mobile Background: Framed at bottom so both Tata highway trucks stay visible below text */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[66vw] min-h-[240px] max-h-[320px] pointer-events-none select-none"
        >
          <Image
            src="/images/quote-hero-tata-v2.jpg"
            alt="Two commercial Tata cargo trucks transporting freight on an Indian highway"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[54%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071329] via-[#071329]/85 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#071329]/60 to-transparent" />
        </div>

        {/* Desktop Background */}
        <Image
          src="/images/quote-hero-tata-v2.jpg"
          alt="Two commercial Tata cargo trucks transporting freight on an Indian highway"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hidden md:block object-cover object-[65%_center] select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#071329]/95 via-[#071329]/80 via-50% to-[#071329]/20 pointer-events-none"
        />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col md:block">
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
            <span className="text-[#B6D94C] font-semibold">
              Request a Quote
            </span>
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
              INSTANT FREIGHT CALCULATOR
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-2.5 md:mb-4"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Get a Fast, Transparent{" "}
              <span className="text-[#B6D94C]">Freight Quote</span>
            </h1>
            <p className="text-sm sm:text-base text-blue-100/80 leading-relaxed max-w-xl">
              Share your route and cargo load—receive custom B2B freight rates within 15–30 minutes with zero hidden charges.
            </p>

            <div className="mt-4 md:mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#quote-form"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#B6D94C] text-[#071329] font-bold text-xs sm:text-sm px-3 sm:px-6 py-2.5 sm:py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Calculate Rate
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </a>
              <a
                href={siteConfig.phoneLink}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#071329]/60 hover:bg-[#071329]/80 backdrop-blur-sm text-white font-semibold text-xs sm:text-sm px-3 sm:px-5 py-2.5 sm:py-3 rounded-full transition-all border border-white/25 whitespace-nowrap"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B6D94C] shrink-0" />
                {siteConfig.phone}
              </a>
            </div>
          </motion.div>

          {/* Compact Single-Row Trust Strip */}
          <div className="mt-4 md:mt-10 grid grid-cols-4 gap-1.5 sm:gap-3.5 max-w-4xl">
            {heroMetrics.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.14 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0B1B38]/85 via-[#071329]/75 to-[#112A58]/75 backdrop-blur-md border border-white/15 hover:border-[#B6D94C]/55 ring-1 ring-inset ring-white/10 px-2 py-2 sm:px-4 sm:py-3.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(182,217,76,0.25)] transition-[border-color,box-shadow] duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-[#B6D94C] to-[#3159E8] transition-all duration-300"
                  />
                  <div className="flex items-center justify-between gap-1 relative z-10">
                    <p
                      className="text-[13px] min-[390px]:text-[15px] sm:text-2xl font-extrabold text-[#B6D94C] leading-none"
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

      {/* 2. Main Workspace: Stepper + Form + Live Summary */}
      <section
        id="quote-form"
        className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
      >
        {quoteSubmitted ? (
          /* Success Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#171C2C]/10 shadow-xl text-center space-y-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#EAF1FC] border border-[#1937A5]/15 text-[#1937A5] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9 text-[#6F8E16]" />
            </div>

            <div>
              <span className="text-[11px] font-bold text-[#6F8E16] uppercase tracking-[0.18em] block mb-1">
                RATE REQUEST GENERATED
              </span>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-[#171C2C]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Reference #{quoteRefNumber}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5568] max-w-md mx-auto mt-2 leading-relaxed">
                Thank you, <strong className="text-[#171C2C]">{contactName}</strong> ({companyName}). Our dispatch desk is preparing your commercial rate card.
              </p>
            </div>

            {/* Summary Box */}
            <div className="p-5 rounded-2xl bg-[#F8F5E6] border border-[#171C2C]/10 text-left space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between gap-3 border-b border-[#171C2C]/10 pb-2">
                <span className="text-[#697586]">Service Mode</span>
                <strong className="text-[#1937A5]">{activeModeLabel}</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#171C2C]/10 pb-2">
                <span className="text-[#697586]">Corridor</span>
                <strong className="text-[#171C2C] text-right">
                  {originCity} → {destinationCity}
                </strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#171C2C]/10 pb-2">
                <span className="text-[#697586]">Cargo & Weight</span>
                <strong className="text-[#171C2C] text-right">
                  {cargoType} (~{cargoWeight}T)
                </strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#171C2C]/10 pb-2">
                <span className="text-[#697586]">Dispatch Date</span>
                <strong className="text-[#171C2C]">{dispatchDate}</strong>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-[#697586]">Response SLA</span>
                <strong className="text-[#6F8E16]">Within 15–30 Mins</strong>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(whatsappQuoteMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#B6D94C] hover:brightness-95 text-[#071329] font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <MessageSquare className="w-4 h-4" />
                Send via WhatsApp
              </a>

              <a
                href={siteConfig.phoneLink}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#1937A5] hover:bg-[#0D2858] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 text-[#B6D94C]" />
                Call Dispatch Desk
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setQuoteSubmitted(false);
                setCurrentStep(1);
              }}
              className="text-xs font-bold text-[#1937A5] hover:underline cursor-pointer pt-1"
            >
              ← Calculate Another Route Quote
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Main Form Card */}
            <div className="lg:col-span-7 space-y-5">
              {/* Interactive Step Progress Bar */}
              <div className="bg-white rounded-2xl p-2.5 sm:p-3 border border-[#171C2C]/10 shadow-sm">
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                  {stepsMeta.map((step) => {
                    const isActive = currentStep === step.num;
                    const isDone = currentStep > step.num;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        onClick={() => handleStepClick(step.num)}
                        disabled={step.num > currentStep}
                        className={`relative py-2.5 px-2 sm:px-3 rounded-xl flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold transition-all ${
                          isActive
                            ? "text-white cursor-default"
                            : isDone
                              ? "bg-[#EAF1FC] text-[#1937A5] hover:bg-[#1937A5]/15 cursor-pointer"
                              : "bg-[#F8F5E6]/70 text-[#697586] cursor-not-allowed"
                        }`}
                        style={{ fontFamily: "var(--font-manrope)" }}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="quoteActiveStep"
                            className="absolute inset-0 rounded-xl bg-[#1937A5] shadow-sm"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        )}
                        <span
                          className={`relative z-10 w-5 h-5 rounded-full text-[11px] flex items-center justify-center shrink-0 ${
                            isActive
                              ? "bg-[#B6D94C] text-[#071329]"
                              : isDone
                                ? "bg-[#1937A5] text-white"
                                : "bg-white text-[#697586] border border-slate-200"
                          }`}
                        >
                          {isDone ? <Check className="w-3 h-3" /> : step.num}
                        </span>
                        <span className="relative z-10 sm:hidden">
                          {step.short}
                        </span>
                        <span className="relative z-10 hidden sm:inline">
                          {step.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Multi-Step Form Card */}
              <div className="bg-white rounded-3xl p-5 sm:p-8 border border-[#171C2C]/10 shadow-md overflow-hidden">
                <AnimatePresence mode="wait">
                  {/* STEP 1 */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <div>
                        <span className="text-[11px] font-bold text-[#6F8E16] uppercase tracking-[0.16em]">
                          STEP 01 · ROUTE &amp; MODE
                        </span>
                        <h2
                          className="text-xl sm:text-2xl font-extrabold text-[#171C2C] mt-1"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          Select Service &amp; Corridor
                        </h2>
                      </div>

                      {/* Service Mode Chips */}
                      <div>
                        <label className="text-xs font-bold text-[#171C2C] block mb-2">
                          Freight Service Type
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {serviceModes.map((mode) => {
                            const Icon = mode.icon;
                            const selected = serviceType === mode.id;
                            return (
                              <button
                                key={mode.id}
                                type="button"
                                onClick={() => setServiceType(mode.id)}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                                  selected
                                    ? "bg-[#1937A5] text-white border-[#1937A5] shadow-xs"
                                    : "bg-[#F8F5E6] text-[#171C2C] border-[#171C2C]/10 hover:border-[#1937A5]/40"
                                }`}
                              >
                                <Icon
                                  className={`w-3.5 h-3.5 ${
                                    selected
                                      ? "text-[#B6D94C]"
                                      : "text-[#1937A5]"
                                  }`}
                                />
                                {mode.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Origin & Destination */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Pickup City / Hub *
                          </label>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={originCity}
                              onChange={(e) => setOriginCity(e.target.value)}
                              placeholder="e.g. Mumbai, Pune"
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          {errors.origin && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.origin}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Delivery Destination *
                          </label>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-[#6F8E16] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={destinationCity}
                              onChange={(e) =>
                                setDestinationCity(e.target.value)
                              }
                              placeholder="e.g. Delhi NCR, Bengaluru"
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          {errors.destination && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.destination}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Quick Corridor Presets */}
                      <div>
                        <p className="text-[11px] font-bold text-[#697586] uppercase tracking-wider mb-1.5 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-[#1937A5]" />
                          Popular Lanes
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {popularCorridors.map((lane) => (
                            <button
                              key={`${lane.origin}-${lane.destination}`}
                              type="button"
                              onClick={() => {
                                setOriginCity(lane.origin);
                                setDestinationCity(lane.destination);
                              }}
                              className="text-[11px] px-2.5 py-1 rounded-full bg-[#EAF1FC] hover:bg-[#1937A5] text-[#1937A5] hover:text-white font-semibold transition-colors cursor-pointer"
                            >
                              {lane.origin.split(",")[0]} →{" "}
                              {lane.destination.split(",")[0]}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Dispatch Date */}
                      <div>
                        <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                          Preferred Dispatch Date *
                        </label>
                        <div className="relative sm:max-w-xs">
                          <Calendar className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="date"
                            value={dispatchDate}
                            onChange={(e) => setDispatchDate(e.target.value)}
                            className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                          />
                        </div>
                        {errors.date && (
                          <p className="text-xs text-red-600 mt-1">
                            {errors.date}
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#B6D94C] hover:brightness-95 active:scale-[0.98] text-[#071329] font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          Continue to Cargo Details
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2 */}
                  {currentStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      <div>
                        <span className="text-[11px] font-bold text-[#6F8E16] uppercase tracking-[0.16em]">
                          STEP 02 · CARGO &amp; FLEET
                        </span>
                        <h2
                          className="text-xl sm:text-2xl font-extrabold text-[#171C2C] mt-1"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          Load Specs &amp; Vehicle Match
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Cargo Category *
                          </label>
                          <select
                            value={cargoType}
                            onChange={(e) => setCargoType(e.target.value)}
                            className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 px-3.5 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                          >
                            <option>Automotive Components</option>
                            <option>Industrial Machinery &amp; Spares</option>
                            <option>Pharmaceuticals &amp; Healthcare</option>
                            <option>FMCG &amp; Packaged Goods</option>
                            <option>Steel, Metals &amp; Fabrication</option>
                            <option>Chemicals &amp; Raw Materials</option>
                            <option>Export / Import Container Cargo</option>
                            <option>General Commercial Freight</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Approx. Weight (Tons) *
                          </label>
                          <div className="relative">
                            <Scale className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.5"
                              min="0.5"
                              max="50"
                              value={cargoWeight}
                              onChange={(e) => setCargoWeight(e.target.value)}
                              placeholder="e.g. 7.5"
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          <div className="flex gap-1.5 mt-2">
                            {["2", "7", "15", "25"].map((wt) => (
                              <button
                                key={wt}
                                type="button"
                                onClick={() => setCargoWeight(wt)}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                                  cargoWeight === wt
                                    ? "bg-[#1937A5] text-white"
                                    : "bg-[#EAF1FC] text-[#1937A5] hover:bg-[#1937A5]/15"
                                }`}
                              >
                                {wt}T
                              </button>
                            ))}
                          </div>
                          {errors.weight && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.weight}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Packaging Type
                          </label>
                          <select
                            value={packagingType}
                            onChange={(e) => setPackagingType(e.target.value)}
                            className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 px-3.5 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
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
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Preferred Vehicle
                          </label>
                          <select
                            value={selectedVehicle}
                            onChange={(e) => setSelectedVehicle(e.target.value)}
                            className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 px-3.5 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                          >
                            <option value="recommend">
                              Auto-Match Optimal Vehicle
                            </option>
                            <option value="pickup-truck">
                              Pickup Truck (1.5 – 2T)
                            </option>
                            <option value="mini-truck">
                              Mini Truck (3 – 3.5T)
                            </option>
                            <option value="14-ft-truck">
                              14 Ft Closed Truck (7T)
                            </option>
                            <option value="17-ft-truck">
                              17 Ft Heavy Truck (9T)
                            </option>
                            <option value="container-truck">
                              32 Ft Container (15 – 25T)
                            </option>
                            <option value="heavy-trailer">
                              Heavy Low-Bed Trailer (30T+)
                            </option>
                          </select>
                        </div>
                      </div>

                      <label
                        htmlFor="quote-insurance"
                        className="p-4 rounded-2xl bg-[#EAF1FC]/60 border border-[#1937A5]/15 flex items-center gap-3 cursor-pointer hover:border-[#1937A5]/35 transition-colors"
                      >
                        <input
                          type="checkbox"
                          id="quote-insurance"
                          checked={needsInsurance}
                          onChange={(e) => setNeedsInsurance(e.target.checked)}
                          className="w-4 h-4 rounded accent-[#1937A5]"
                        />
                        <span className="text-xs sm:text-sm text-[#171C2C] font-semibold">
                          Include Transit Risk Advisory &amp; All-Risk Coverage Support
                        </span>
                      </label>

                      <div className="pt-2 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4A5568] hover:text-[#1937A5] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back
                        </button>

                        <button
                          type="button"
                          onClick={handleNext}
                          className="px-7 py-3.5 rounded-full bg-[#B6D94C] hover:brightness-95 active:scale-[0.98] text-[#071329] font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          Continue to Contact
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3 */}
                  {currentStep === 3 && (
                    <motion.form
                      key="step-3"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.25 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div>
                        <span className="text-[11px] font-bold text-[#6F8E16] uppercase tracking-[0.16em]">
                          STEP 03 · DISPATCH DETAILS
                        </span>
                        <h2
                          className="text-xl sm:text-2xl font-extrabold text-[#171C2C] mt-1"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          Company &amp; Contact Info
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Company Name *
                          </label>
                          <div className="relative">
                            <Building className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              placeholder="e.g. Apex Industries Pvt. Ltd."
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          {errors.company && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.company}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Contact Person *
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              placeholder="e.g. Amit Verma"
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          {errors.contact && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.contact}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="tel"
                              value={contactPhone}
                              onChange={(e) => setContactPhone(e.target.value)}
                              placeholder="+91 98704 07755"
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          {errors.phone && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                            Work Email *
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-[#1937A5] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="email"
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              placeholder="name@company.com"
                              className="w-full h-12 pl-10 pr-4 rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                            />
                          </div>
                          {errors.email && (
                            <p className="text-xs text-red-600 mt-1">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-[#171C2C] block mb-1.5">
                          Special Handling Notes (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={specialNotes}
                          onChange={(e) => setSpecialNotes(e.target.value)}
                          placeholder="Crane required, gate pass window, or special lashing..."
                          className="w-full rounded-xl bg-[#F8F5E6] border border-[#171C2C]/15 p-3.5 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:bg-white transition-colors"
                        />
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4A5568] hover:text-[#1937A5] cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          Back
                        </button>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-7 py-3.5 rounded-full bg-[#B6D94C] hover:brightness-95 active:scale-[0.98] text-[#071329] font-extrabold text-sm flex items-center gap-2 transition-all shadow-md cursor-pointer"
                          style={{ fontFamily: "var(--font-manrope)" }}
                        >
                          <Calculator className="w-4 h-4" />
                          {isSubmitting
                            ? "Calculating..."
                            : "Submit Quote Request"}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Sticky Live Summary & Instant Desk */}
            <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-[#071329] text-white p-6 sm:p-7 border border-white/10 shadow-xl space-y-5 relative overflow-hidden">
                <div
                  className="absolute -top-20 -right-20 w-52 h-52 bg-[#1937A5]/30 rounded-full blur-2xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <span className="text-[11px] font-bold text-[#B6D94C] uppercase tracking-[0.18em]">
                      LIVE QUOTE PREVIEW
                    </span>
                    <h3
                      className="text-lg sm:text-xl font-extrabold text-white mt-0.5"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      Dispatch Summary
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#B6D94C]/15 border border-[#B6D94C]/35 text-[#B6D94C] text-[11px] font-bold">
                    {activeModeLabel}
                  </span>
                </div>

                {/* Live Route & Load Details */}
                <div className="relative z-10 space-y-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-blue-100/65">Pickup</span>
                      <span className="font-bold text-white text-right">
                        {originCity || "Not specified"}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-blue-100/65">Destination</span>
                      <span className="font-bold text-white text-right">
                        {destinationCity || "Not specified"}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-2xl bg-white/[0.06] border border-white/10">
                      <span className="text-[11px] text-blue-100/65 block">
                        Est. Distance
                      </span>
                      <strong className="text-sm font-extrabold text-[#B6D94C]">
                        ~{estimatedDistance} km
                      </strong>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/[0.06] border border-white/10">
                      <span className="text-[11px] text-blue-100/65 block">
                        Est. Transit
                      </span>
                      <strong className="text-sm font-extrabold text-white">
                        {estimatedHours}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-1 pt-1 text-xs">
                    <span className="text-blue-100/70">Cargo &amp; Load</span>
                    <span className="font-semibold text-white">
                      {cargoType.split(" ")[0]} · {cargoWeight || "—"} Tons
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-1 text-xs">
                    <span className="text-blue-100/70">Dispatch Date</span>
                    <span className="font-semibold text-white">
                      {dispatchDate || "Flexible"}
                    </span>
                  </div>
                </div>

                {/* Direct Desk Fallback */}
                <div className="relative z-10 pt-4 border-t border-white/10 space-y-2.5">
                  <p className="text-xs text-blue-100/75">
                    Need urgent same-day vehicle placement?
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={siteConfig.phoneLink}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#B6D94C]" />
                      Call Desk
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                        `Hello Excellent Trans Corporation, I need a freight quote from ${originCity} to ${destinationCity} (~${cargoWeight}T).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#B6D94C]/15 hover:bg-[#B6D94C]/25 text-[#B6D94C] text-xs font-bold border border-[#B6D94C]/35 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>

      {/* 3. Full-Width Blue Bottom CTA */}
      <section className="w-full py-12 md:py-16 bg-gradient-to-r from-[#1937A5] via-[#152E8A] to-[#0D2056] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <h2
              className="text-xl sm:text-2xl font-bold text-white"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Looking for Annual Contract Freight Rates?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/80 mt-1.5 max-w-xl">
              Lock in fixed corridor pricing and dedicated fleet capacity for your recurring plant dispatches.
            </p>
          </div>
          <a
            href={siteConfig.phoneLink}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#B6D94C] text-[#071329] font-bold text-sm px-7 py-3 rounded-full hover:brightness-95 active:scale-95 transition-all shadow-md shrink-0"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            <Phone className="w-4 h-4" />
            Call {siteConfig.phone}
          </a>
        </div>
      </section>
    </div>
  );
}
