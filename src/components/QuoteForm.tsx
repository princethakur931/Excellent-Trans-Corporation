"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, CheckCircle2, MessageCircle, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";

const cargoTypes = [
  "Full Truck Load (FTL)",
  "Part Truck Load (PTL)",
  "Industrial Machinery",
  "Palletized Warehouse Cargo",
  "General Commercial Goods",
  "Automotive Components",
  "Pharmaceutical & Cold Chain",
  "FMCG Consumer Goods",
  "Construction Materials",
  "Import / Export Container",
];

export default function QuoteForm() {
  const [pickup, setPickup] = useState("");
  const [delivery, setDelivery] = useState("");
  const [cargo, setCargo] = useState("");
  const [notes, setNotes] = useState("");
  const [prepared, setPrepared] = useState(false);
  const [errors, setErrors] = useState<{ pickup?: string; delivery?: string; cargo?: string }>({});

  useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<{ cargoType?: string; vehicleNote?: string }>;
      if (custom.detail?.cargoType) {
        setCargo(custom.detail.cargoType);
        setErrors((prev) => ({ ...prev, cargo: undefined }));
      }
      if (custom.detail?.vehicleNote) {
        setNotes(custom.detail.vehicleNote);
      }
      setPrepared(false);
    };

    window.addEventListener("etc:select-cargo", handler);
    return () => window.removeEventListener("etc:select-cargo", handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { pickup?: string; delivery?: string; cargo?: string } = {};
    if (!pickup.trim()) nextErrors.pickup = "Enter a pickup city or industrial hub.";
    if (!delivery.trim()) nextErrors.delivery = "Enter a delivery city or port.";
    if (!cargo) nextErrors.cargo = "Select your cargo type.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setPrepared(true);
  };

  const summaryText = `Hello Excellent Trans Corporation, I would like a transport quote:%0A- Pickup: ${encodeURIComponent(
    pickup.trim()
  )}%0A- Delivery: ${encodeURIComponent(delivery.trim())}%0A- Cargo Type: ${encodeURIComponent(
    cargo
  )}${notes ? `%0A- Preference: ${encodeURIComponent(notes)}` : ""}`;

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${summaryText}`;
  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Transport Quote Request: ${pickup.trim()} to ${delivery.trim()}`
  )}&body=${summaryText}`;

  return (
    <section id="quote" className="relative z-20 -mt-9 sm:-mt-12 lg:-mt-14 px-3.5 sm:px-6 lg:px-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="max-w-4xl mx-auto bg-white rounded-3xl shadow-[0_18px_48px_rgba(13,40,88,0.13)] border border-slate-100 p-5 sm:p-7 lg:p-8"
      >
        {!prepared ? (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4 sm:mb-5">
              <h2
                className="text-[20px] sm:text-2xl font-extrabold text-[#171C2C] tracking-tight"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Get a Quick <span className="text-[#1937A5]">Transport Quote</span>
              </h2>
              {notes && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1937A5] bg-[#EAF1FC] px-3 py-1 rounded-full self-start">
                  Selected: {notes}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              {/* Mobile stacked, Desktop 2-col or 3-col */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {/* Pickup Location */}
                <div>
                  <label
                    htmlFor="quote-pickup-input"
                    className={`flex items-center gap-3 min-h-[58px] rounded-2xl border px-3.5 py-2.5 transition-colors cursor-text ${
                      errors.pickup
                        ? "border-red-400 bg-red-50/60"
                        : "border-slate-200 bg-white hover:border-[#1937A5]/50 focus-within:border-[#1937A5] focus-within:ring-2 focus-within:ring-[#1937A5]/15"
                    }`}
                  >
                    <Image
                      src="/images/icon-location-pin.png"
                      alt=""
                      width={40}
                      height={40}
                      className="w-8 h-8 object-contain shrink-0 select-none pointer-events-none"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] font-bold text-[#171C2C] leading-tight">
                        Pickup Location
                      </span>
                      <input
                        id="quote-pickup-input"
                        type="text"
                        placeholder="Enter city"
                        value={pickup}
                        aria-invalid={Boolean(errors.pickup)}
                        onChange={(e) => {
                          setPickup(e.target.value);
                          if (errors.pickup) setErrors((p) => ({ ...p, pickup: undefined }));
                        }}
                        className="w-full text-sm text-[#171C2C] bg-transparent outline-none placeholder:text-[#697586]/75 mt-0.5"
                      />
                    </div>
                  </label>
                  {errors.pickup && (
                    <p className="text-xs text-red-600 mt-1 pl-1" role="alert">
                      {errors.pickup}
                    </p>
                  )}
                </div>

                {/* Delivery Location */}
                <div>
                  <label
                    htmlFor="quote-delivery-input"
                    className={`flex items-center gap-3 min-h-[58px] rounded-2xl border px-3.5 py-2.5 transition-colors cursor-text ${
                      errors.delivery
                        ? "border-red-400 bg-red-50/60"
                        : "border-slate-200 bg-white hover:border-[#1937A5]/50 focus-within:border-[#1937A5] focus-within:ring-2 focus-within:ring-[#1937A5]/15"
                    }`}
                  >
                    <Image
                      src="/images/icon-location-pin.png"
                      alt=""
                      width={40}
                      height={40}
                      className="w-8 h-8 object-contain shrink-0 select-none pointer-events-none"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] font-bold text-[#171C2C] leading-tight">
                        Delivery Location
                      </span>
                      <input
                        id="quote-delivery-input"
                        type="text"
                        placeholder="Enter city"
                        value={delivery}
                        aria-invalid={Boolean(errors.delivery)}
                        onChange={(e) => {
                          setDelivery(e.target.value);
                          if (errors.delivery) setErrors((p) => ({ ...p, delivery: undefined }));
                        }}
                        className="w-full text-sm text-[#171C2C] bg-transparent outline-none placeholder:text-[#697586]/75 mt-0.5"
                      />
                    </div>
                  </label>
                  {errors.delivery && (
                    <p className="text-xs text-red-600 mt-1 pl-1" role="alert">
                      {errors.delivery}
                    </p>
                  )}
                </div>

                {/* Cargo Type */}
                <div className="sm:col-span-2 lg:col-span-1">
                  <label
                    htmlFor="quote-cargo-select"
                    className={`relative flex items-center gap-3 min-h-[58px] rounded-2xl border px-3.5 py-2.5 transition-colors ${
                      errors.cargo
                        ? "border-red-400 bg-red-50/60"
                        : "border-slate-200 bg-white hover:border-[#1937A5]/50 focus-within:border-[#1937A5] focus-within:ring-2 focus-within:ring-[#1937A5]/15"
                    }`}
                  >
                    <Image
                      src="/images/icon-cargo-box.png"
                      alt=""
                      width={40}
                      height={40}
                      className="w-8 h-8 object-contain shrink-0 select-none pointer-events-none"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="block text-[11px] font-bold text-[#171C2C] leading-tight">
                        Cargo Type
                      </span>
                      <select
                        id="quote-cargo-select"
                        value={cargo}
                        aria-invalid={Boolean(errors.cargo)}
                        onChange={(e) => {
                          setCargo(e.target.value);
                          if (errors.cargo) setErrors((p) => ({ ...p, cargo: undefined }));
                        }}
                        className={`w-full appearance-none bg-transparent text-sm outline-none pr-6 mt-0.5 cursor-pointer ${
                          cargo ? "text-[#171C2C]" : "text-[#697586]/85"
                        }`}
                      >
                        <option value="">Select cargo type</option>
                        {cargoTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <ChevronDown className="w-4 h-4 text-[#697586] shrink-0 pointer-events-none" />
                  </label>
                  {errors.cargo && (
                    <p className="text-xs text-red-600 mt-1 pl-1" role="alert">
                      {errors.cargo}
                    </p>
                  )}
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
                className="group relative overflow-hidden w-full min-h-[52px] flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#1937A5] via-[#274CC7] to-[#142D88] text-white font-bold text-[15px] md:text-base rounded-2xl ring-1 ring-inset ring-white/25 shadow-[0_10px_25px_-8px_rgba(25,55,165,0.6)] hover:shadow-[0_18px_35px_-8px_rgba(49,89,232,0.7)] transition-shadow duration-300 cursor-pointer"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span className="relative z-10">Get Quote</span>
                <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </form>
          </>
        ) : (
          <div className="text-center py-2 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#B6D94C]/25 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7 text-[#1937A5]" />
            </div>
            <div>
              <h3
                className="text-xl sm:text-2xl font-bold text-[#171C2C]"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Quote Enquiry Ready to Send
              </h3>
              <p className="text-sm text-[#697586] mt-1">
                Route: <strong className="text-[#171C2C]">{pickup}</strong> &rarr;{" "}
                <strong className="text-[#171C2C]">{delivery}</strong> &middot; Cargo:{" "}
                <strong className="text-[#171C2C]">{cargo}</strong>
                {notes ? ` · Preference: ${notes}` : ""}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-5 rounded-xl bg-[#B6D94C] text-[#171C2C] font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-95 transition-all"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </a>
              <a
                href={mailtoHref}
                className="min-h-[46px] px-5 rounded-xl bg-[#1937A5] text-white font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#3159E8] transition-all"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Mail className="w-4 h-4" />
                Send via Email
              </a>
            </div>

            <p className="text-xs text-[#697586] bg-[#F5F7F9] rounded-xl px-4 py-2.5 max-w-xl mx-auto">
              Frontend prototype mode: No backend API is connected yet, so this form has not been
              transmitted automatically. Choose WhatsApp or Email above, or edit your details below.
            </p>

            <button
              type="button"
              onClick={() => setPrepared(false)}
              className="text-sm font-semibold text-[#1937A5] hover:underline py-1 cursor-pointer"
            >
              Edit Quote Details
            </button>
          </div>
        )}
      </motion.div>
    </section>
  );
}
