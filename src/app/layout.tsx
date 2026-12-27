import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import { SITE_ORIGIN, absoluteUrl, asset } from "@/lib/urls";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const marcellus = localFont({
  src: "../../assets/fonts/Marcellus-400.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-marcellus",
  display: "swap",
});

const karla = localFont({
  src: [
    { path: "../../assets/fonts/Karla-400.ttf", weight: "400", style: "normal" },
    { path: "../../assets/fonts/Karla-500.ttf", weight: "500", style: "normal" },
    { path: "../../assets/fonts/Karla-600.ttf", weight: "600", style: "normal" },
    { path: "../../assets/fonts/Karla-700.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-karla",
  display: "swap",
});

const SITE_URL = SITE_ORIGIN;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Hemp Alchemist — Handmade Hemp-Woven Gemstone Jewelry",
    template: "%s · The Hemp Alchemist",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "hemp jewelry",
    "hemp bracelets",
    "gemstone bracelets",
    "handmade jewelry",
    "Wilmington NC",
    "The Hemp Alchemist",
  ],
  authors: [{ name: "The Hemp Alchemist", url: SITE_URL }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: "The Hemp Alchemist — Handmade Hemp-Woven Gemstone Jewelry",
    description: site.description,
    images: [
      {
        url: absoluteUrl("/brand/og-image.jpg"),
        width: 1200,
        height: 630,
        alt: "The Hemp Alchemist — Earth, knotted with intention.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Hemp Alchemist",
    description: site.description,
    images: [absoluteUrl("/brand/og-image.jpg")],
  },
  icons: {
    icon: [{ url: asset("/brand/icon-64.png"), sizes: "64x64", type: "image/png" }],
    apple: [{ url: asset("/brand/apple-touch-icon.png"), sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#1b1815",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${marcellus.variable} ${karla.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.16em] focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
