import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import NetworkClientView from "./NetworkClientView";

export const metadata: Metadata = {
  title: `Our Logistics Network & Industrial Corridors | ${siteConfig.companyFullName}`,
  description:
    "Explore Excellent Trans Corporation's nationwide road transport network: 150+ industrial cities, primary regional hubs (Mumbai, Delhi NCR, Ahmedabad, Bengaluru, Chennai, Kolkata), and major maritime port gateways.",
};

export default function NetworkPage() {
  return <NetworkClientView />;
}
