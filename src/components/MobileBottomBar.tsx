"use client";

import { usePathname, useRouter } from "next/navigation";
import { Phone, MessageSquareText } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function MobileBottomBar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleQuoteClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      const quoteEl = document.getElementById("quote");
      if (quoteEl) {
        quoteEl.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
          const input = document.getElementById("quote-pickup-input");
          input?.focus({ preventScroll: true });
        }, 450);
        return;
      }
    }
    router.push("/quote");
  };

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Excellent Trans Corporation, I would like to request a transport quote."
  )}`;

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#F8F5E6]/95 backdrop-blur-md border-t border-amber-900/10 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(23,28,44,0.08)]"
      role="navigation"
      aria-label="Quick mobile actions"
    >
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Now — Cobalt Blue */}
        <a
          href={siteConfig.phoneLink}
          className="h-11 min-h-[44px] rounded-xl bg-[#1937A5] text-white font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call Now</span>
        </a>

        {/* Get Quote — Lime Green */}
        <a
          href="/quote"
          onClick={handleQuoteClick}
          className="h-11 min-h-[44px] rounded-xl bg-[#B6D94C] text-[#171C2C] font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <MessageSquareText className="w-4 h-4 shrink-0" />
          <span>Get Quote</span>
        </a>

        {/* WhatsApp — White with WhatsApp icon */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 min-h-[44px] rounded-xl bg-white border border-amber-900/15 text-[#171C2C] font-bold text-[13px] flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          style={{ fontFamily: "var(--font-manrope)" }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 shrink-0 fill-[#171C2C]"
            aria-hidden="true"
          >
            <path d="M12.031 2C6.508 2 2.028 6.48 2.028 12.002c0 1.763.46 3.485 1.334 5.004L2 22l5.118-1.342a9.958 9.958 0 0 0 4.913 1.291h.004c5.522 0 10.002-4.48 10.003-10.002C22.038 6.479 17.554 2 12.031 2Zm5.822 14.217c-.245.691-1.431 1.32-1.972 1.399-.504.074-1.142.105-1.842-.118-.425-.135-.97-.316-1.666-.616-2.931-1.266-4.846-4.215-4.992-4.41-.146-.195-1.192-1.585-1.192-3.025 0-1.439.754-2.147 1.022-2.439.268-.292.584-.365.779-.365.195 0 .39.002.56.01.18.009.421-.069.658.502.244.585.829 2.022.902 2.168.073.146.122.317.024.512-.097.195-.146.317-.292.487-.146.171-.307.381-.438.512-.146.146-.299.305-.128.597.171.292.758 1.251 1.628 2.026 1.119.997 2.062 1.307 2.354 1.453.292.146.463.122.633-.073.171-.195.731-.852.926-1.144.195-.292.39-.244.658-.146.268.097 1.706.804 1.998.95.292.146.487.219.56.341.073.122.073.707-.172 1.398Z" />
          </svg>
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
