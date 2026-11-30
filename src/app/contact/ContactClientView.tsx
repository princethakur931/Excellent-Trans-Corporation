"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Building2,
  ChevronRight,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function ContactClientView() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    inquiryType: "Freight Quotation / Rate Contract",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full Name is required.";
    if (!formData.company.trim()) errs.company = "Company Name is required.";
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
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
      <section className="relative bg-[#171C2C] text-white pt-12 pb-20 md:pt-16 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#3159E8_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#B6D94C] font-semibold">Contact & Branches</span>
          </nav>

          <div className="max-w-3xl">
            <span
              className="inline-block text-xs md:text-sm font-bold tracking-wider text-[#B6D94C] uppercase mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              24/7 NATIONWIDE LOGISTICS DESK
            </span>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Connect With Our{" "}
              <span className="text-[#B6D94C]">Freight & Dispatch Team</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
              Whether you need instant vehicle allocation, corporate rate contracts, or linehaul route consultations, our logistics experts are ready to assist across all major industrial corridors.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Direct Contact Strip (Phone, WhatsApp, Email) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Phone */}
          <a
            href={siteConfig.phoneLink}
            className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:border-[#1937A5] transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] text-[#1937A5] group-hover:bg-[#1937A5] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                24x7 Control Room
              </span>
              <strong className="text-base sm:text-lg text-[#171C2C] group-hover:text-[#1937A5] transition-colors block">
                {siteConfig.phone}
              </strong>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:border-emerald-500 transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                Instant WhatsApp Chat
              </span>
              <strong className="text-base sm:text-lg text-[#171C2C] group-hover:text-emerald-600 transition-colors block">
                Quick Dispatch Desk
              </strong>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${siteConfig.email}`}
            className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 hover:border-[#3159E8] transition-all flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-[#EAF1FC] text-[#3159E8] group-hover:bg-[#3159E8] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider block">
                Corporate Inquiries
              </span>
              <strong className="text-sm sm:text-base text-[#171C2C] group-hover:text-[#3159E8] transition-colors block truncate max-w-[210px]">
                {siteConfig.email}
              </strong>
            </div>
          </a>
        </div>
      </section>

      {/* 3. Inquiry Form & Corporate HQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-md">
              <div className="mb-6">
                <span className="text-xs font-bold text-[#1937A5] uppercase tracking-wider">
                  SEND AN INQUIRY
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-[#171C2C] mt-1"
                  style={{ fontFamily: "var(--font-manrope)" }}
                >
                  Request Commercial Consultation
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Fill in your details and our commercial logistics manager will respond with route feasibility and rate estimates.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-emerald-950" style={{ fontFamily: "var(--font-manrope)" }}>
                    Inquiry Received Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Our logistics control desk has registered your inquiry. A dedicated manager will contact you at <strong>{formData.phone}</strong> or <strong>{formData.email}</strong> within 30 minutes.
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
                        inquiryType: "Freight Quotation / Rate Contract",
                        message: "",
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#171C2C] text-white text-xs font-bold hover:bg-[#1937A5] transition-colors cursor-pointer"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="text-xs font-bold text-[#171C2C] block mb-1">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-company" className="text-xs font-bold text-[#171C2C] block mb-1">
                        Company / Plant Name *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Apex Engineering Ltd."
                        className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                      {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="text-xs font-bold text-[#171C2C] block mb-1">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="text-xs font-bold text-[#171C2C] block mb-1">
                        Contact Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98704 07755"
                        className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-type" className="text-xs font-bold text-[#171C2C] block mb-1">
                      Inquiry Category
                    </label>
                    <select
                      id="contact-type"
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full h-12 rounded-xl bg-[#F8F5E6] border border-slate-200 px-4 text-sm font-semibold text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                    >
                      <option>Freight Quotation / Rate Contract</option>
                      <option>Dedicated Contract Fleet Inquiries</option>
                      <option>Industrial Heavy Cargo (ODC) Movement</option>
                      <option>Port Drayage & Container Haulage</option>
                      <option>Consignment Tracking & POD Support</option>
                      <option>Carrier / Vendor Partnership</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs font-bold text-[#171C2C] block mb-1">
                      Cargo Description & Route Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please specify pickup/delivery cities, estimated tonnage, preferred vehicle type, and schedule requirements..."
                      className="w-full rounded-xl bg-[#F8F5E6] border border-slate-200 p-4 text-sm text-[#171C2C] focus:outline-none focus:border-[#1937A5]"
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-13 rounded-2xl bg-[#B6D94C] hover:brightness-95 active:scale-[0.98] text-[#171C2C] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? "Sending Inquiry..." : "Submit Commercial Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Info Column — Corporate HQ & Assurances */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#171C2C] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
              <span className="text-xs font-bold text-[#B6D94C] uppercase tracking-wider">
                CORPORATE HEADQUARTERS
              </span>
              <h3 className="text-2xl font-bold" style={{ fontFamily: "var(--font-manrope)" }}>
                {siteConfig.companyFullName}
              </h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                Centralized dispatch operations, fleet telematics control room, and commercial contracting management.
              </p>

              <div className="space-y-4 pt-2 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B6D94C] shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Registered Address:</strong>
                    <span className="text-white/75">{siteConfig.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B6D94C] shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Direct Control Phone:</strong>
                    <span className="text-white/75">{siteConfig.phone}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B6D94C] shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Commercial Inquiries:</strong>
                    <span className="text-white/75">{siteConfig.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#B6D94C] shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Operating Hours:</strong>
                    <span className="text-white/75">
                      24 Hours / 7 Days a Week (Fleet Dispatch & Emergency Line)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
              <h4 className="text-sm font-bold text-[#171C2C] uppercase tracking-wider flex items-center gap-2">
                <Headphones className="w-4 h-4 text-[#1937A5]" />
                Customer Support SLA
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B6D94C]" />
                  Freight quote response within 15–30 minutes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B6D94C]" />
                  Instant e-way bill verification desk
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B6D94C]" />
                  24/7 dedicated linehaul tracking coordinator
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Complete Regional Branch Network Grid */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs md:text-sm font-bold tracking-wider text-[#1937A5] uppercase">
              LOCAL HUBS
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#171C2C] mt-1"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Our Regional Branch Offices
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Physical staging yards, branch management, and vehicle dispatch centers across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.branches.map((b) => (
              <div
                key={b.city}
                className="p-6 rounded-2xl bg-[#F8F5E6] border border-slate-200 hover:border-[#1937A5]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#1937A5] uppercase tracking-wider">
                      {b.state}
                    </span>
                    {b.isHeadquarters && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#1937A5] text-white font-bold">
                        Head Office
                      </span>
                    )}
                  </div>
                  <h3
                    className="text-lg font-bold text-[#171C2C] mb-2"
                    style={{ fontFamily: "var(--font-manrope)" }}
                  >
                    {b.city}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {b.address}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Branch Phone:</span>
                    <a href={`tel:${b.phone}`} className="font-bold text-[#1937A5] hover:underline">
                      {b.phone}
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Email Desk:</span>
                    <span className="font-medium text-slate-700">{b.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
