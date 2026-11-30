import { Suspense } from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import QuoteClientView from "./QuoteClientView";

export const metadata: Metadata = {
  title: `Request a Freight Quote | ${siteConfig.companyFullName}`,
  description:
    "Calculate instant B2B freight rates and request commercial vehicle quotes from Excellent Trans Corporation. FTL, PTL, Industrial Machinery, and Container Haulage across 150+ Indian cities.",
};

export default function QuotePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F5E6] flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#1937A5] border-t-transparent" />
        </div>
      }
    >
      <QuoteClientView />
    </Suspense>
  );
}
