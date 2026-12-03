"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FileSpreadsheet, FileText, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/siteContent";
import { FooterParticles3D } from "./backgrounds/FooterParticles3D";

export function Footer() {
  const waHref = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Varna Chems, I would like to make an enquiry."
  )}`;

  return (
    <>
      <footer className="relative overflow-hidden border-t border-slate-200 bg-gradient-to-b from-[#F8FAFC] to-white text-[var(--ink)]">
        <div className="h-[3px] w-full spectrum-bar" />

        {/* 3D Moving Molecular Particles */}
        <FooterParticles3D />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column with Logo */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/brand/logo.png"
                  alt="Varna Chems logo"
                  width={144}
                  height={68}
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="mt-4 text-sm font-semibold text-[var(--ink)] leading-relaxed">
                {SITE_INFO.tagline}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                {SITE_INFO.vision}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={SITE_INFO.downloads.pdf}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--c-magenta)] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:opacity-95"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Catalog PDF</span>
                </a>
                <a
                  href={SITE_INFO.downloads.excel}
                  download
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#16834A] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:opacity-95"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Catalog Excel</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[var(--ink-muted)]">
                <li><Link href="/" className="hover:text-[var(--c-blue)]">Home</Link></li>
                <li><Link href="/our-philosophy" className="hover:text-[var(--c-blue)]">Our Philosophy</Link></li>
                <li><Link href="/products" className="hover:text-[var(--c-blue)]">Products</Link></li>
                <li><Link href="/custom-synthesis" className="hover:text-[var(--c-blue)]">Custom Synthesis</Link></li>
                <li><Link href="/capabilities" className="hover:text-[var(--c-blue)]">Capabilities</Link></li>
                <li><Link href="/contact" className="hover:text-[var(--c-blue)]">Contact</Link></li>
                <li><Link href="/admin" className="font-semibold text-[var(--c-blue)] hover:underline">Admin Demo</Link></li>
              </ul>
            </div>

            {/* Locations */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Hyderabad Facilities
              </h4>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-white/90 p-3.5 shadow-xs backdrop-blur-xs">
                  <div className="flex gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--c-orange)]" />
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">
                        {SITE_INFO.addresses.registered.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                        {SITE_INFO.addresses.registered.lines.join(" ")}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white/90 p-3.5 shadow-xs backdrop-blur-xs">
                  <div className="flex gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--c-green)]" />
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)]">
                        {SITE_INFO.addresses.manufacturing.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)] leading-relaxed">
                        {SITE_INFO.addresses.manufacturing.lines.join(" ")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Desk */}
            <div className="lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Direct Desk
              </h4>
              <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white/90 p-4 text-sm text-[var(--ink-muted)] shadow-xs backdrop-blur-xs">
                {SITE_INFO.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 font-medium text-[var(--ink)] hover:text-[var(--c-blue)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--c-blue)]" />
                    <span>{ph}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2 font-medium text-[var(--ink)] hover:text-[var(--c-magenta)]"
                >
                  <Mail className="h-4 w-4 text-[var(--c-magenta)]" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-3.5 py-2.5 text-xs font-bold text-slate-950 shadow-xs transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-[var(--ink-muted)] sm:flex-row">
            <p className="font-medium text-[var(--ink)]">{SITE_INFO.copyright}</p>
            <p>Specialty Chemicals • Fine Chemicals • Custom Synthesis</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (+91 90300 00693) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (+91 90300 00693)"
        className="fixed bottom-5 right-5 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-slate-950 shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </>
  );
}
