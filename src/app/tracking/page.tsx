import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import TrackingClientView from "./TrackingClientView";

export const metadata: Metadata = {
  title: `Track Your Consignment | ${siteConfig.companyFullName}`,
  description:
    "Track your Excellent Trans Corporation freight shipment in real time. Enter your Lorry Receipt (LR) or Consignment Number for live GPS status, milestone timestamps, and digital Proof of Delivery (POD).",
};

export default function TrackingPage() {
  return <TrackingClientView />;
}
