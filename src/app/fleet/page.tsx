import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import FleetClientView from "./FleetClientView";

export const metadata: Metadata = {
  title: `Our Modern Fleet & Vehicle Specifications | ${siteConfig.companyFullName}`,
  description:
    "Explore Excellent Trans Corporation's GPS-tracked commercial fleet: Pickup Trucks, Mini Trucks, 14 Ft, 17 Ft, and 32 Ft High-Cube Containers from 1.5 to 25 Tons.",
};

export default function FleetPage() {
  return <FleetClientView />;
}
