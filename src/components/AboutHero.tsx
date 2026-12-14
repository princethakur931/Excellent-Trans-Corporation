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
      className="relative bg-[#071426] text-white min-h-[430px] md:h-[460px] flex items-center py-10 md:py-12 overflow-hidden border-b border-white/10"
    >
      {/* Full-width cinematic logistics background */}
      <motion.div
        initial={{ scale: 1.03, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/about-hero-bg-v2.jpg"
          alt="Red container truck along railway logistics corridor at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[74%_75%] sm:object-[72%_center] md:object-center select-none pointer-events-none"
        />
      </motion.div>

      {/* Dark navy gradient overlay — keeps text crisp on left and red truck vivid on right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[#071426]/80 via-[#071426]/40 to-transparent md:bg-gradient-to-r md:from-[#071426]/85 md:via-[#071426]/40 md:via-50% md:to-transparent"
      />

      {/* Hero Content */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Existing Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex items-center gap-2 text-xs md:text-sm text-white/65 mb-4"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/45" />
          <span className="text-[#B8F52E] font-semibold">About Us</span>
        </motion.nav>

        <div className="max-w-2xl">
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
            className="text-[21px] min-[390px]:text-[23px] sm:text-4xl md:text-[48px] lg:text-[52px] font-extrabold tracking-tight text-white leading-[1.18] sm:leading-[1.12] mb-3.5 sm:mb-4"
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
            className="mt-6 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/quote"
              className="group inline-flex items-center gap-2 bg-[#B8F52E] text-[#071426] font-bold text-sm md:text-base px-6 py-3.5 rounded-full hover:brightness-105 hover:shadow-[0_12px_28px_-6px_rgba(184,245,46,0.45)] active:scale-95 transition-all duration-300 shadow-lg"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <span>Request Truck</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <a
              href={siteConfig.phoneLink}
              className="inline-flex items-center gap-2.5 bg-[#071426]/65 hover:bg-white/15 backdrop-blur-md text-white font-semibold text-sm md:text-base px-6 py-3.5 rounded-full transition-all duration-300 border border-white/25 hover:border-[#B8F52E]/60 active:scale-95"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              <Phone className="w-4 h-4 text-[#B8F52E]" />
              <span>Transport Enquiries</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
