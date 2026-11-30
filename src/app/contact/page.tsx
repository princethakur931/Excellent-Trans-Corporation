import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import ContactClientView from "./ContactClientView";

export const metadata: Metadata = {
  title: `Contact Us & Regional Branches | ${siteConfig.companyFullName}`,
  description:
    "Get in touch with Excellent Trans Corporation. Contact our 24x7 logistics control desk at +91 98704 07755 or locate our regional branches in Mumbai, Delhi NCR, Ahmedabad, Bengaluru, Chennai, and Kolkata.",
};

export default function ContactPage() {
  return <ContactClientView />;
}
