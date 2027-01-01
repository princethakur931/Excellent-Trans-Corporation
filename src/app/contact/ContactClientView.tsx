"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  ChevronRight,
  Headphones,
  Navigation,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function ContactClientView() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiryType: "Full Truck Load (FTL)",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full Name is required.";
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid work email address.";
    }
    if (!formData.phone.trim() || formData.phone.length < 8) {
      errs.phone = "Please enter a valid commercial contact number.";
    }
    if (!formData.message.trim()) {
      errs.message = "Please share your cargo requirements or query details.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Excellent Trans Corporation, I am contacting you from the website with a business enquiry."
  )}`;

  return (
    <div className="bg-[#F8F5E6] min-h-screen">
      {/* 1. Page Hero Banner */}
      <section className="relative bg-[#071426] text-white min-h-[calc(100svh-8rem)] md:min-h-0 flex flex-col pt-6 pb-8 md:block md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        {/* Mobile Background: Positioned at bottom so the full truck & ship stay uncropped below text */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[56%] min-h-[260px] max-h-[360px] pointer-events-none select-none"
        >
          <Image
            src="/images/contact-hero-bg.jpg"
            alt="Excellent Trans Corporation global logistics port and freight corridor"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover object-[92%_bottom]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#071426] via-[#071426]/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#071426]/65 to-transparent" />
        </div>

        {/* Desktop Background */}
        <Image
          src="/images/contact-hero-bg.jpg"
          alt="Excellent Trans Corporation global logistics port and freight corridor"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hidden md:block object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 z-[1] bg-gradient-to-r from-[#071426]/80 via-[#071426]/25 via-45% to-transparent"
        />

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col md:block">
          <motion.nav
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-3 md:mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">Contact</span>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="max-w-3xl mt-4 min-[390px]:mt-6 md:mt-0"
          >
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              24/7 NATIONWIDE LOGISTICS DESK
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4 md:mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Connect With Our{" "}
              <span className="text-[#B6D94C]">Freight & Dispatch Team</span>
            </h1>
            <p className="text-sm sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Whether you need instant vehicle allocation, corporate rate contracts, or linehaul route consultations, our logistics experts are ready to assist across all major industrial corridors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Inquiry Form & Customer Support */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-md">
              {/* Form Header with Illustration */}
              <div className="flex items-center justify-between gap-3 sm:gap-5 pb-4 mb-4 border-b border-slate-100">
                <div>
                  <span className="text-[11px] font-bold text-[#1937A5] uppercase tracking-[0.16em]">
                    SEND AN INQUIRY
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-extrabold text-[#171C2C] mt-1 tracking-tight"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    Get a Freight Quote
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md">
                    Share your route and load details for a quick rate estimate.
                  </p>
                  <p className="text-xs font-semibold text-red-600 mt-2">
                    Fields marked with * are mandatory.
                  </p>
                </div>

                <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-44 md:h-44 shrink-0">
                  <Image
                    src="/images/contact-form-illustration.jpg"
                    alt="Freight Inquiry Form"
                    width={736}
                    height={736}
                    sizes="(max-width: 640px) 112px, 176px"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-950" style={{ fontFamily: "var(--font-manrope)" }}>
                    Inquiry Received!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Our team will reach out to you at{" "}
                    <strong>{formData.phone}</strong>
                    {formData.email ? (
                      <>
                        {" "}or <strong>{formData.email}</strong>
                      </>
                    ) : null}{" "}
                    within 30 minutes.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        company: "",
                        email: "",
                        phone: "",
                        inquiryType: "Full Truck Load (FTL)",
                        message: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#171C2C] text-white text-xs font-bold hover:bg-[#1937A5] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="text-xs font-bold text-[#171C2C] block mb-1.5">
                        Your Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full h-11 rounded-xl bg-[#F8F5E6]/70 focus:bg-white border border-slate-200 px-3.5 text-sm text-[#171C2C] placeholder:text-slate-400 focus:outline-none focus:border-[#1937A5] focus:ring-2 focus:ring-[#1937A5]/10 transition-all"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-company" className="text-xs font-bold text-[#171C2C] block mb-1.5">
                        Company Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Apex Industries"
                        className="w-full h-11 rounded-xl bg-[#F8F5E6]/70 focus:bg-white border border-slate-200 px-3.5 text-sm text-[#171C2C] placeholder:text-slate-400 focus:outline-none focus:border-[#1937A5] focus:ring-2 focus:ring-[#1937A5]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-phone" className="text-xs font-bold text-[#171C2C] block mb-1.5">
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98704 07755"
                        className="w-full h-11 rounded-xl bg-[#F8F5E6]/70 focus:bg-white border border-slate-200 px-3.5 text-sm text-[#171C2C] placeholder:text-slate-400 focus:outline-none focus:border-[#1937A5] focus:ring-2 focus:ring-[#1937A5]/10 transition-all"
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="text-xs font-bold text-[#171C2C] block mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full h-11 rounded-xl bg-[#F8F5E6]/70 focus:bg-white border border-slate-200 px-3.5 text-sm text-[#171C2C] placeholder:text-slate-400 focus:outline-none focus:border-[#1937A5] focus:ring-2 focus:ring-[#1937A5]/10 transition-all"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="text-xs font-bold text-[#171C2C] block mb-1.5">
                      Service Type
                    </label>
                    <select
                      id="contact-type"
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full h-11 rounded-xl bg-[#F8F5E6]/70 focus:bg-white border border-slate-200 px-3.5 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5] focus:ring-2 focus:ring-[#1937A5]/10 transition-all"
                    >
                      <option>Full Truck Load (FTL)</option>
                      <option>Part Truck Load (PTL)</option>
                      <option>Industrial / Heavy Cargo</option>
                      <option>Container / Port Haulage</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs font-bold text-[#171C2C] block mb-1.5">
                      Route &amp; Load Details <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Pickup city, drop city, load weight & vehicle type..."
                      className="w-full rounded-xl bg-[#F8F5E6]/70 focus:bg-white border border-slate-200 p-3.5 text-sm text-[#171C2C] placeholder:text-slate-400 focus:outline-none focus:border-[#1937A5] focus:ring-2 focus:ring-[#1937A5]/10 transition-all"
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ y: -3, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className="group relative overflow-hidden w-full h-12 sm:h-13 rounded-2xl bg-gradient-to-r from-[#C2E35B] via-[#B6D94C] to-[#A4C839] text-[#171C2C] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 ring-1 ring-inset ring-white/40 shadow-[0_10px_25px_-8px_rgba(164,200,57,0.65)] hover:shadow-[0_18px_35px_-8px_rgba(182,217,76,0.75)] transition-shadow duration-300 cursor-pointer disabled:opacity-60"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/45 to-transparent"
                    />
                    <Send className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="relative z-10">
                      {isSubmitting ? "Sending..." : "Send Inquiry"}
                    </span>
                  </motion.button>
                </form>
              )}
            </div>
          </div>

          {/* Right Info Column — Customer Support (No Card Box, Large Illustration) */}
          <div className="lg:col-span-5 flex flex-col justify-start lg:pt-4">
            {/* Heading with Logo/Icon */}
            <div className="flex items-center justify-center gap-2.5 pb-2.5 mb-2 border-b border-slate-300/60">
              <div className="w-9 h-9 rounded-xl bg-[#1937A5] text-white flex items-center justify-center shrink-0">
                <Headphones className="w-4.5 h-4.5" />
              </div>
              <h4
                className="text-lg sm:text-xl font-bold text-[#171C2C] tracking-tight"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Customer Support
              </h4>
            </div>

            {/* Left Large Illustration + Right Short Points */}
            <div className="grid grid-cols-12 gap-3 sm:gap-5 items-center">
              <div className="col-span-7">
                <Image
                  src="/images/customer-support-illustration.jpg"
                  alt="Excellent Trans Corporation Customer Support"
                  width={736}
                  height={736}
                  sizes="(max-width: 640px) 220px, 320px"
                  className="w-full h-auto object-contain mix-blend-multiply"
                />
              </div>

              <ul className="col-span-5 space-y-3 text-xs sm:text-sm font-semibold text-[#171C2C]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1937A5] shrink-0 mt-0.5" />
                  <span>15–30 min quote response</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1937A5] shrink-0 mt-0.5" />
                  <span>Instant e-way bill support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1937A5] shrink-0 mt-0.5" />
                  <span>24/7 live tracking desk</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pune Headquarter — Interactive Map View */}
      <section className="bg-[#F8F5E6] border-t border-slate-300/60 pt-10 pb-0 md:py-16">
        <div className="max-w-7xl mx-auto px-0 md:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 px-4 sm:px-6 md:px-0"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF1FC] border border-[#1937A5]/15 text-[11px] font-bold tracking-[0.14em] text-[#1937A5] uppercase">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#1937A5]" />
                PUNE HEADQUARTER
              </span>
              <h2
                className="text-[26px] sm:text-3xl md:text-4xl font-extrabold text-[#171C2C] leading-[1.2] tracking-tight text-balance"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Locate Our{" "}
                <span className="text-[#1937A5]">Pune Head Office</span>
              </h2>
              <div className="pl-4 border-l-2 border-[#B6D94C]">
                <p className="text-[14px] sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                  Visit our central transport &amp; dispatch headquarters in Transport Nagar, Nigdi, Pune for corporate meetings, fleet coordination, and cargo consultations.
                </p>
              </div>
            </div>

            <a
              href={siteConfig.headquartersMap.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full bg-white hover:bg-[#EAF1FC] border border-slate-200/90 hover:border-[#1937A5]/35 text-xs sm:text-sm font-bold text-[#171C2C] hover:text-[#1937A5] shadow-sm transition-all shrink-0"
            >
              <ExternalLink className="w-4 h-4 text-[#1937A5]" />
              Open in Google Maps
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="grid grid-cols-1 lg:grid-cols-12 md:rounded-3xl md:overflow-hidden md:border md:border-slate-200/90 md:shadow-lg md:bg-white"
          >
            {/* Left HQ Details Card */}
            <div className="lg:col-span-4 mx-4 sm:mx-6 md:mx-0 rounded-3xl md:rounded-none shadow-lg md:shadow-none bg-gradient-to-br from-[#0D1B35] via-[#171C2C] to-[#1E2A44] text-white p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#B6D94C] to-[#8FB82E]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#3159E8]/25 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-15 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"
              />

              <div className="relative z-10 space-y-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B6D94C] text-[#171C2C] text-[11px] font-extrabold uppercase tracking-wider mb-3.5">
                    <Building2 className="w-3.5 h-3.5" />
                    Head Office
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {siteConfig.headquartersMap.name}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-white/65 mt-1">
                    Pune Headquarter &amp; Central Control Desk
                  </p>
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm pt-1">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-[#B6D94C]/35 transition-colors">
                    <span className="w-9 h-9 rounded-lg bg-[#B6D94C]/12 border border-[#B6D94C]/25 text-[#B6D94C] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-white/50 text-[10.5px] font-semibold uppercase tracking-wider block mb-0.5">
                        Address
                      </span>
                      <p className="text-white/90 text-[13px] sm:text-sm leading-snug">
                        {siteConfig.headquartersMap.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={siteConfig.phoneLink}
                    className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-[#B6D94C]/35 transition-colors"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#B6D94C]/12 border border-[#B6D94C]/25 text-[#B6D94C] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-white/50 text-[10.5px] font-semibold uppercase tracking-wider block mb-0.5">
                        24x7 Dispatch Desk
                      </span>
                      <span className="text-white/95 font-semibold text-[13.5px] sm:text-sm group-hover:text-[#B6D94C] transition-colors block">
                        {siteConfig.phone}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-[#B6D94C]/35 transition-colors"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#B6D94C]/12 border border-[#B6D94C]/25 text-[#B6D94C] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-white/50 text-[10.5px] font-semibold uppercase tracking-wider block mb-0.5">
                        Email
                      </span>
                      <span className="text-white/95 text-[13px] sm:text-[13.5px] group-hover:text-[#B6D94C] transition-colors break-all block">
                        {siteConfig.email}
                      </span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-[#B6D94C]/35 transition-colors">
                    <span className="w-9 h-9 rounded-lg bg-[#B6D94C]/12 border border-[#B6D94C]/25 text-[#B6D94C] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="text-white/50 text-[10.5px] font-semibold uppercase tracking-wider block mb-0.5">
                        Operating Hours
                      </span>
                      <p className="text-white/90 text-[13px] sm:text-sm">
                        Open 24 Hours / 7 Days a Week
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-5 mt-5 border-t border-white/10 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <a
                  href={siteConfig.headquartersMap.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden w-full h-12 rounded-xl bg-gradient-to-r from-[#C2E35B] via-[#B6D94C] to-[#A4C839] text-[#171C2C] font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 ring-1 ring-inset ring-white/40 shadow-[0_10px_24px_-10px_rgba(164,200,57,0.65)] hover:shadow-[0_14px_28px_-8px_rgba(182,217,76,0.75)] transition-all"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  />
                  <Navigation className="relative z-10 w-4 h-4" />
                  <span className="relative z-10">Get Directions</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:inline-flex w-full h-11 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-white/30 text-white font-bold text-xs sm:text-sm items-center justify-center gap-2 transition-all"
                >
                  WhatsApp Dispatch Desk
                </a>
              </div>
            </div>

            {/* Right Interactive Google Map Embed */}
            <div className="lg:col-span-8 hq-map-frame mt-8 md:mt-0 border-t border-slate-200 md:border-t-0 bg-slate-100">
              <iframe
                src={siteConfig.headquartersMap.embedUrl}
                title="Excellent Trans Corporation Pune Headquarter Map"
                width="100%"
                height="100%"
                className="w-full h-full border-0 block"
                style={{ width: "100%", height: "100%", minHeight: "400px", border: 0, display: "block" }}
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
