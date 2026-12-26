import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1937A5",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://excellenttranscorporation.in"),
  title: "Excellent Trans Corporation — Moving Industries Across Borders",
  description:
    "Reliable, scalable, and cost-efficient B2B transportation and logistics solutions for factories, manufacturing plants, and global businesses. FTL, PTL, Industrial Cargo, Domestic & International Freight.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-144.png", sizes: "144x144", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Excellent Trans Corporation",
    "B2B logistics",
    "industrial cargo transportation",
    "full truck load",
    "part truck load",
    "freight transportation India",
    "international freight solutions",
  ],
  openGraph: {
    title: "Excellent Trans Corporation — Moving Industries Across Borders",
    description:
      "End-to-end logistics and fleet transportation solutions for manufacturing, automotive, pharmaceutical, FMCG, construction, and engineering businesses.",
    type: "website",
    locale: "en_IN",
    siteName: "Excellent Trans Corporation",
    images: [
      {
        url: "/images/hero-truck.webp",
        width: 1024,
        height: 571,
        alt: "Excellent Trans Corporation heavy-duty container truck at commercial port",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#F8F5E6] text-[#171C2C] antialiased flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBottomBar />
      </body>
    </html>
  );
}
