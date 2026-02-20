import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Alex Motors | Premium Car Dealership",
    template: "%s | Alex Motors",
  },
  description:
    "Discover your dream car at Alex Motors. Browse our extensive collection of luxury sedans, SUVs, sports cars, and electric vehicles. Quality vehicles, exceptional service.",
  keywords: [
    "car dealership",
    "luxury cars",
    "SUV",
    "sports cars",
    "electric vehicles",
    "car sales",
    "auto dealer",
  ],
  authors: [{ name: "Alex Motors" }],
  icons: {
    icon: "/images/alex-motors-logo.png",
    shortcut: "/images/alex-motors-logo.png",
    apple: "/images/alex-motors-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Alex Motors",
    title: "Alex Motors | Premium Car Dealership",
    description:
      "Discover your dream car at Alex Motors. Quality vehicles, exceptional service.",
    images: ["/images/alex-motors-logo.png"],
  },
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: "#1a3a2a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
