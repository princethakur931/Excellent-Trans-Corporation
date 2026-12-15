import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import IndustriesClientView from "./IndustriesClientView";

export const metadata: Metadata = {
  title: `Industries We Serve | ${siteConfig.companyFullName}`,
  description:
    "Tailored B2B logistics solutions for Manufacturing, Automotive, Pharmaceuticals, FMCG, Construction, and Heavy Engineering across India.",
};

export default function IndustriesPage() {
  return <IndustriesClientView />;
}
