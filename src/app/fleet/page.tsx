import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import FleetClientView from "./FleetClientView";

export const metadata: Metadata = {
  title: `Our Modern Fleet & Vehicle Specifications | ${siteConfig.companyFullName}`,
  description:
    "Explore Excellent Trans Corporation's modern commercial fleet: Pickup Trucks, Mini Trucks, 14 Ft, 17 Ft, 32 Ft High-Cube Containers, and Heavy-Duty Multi-Axle Trailers. Find the right vehicle for your cargo.",
};

export default function FleetPage() {
  return <FleetClientView />;
}
