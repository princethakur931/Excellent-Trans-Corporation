import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import ServicesClientView from "./ServicesClientView";

export const metadata: Metadata = {
  title: `Freight & Logistics Services | ${siteConfig.companyFullName}`,
  description:
    "Explore B2B freight services by Excellent Trans Corporation: Full Truck Load (FTL), Part Truck Load (PTL), Industrial Machinery, Loading & Unloading, Domestic Freight, and Port Drayage.",
};

export default function ServicesPage() {
  return <ServicesClientView />;
}
