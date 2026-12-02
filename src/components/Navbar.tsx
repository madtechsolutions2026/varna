"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileSpreadsheet, FileText, Menu, ShoppingBag, X } from "lucide-react";
import { SITE_INFO } from "@/data/siteContent";
import { useQuoteCart } from "./QuoteCartContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/our-philosophy", label: "Our Philosophy" },
  { href: "/products", label: "Products" },
  { href: "/custom-synthesis", label: "Custom Synthesis" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { items } = useQuoteCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b border-slate-200/80 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 py-2 shadow-sm backdrop-blur-md"
          : "bg-white/95 py-3.5 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Varna Chems Home">
          <Image
            src="/brand/logo.png"
            alt="Varna Chems logo"
            width={136}
            height={68}
            priority
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? "h-10" : "h-12"
            }`}
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--ink)] font-semibold"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="absolute inset-x-2 -bottom-0.5 h-[2.5px] rounded-full spectrum-bar"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Header Catalog Downloads + Quote List */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href={SITE_INFO.downloads.pdf}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--c-magenta)] px-3 py-2 text-xs font-semibold text-white shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Product List (PDF)</span>
          </a>
          <a
            href={SITE_INFO.downloads.excel}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16834A] px-3 py-2 text-xs font-semibold text-white shadow-xs transition-transform hover:-translate-y-0.5"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>Product List (Excel)</span>
          </a>
          {items.length > 0 && (
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--c-blue)]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[var(--c-blue)]" />
              <span>Quote ({items.length})</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[var(--ink)] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active ? "bg-slate-100 font-semibold text-[var(--ink)]" : "text-[var(--ink-muted)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="flex flex-wrap gap-2 pt-3">
                <a
                  href={SITE_INFO.downloads.pdf}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--c-magenta)] px-3 py-2 text-xs font-semibold text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Product List (PDF)
                </a>
                <a
                  href={SITE_INFO.downloads.excel}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16834A] px-3 py-2 text-xs font-semibold text-white"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  Product List (Excel)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
