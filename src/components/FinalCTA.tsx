"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function FinalCTA() {
  return (
    <section className="px-3.5 sm:px-6 lg:px-8 py-8 md:py-14 bg-[#F8F5E6]">
      <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl bg-[#171C2C]">
        {/* Background Highway Freight Truck Photo */}
        <div className="absolute inset-0">
          <Image
            src="/images/final-cta-highway.webp"
            alt="Excellent Trans Corporation freight truck transporting cargo along an open mountain highway"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[72%_center] md:object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(23,28,44,0.96) 0%, rgba(13,40,88,0.88) 48%, rgba(13,40,88,0.28) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-lg"
          >
            <h2
              className="text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold text-white leading-tight mb-3"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Ready to Move Your Cargo?
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed mb-7">
              Get a customized and competitive transport solution for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/quote"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#B6D94C] text-[#171C2C] font-bold text-[15px] md:text-base px-6 py-3 rounded-full hover:brightness-95 active:scale-[0.98] transition-all shadow-lg"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                Get a Free Quote
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
              <a
                href={siteConfig.phoneLink}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white font-bold text-[15px] md:text-base px-6 py-3 rounded-full hover:bg-white/25 transition-all border border-white/25"
                style={{ fontFamily: "var(--font-manrope)" }}
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                Talk to Our Team
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
