import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { QuoteCartProvider } from "@/components/QuoteCartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageTransitionWipe } from "@/components/PageTransitionWipe";
import { AtomCursor, ScrollProgressSpectrum } from "@/components/motion/MotionPrimitives";
import { PrismButterfly } from "@/components/motion/PrismButterfly";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.varnachems.com"),
  title: {
    default: "Varna Chems — Innovative, Reproducible Chemical Solutions",
    template: "%s | Varna Chems",
  },
  description:
    "Hyderabad-based specialty & fine chemical manufacturer and custom synthesis partner for pharmaceutical and fine chemical industries. Gram to ton scale.",
  openGraph: {
    title: "Varna Chems — Specialty Chemicals & Custom Synthesis",
    description:
      "Innovative | Reproducible Chemical Solutions. Custom synthesis, heterocyclic building blocks, and fine chemicals from Hyderabad, India.",
    url: "https://www.varnachems.com",
    siteName: "Varna Chems",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-[var(--ink)]">
        <QuoteCartProvider>
          <ScrollProgressSpectrum />
          <AtomCursor />
          <PrismButterfly />
          <Navbar />
          <PageTransitionWipe>
            <main className="flex-1">{children}</main>
          </PageTransitionWipe>
          <Footer />
        </QuoteCartProvider>
      </body>
    </html>
  );
}
