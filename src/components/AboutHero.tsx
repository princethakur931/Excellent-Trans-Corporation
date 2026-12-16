"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function AboutHero() {
  return (
    <section
      aria-label="About Excellent Trans Corporation"
      className="relative bg-[#071426] text-white min-h-[calc(100svh-8rem)] md:min-h-0 md:h-[460px] flex flex-col pt-6 pb-8 md:flex-row md:items-center md:py-12 overflow-hidden border-b border-white/10"
    >
      {/* Mobile Background: Framed at bottom so red container truck & railway stay uncropped */}
      <div
        aria-hidden="true"
        className="md:hidden absolute inset-x-0 bottom-0 h-[58%] min-h-[280px] max-h-[380px] pointer-events-none select-none"
      >
        <Image
          src="/images/about-hero-bg-v2.jpg"
          alt="Red container truck along railway logistics corridor at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[86%_bottom]"
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#071426] via-[#071426]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#071426]/65 to-transparent" />
      </div>

      {/* Desktop Full-width cinematic logistics background */}
      <motion.div
        initial={{ scale: 1.03, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block absolute inset-0 z-0"
      >
        <Image
          src="/images/about-hero-bg-v2.jpg"
          alt="Red container truck along railway logistics corridor at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center select-none pointer-events-none"
        />
      </motion.div>

      {/* Desktop dark navy gradient overlay — keeps text crisp on left and red truck vivid on right */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 z-[1] bg-gradient-to-r from-[#071426]/85 via-[#071426]/40 via-50% to-transparent"
      />

      {/* Hero Content */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex-1 flex flex-col md:block">
        {/* Existing Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex items-center gap-2 text-xs md:text-sm text-white/65 mb-3 md:mb-4"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/45" />
          <span className="text-[#B8F52E] font-semibold">About Us</span>
        </motion.nav>

        <div className="max-w-2xl mt-3 min-[390px]:mt-5 md:mt-0">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 mb-3"
          >
            <span className="w-6 h-[2px] bg-[#B8F52E] rounded-full" aria-hidden="true" />
            <span
              className="text-xs md:text-sm font-bold tracking-[0.18em] text-white/85 uppercase"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              WHO WE ARE
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
            className="text-[24px] min-[390px]:text-[26px] sm:text-4xl md:text-[48px] lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.18] sm:leading-[1.12] mb-3 sm:mb-4"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Moving Industries With{" "}
            <br className="sm:hidden" />
            Reliability, <span className="text-[#B8F52E]">Integrity &amp; Scale</span>
          </motion.h1>

          {/* Description (max 2 lines) */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
            className="text-[13px] min-[390px]:text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl line-clamp-2"
          >
            Delivering dependable freight and logistics solutions that keep India&apos;s industries moving.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
            className="mt-5 md:mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <Link
              href="/quote"
              className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#B8F52E] text-[#071426] font-bold text-xs sm:text-sm md:text-base px-3 sm:px-6 py-3 sm:py-3.5 rounded-full hover:brightness-105 hover:shadow-[0_12px_28px_-6px_rgba(184,245,46,0.45)] active:scale-95 transition-all duration-300 shadow-lg whitespace-nowrap"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <span>Request Truck</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
            </Link>

            <a
              href={siteConfig.phoneLink}
              className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 bg-[#071426]/65 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-xs sm:text-sm md:text-base px-2.5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-all duration-300 border border-white/25 hover:border-[#B8F52E]/60 active:scale-95 whitespace-nowrap"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#B8F52E] shrink-0" />
              <span>Transport Enquiries</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
