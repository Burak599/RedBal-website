import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/site-url";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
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
  themeColor: "#e5232e",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream font-sans text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border-2 focus:border-ink focus:bg-sun focus:px-5 focus:py-3 focus:font-bold focus:text-ink focus:shadow-sticker"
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
