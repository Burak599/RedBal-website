import type { Metadata, Viewport } from "next";
import { Barlow, Titillium_Web } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";

const displayFont = Titillium_Web({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  variable: "--font-titillium",
  display: "swap",
});

const bodyFont = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const defaultTitle = "RedBal — STEM Racing Team from İzmir";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: defaultTitle,
    template: "%s | RedBal",
  },
  description: siteConfig.shortDescription,
  applicationName: "RedBal",
  keywords: [
    "RedBal",
    "STEM Racing",
    "F1 in Schools",
    "Bornova Anadolu Lisesi",
    "İzmir",
    "STEM",
    "engineering",
    "miniature racing car",
  ],
  authors: [{ name: "RedBal" }],
  creator: "RedBal",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "RedBal",
    title: defaultTitle,
    description: siteConfig.shortDescription,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.shortDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#070708",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-screen flex-col bg-ink font-sans text-white antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:border-2 focus:border-ink focus:bg-yellow focus:px-5 focus:py-3 focus:font-display focus:font-black focus:italic focus:uppercase focus:text-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
