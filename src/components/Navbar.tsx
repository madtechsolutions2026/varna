"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FileSpreadsheet,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { SITE_INFO } from "@/data/siteContent";
import { useQuoteCart } from "./QuoteCartContext";

const NAV_LINKS = [
  { href: "/", label: "Home", accent: "var(--c-blue)" },
  { href: "/our-philosophy", label: "Our Philosophy", accent: "var(--c-green)" },
  { href: "/products", label: "Products", accent: "var(--c-orange)" },
  { href: "/custom-synthesis", label: "Custom Synthesis", accent: "var(--c-magenta)" },
  { href: "/capabilities", label: "Capabilities", accent: "var(--c-purple)" },
  { href: "/contact", label: "Contact", accent: "var(--c-red)" },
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

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const waHref = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Varna Chems, I would like to make an enquiry."
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b border-slate-200/80 transition-all duration-300 ${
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

          {/* Animated Hamburger-to-X Morph Button (Mobile / Tablet) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="relative z-50 inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-[var(--ink)] shadow-xs transition-colors hover:border-[var(--c-blue)] lg:hidden"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block h-0.5 w-5 rounded-full bg-[var(--ink)]"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-0.5 w-5 rounded-full bg-[var(--c-blue)]"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block h-0.5 w-5 rounded-full bg-[var(--ink)]"
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Glassmorphic Molecular Mobile Popup */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-white/95 pt-24 pb-8 px-6 backdrop-blur-2xl lg:hidden"
          >
            {/* Unique Varna Spectrum Aurora + Molecular Hexagon Background */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
              <div
                className="absolute -left-20 top-12 h-72 w-72 rounded-full opacity-25 blur-3xl"
                style={{ background: "radial-gradient(circle, #0093D8 0%, transparent 70%)" }}
              />
              <div
                className="absolute -right-20 top-1/3 h-80 w-80 rounded-full opacity-20 blur-3xl"
                style={{ background: "radial-gradient(circle, #F7941D 0%, transparent 70%)" }}
              />
              <div
                className="absolute bottom-10 left-1/4 h-72 w-72 rounded-full opacity-20 blur-3xl"
                style={{ background: "radial-gradient(circle, #C2185B 0%, transparent 70%)" }}
              />
              <svg
                viewBox="0 0 400 600"
                className="absolute right-0 top-16 h-full w-64 opacity-[0.08]"
                fill="none"
              >
                <polygon points="220,40 270,70 270,130 220,160 170,130 170,70" stroke="#0093D8" strokeWidth="2" />
                <polygon points="270,130 320,160 320,220 270,250 220,220 220,160" stroke="#7AB929" strokeWidth="2" />
                <polygon points="220,220 270,250 270,310 220,340 170,310 170,250" stroke="#F7941D" strokeWidth="2" />
                <polygon points="270,310 320,340 320,400 270,430 220,400 220,340" stroke="#C2185B" strokeWidth="2" />
                <circle cx="220" cy="40" r="6" fill="#0093D8" />
                <circle cx="320" cy="220" r="6" fill="#7AB929" />
                <circle cx="170" cy="310" r="6" fill="#F7941D" />
                <circle cx="270" cy="430" r="6" fill="#C2185B" />
              </svg>
            </div>

            {/* Staggered Cascade Navigation Links */}
            <nav aria-label="Mobile navigation" className="relative z-10 space-y-2.5">
              {NAV_LINKS.map((link, idx) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={prefersReduced ? false : { opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReduced ? 0 : 0.05 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-all ${
                        active
                          ? "border-[var(--c-blue)] bg-white shadow-sm"
                          : "border-slate-200/80 bg-white/80 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: link.accent }}
                        />
                        <span
                          className={`text-base font-bold ${
                            active ? "text-[var(--c-blue)]" : "text-[var(--ink)]"
                          }`}
                        >
                          {link.label}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Bottom Catalog & Direct Actions */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.28 }}
              className="relative z-10 mt-6 space-y-3 border-t border-slate-200/80 pt-5"
            >
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={SITE_INFO.downloads.pdf}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--c-magenta)] px-3 py-3 text-xs font-semibold text-white shadow-xs"
                >
                  <FileText className="h-4 w-4" />
                  <span>Catalog PDF</span>
                </a>
                <a
                  href={SITE_INFO.downloads.excel}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16834A] px-3 py-3 text-xs font-semibold text-white shadow-xs"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>Catalog Excel</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/90 p-3 text-xs">
                <a
                  href={`tel:${SITE_INFO.phones[0].replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--c-blue)]" />
                  <span>{SITE_INFO.phones[0]}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-muted)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--c-magenta)]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-sm font-bold text-slate-950 shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Direct Enquiry</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
