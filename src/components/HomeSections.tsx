"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FlaskConical,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CUSTOM_SYNTHESIS_COPY,
  KEY_PERSONNEL,
  QUALITY_COUNTERS,
  SITE_INFO,
} from "@/data/siteContent";
import { ALL_PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/products";
import { MagneticButton, WordReveal } from "./motion/MotionPrimitives";
import { MoleculeCanvas } from "./backgrounds/MoleculeCanvas";
import { HexagonLatticeBg } from "./backgrounds/HexagonLatticeBg";
import { LeafMoleculeBg } from "./backgrounds/LeafMoleculeBg";
import { RisingBubblesBg } from "./backgrounds/RisingBubblesBg";
import { PeriodicGridBg } from "./backgrounds/PeriodicGridBg";
import { AuroraMeshBg } from "./backgrounds/AuroraMeshBg";

gsap.registerPlugin(ScrollTrigger);

function TypingTagline({ text }: { text: string }) {
  const prefersReduced = useReducedMotion();
  const [shown, setShown] = useState(prefersReduced ? text : "");

  useEffect(() => {
    if (prefersReduced) {
      setShown(text);
      return;
    }
    let idx = 0;
    const id = setInterval(() => {
      idx += 1;
      setShown(text.slice(0, idx));
      if (idx >= text.length) clearInterval(id);
    }, 32);
    return () => clearInterval(id);
  }, [text, prefersReduced]);

  return (
    <p className="mt-4 min-h-[1.75rem] text-lg font-medium text-[var(--ink-muted)] sm:text-xl">
      {shown}
      {!prefersReduced && <span className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-[var(--c-magenta)] align-middle" />}
    </p>
  );
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (prefersReduced || !inView) return;
    let start = 0;
    const step = Math.max(1, Math.ceil(value / 32));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 28);
    return () => clearInterval(timer);
  }, [inView, prefersReduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function HomeSections() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);

  const featuredProducts = ALL_PRODUCTS.slice(0, 8);
  const marqueeProducts = [...featuredProducts, ...featuredProducts];
  const categories = PRODUCT_CATEGORIES.filter((c) => c !== "All").slice(0, 6);

  return (
    <div className="relative w-full bg-white">
      {/* Subtle vertical molecular bond watermark from CEO reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-0 top-16 z-0 hidden h-[85vh] w-72 opacity-[0.07] mix-blend-multiply lg:block"
      >
        <Image
          src="/banners/molecule-vertical.webp"
          alt=""
          fill
          className="object-contain object-right-top"
        />
      </div>
      {/* ===================================================================
          1. HERO BANNER — Clean White 3D Molecular Wave + Interactive Canvas
         =================================================================== */}
      <section
        ref={heroRef}
        className="relative flex flex-col justify-center overflow-hidden bg-white text-[var(--ink)] md:min-h-[82vh]"
      >
        {/* Desktop Full-Bleed 3D Molecular Background */}
        <motion.div
          style={prefersReduced ? undefined : { y: heroParallaxY }}
          className="absolute inset-0 hidden md:block"
        >
          <Image
            src="/banners/banner-dna-white.webp"
            alt="3D molecular lattice wave in Varna Chems spectrum colors on clean white"
            fill
            priority
            className="object-cover object-right contrast-[1.06] saturate-[1.12]"
          />
        </motion.div>

        {/* Left-only White Readability Scrim (Desktop) */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-full bg-gradient-to-r from-white via-white/85 to-transparent md:block lg:w-3/5"
        />

        {/* Interactive molecule canvas */}
        <MoleculeCanvas />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-12 pb-6 sm:px-6 md:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              <WordReveal
                text="Reaching New Heights in Fine Chemistry"
                highlightWord="Chemistry"
                highlightColor="var(--c-blue)"
              />
            </h1>

            <TypingTagline text={SITE_INFO.tagline} />

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--c-blue)] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact#enquiry"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink)] shadow-xs transition-colors hover:border-[var(--c-blue)] hover:text-[var(--c-blue)]"
              >
                <span>Request a Quote</span>
              </Link>
            </div>
          </div>

          {/* Mobile Uncropped 3D Molecular Showcase */}
          <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl md:hidden">
            <Image
              src="/banners/banner-dna-white.webp"
              alt="3D molecular lattice wave in Varna Chems spectrum colors"
              fill
              priority
              className="object-contain contrast-[1.08] saturate-[1.15]"
            />
          </div>
        </div>
      </section>

      {/* Vision Line below hero */}
      <div className="border-b border-slate-100 bg-white px-4 py-5 text-center">
        <p className="vision-shimmer mx-auto max-w-4xl text-base font-semibold italic sm:text-lg">
          &ldquo;{SITE_INFO.vision}&rdquo;
        </p>
      </div>

      {/* ===================================================================
          2. ABOUT + KEY PERSONNEL (Theme: Orange #F7941D)
         =================================================================== */}
      <section
        className="relative overflow-hidden bg-[#F8FAFC] py-20"
      >
        <HexagonLatticeBg />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <span className="inline-block rounded-full bg-[var(--c-orange)]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#B86200]">
                About Varna Chems
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Hyderabad-Based Specialty{" "}
                <span style={{ color: "var(--c-orange)" }}>Chemicals</span> &amp; Custom Synthesis
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
                {SITE_INFO.mission}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                Operating from our R&amp;D center and manufacturing facility in IDA Jeedimetla,
                Hyderabad, we scale chemistry seamlessly from grams to kilograms to multi-ton
                commercial supply for pharmaceutical and fine chemical partners.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              {KEY_PERSONNEL.map((person, idx) => (
                <motion.div
                  key={person.name}
                  initial={prefersReduced ? false : { opacity: 0, rotateY: 25, y: 16 }}
                  whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  whileHover={prefersReduced ? undefined : { y: -6 }}
                  className="group rounded-2xl border border-[#F7941D]/25 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#F7941D]/15 px-2.5 py-1 text-[11px] font-bold text-[#B86200]">
                      {person.experience}
                    </span>
                    {/* Molecule icon draws beside name on hover */}
                    <svg
                      viewBox="0 0 36 36"
                      className="h-7 w-7 text-[var(--c-orange)] opacity-40 transition-opacity group-hover:opacity-100"
                      fill="none"
                    >
                      <polygon
                        points="18,4 30,11 30,25 18,32 6,25 6,11"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <circle cx="18" cy="18" r="4" fill="currentColor" />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">{person.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--c-orange)]">
                    {person.role}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[var(--ink)]">{person.credential}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">{person.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. OUR PHILOSOPHY (Theme: Green #7AB929)
         =================================================================== */}
      <section
        className="relative overflow-hidden bg-white py-20"
      >
        <LeafMoleculeBg />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-[var(--c-green)]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#3F6B0B]">
                Our Philosophy
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Quality, <span style={{ color: "var(--c-green)" }}>Sustainability</span> &amp; Purpose
              </h2>
            </div>
            <Link
              href="/our-philosophy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3F6B0B] hover:underline"
            >
              Read Full Philosophy <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { title: "Mission", text: SITE_INFO.mission },
              { title: "Vision", text: SITE_INFO.vision },
              {
                title: "Sustainability",
                text: "Atom-economical routes, solvent recovery, and responsible manufacturing designed to protect our environment for future generations.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl border border-[#7AB929]/30 bg-white/90 p-7 shadow-xs"
              >
                <div className="mb-3 h-1 w-10 rounded-full bg-[var(--c-green)]" />
                <h3 className="text-xl font-bold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          4. PRODUCT CATEGORIES (Theme: Blue #0093D8)
         =================================================================== */}
      <section
        className="relative overflow-hidden bg-[#F8FAFC] py-20"
      >
        <RisingBubblesBg />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-[var(--c-blue)]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#006B9E]">
                622+ Catalog Products
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Product <span style={{ color: "var(--c-blue)" }}>Categories</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--c-blue)] hover:underline"
            >
              Browse All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const count = ALL_PRODUCTS.filter((p) => p.category === cat).length;
              return (
                <Link
                  key={cat}
                  href={`/products?category=${encodeURIComponent(cat)}`}
                  className="group relative rounded-2xl border border-[#0093D8]/20 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0093D8] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <svg
                      viewBox="0 0 40 40"
                      className="h-9 w-9 text-[var(--c-blue)]"
                      fill="none"
                    >
                      <polygon
                        points="20,4 34,12 34,28 20,36 6,28 6,12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="110"
                        className="transition-all duration-500 [stroke-dashoffset:0] group-hover:[stroke-dashoffset:220]"
                      />
                      <circle cx="20" cy="20" r="4" fill="currentColor" />
                    </svg>
                    <span className="rounded-full bg-[#0093D8]/10 px-2.5 py-1 text-xs font-bold text-[#006B9E]">
                      {count} items
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--ink)] group-hover:text-[var(--c-blue)]">
                    {cat}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--ink-muted)]">
                    Pharma &amp; fine chemical grade intermediates with full COA.
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. FEATURED PRODUCTS (Auto Right-to-Left Marquee + Modern Cards)
         =================================================================== */}
      <section className="relative overflow-hidden bg-white py-20">
        <PeriodicGridBg />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-[var(--c-blue)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--c-blue)]">
                Featured Building Blocks
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                High-Demand <span style={{ color: "var(--c-magenta)" }}>Intermediates</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--c-blue)] hover:underline"
            >
              Search Full 622-Item Catalog <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Full-Width Seamless Right-to-Left Auto Marquee */}
        <div className="relative w-full overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent"
          />

          <div className="animate-marquee-rtl gap-5 px-4">
            {marqueeProducts.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                href={`/products/${item.slug}`}
                className="group relative flex w-80 shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--c-blue)] hover:shadow-lg"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--c-blue)] to-[#38BDF8] opacity-75 transition-opacity group-hover:opacity-100" />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[var(--ink)] tabular-nums">
                      CAS {item.casNumber}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">{item.id}</span>
                  </div>

                  <h3 className="mt-3.5 line-clamp-2 text-base font-bold text-[var(--ink)] group-hover:text-[var(--c-blue)]">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">
                    {item.category}
                  </p>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] px-3 py-2 text-[11px]">
                    <span className="font-semibold text-[var(--ink-muted)]">Purity</span>
                    <span className="font-bold text-[var(--ink)]">{item.purity}</span>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs font-semibold text-[var(--c-blue)]">
                    <span>View Specs &amp; Quote</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          6. CUSTOM SYNTHESIS (Clean 3D Molecular Bg + Elevated Step Cards)
         =================================================================== */}
      <section className="relative overflow-hidden bg-[#F8FAFC] py-20">
        <Image
          src="/banners/bg-capabilities.webp"
          alt="3D catalytic molecular cluster background"
          fill
          className="object-cover object-right opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/92 to-transparent lg:w-3/5"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <span className="inline-block rounded-full bg-[var(--c-blue)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--c-blue)]">
                Custom Synthesis
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Fixed-Price Quotes &amp;{" "}
                <span style={{ color: "var(--c-red)" }}>Predictable</span> Timelines
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                {CUSTOM_SYNTHESIS_COPY.intro}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-4 py-2.5 text-xs font-semibold text-[var(--ink)] shadow-xs backdrop-blur-sm">
              <Lock className="h-4 w-4 text-[var(--c-magenta)]" />
              <span>Strict NDA Confidentiality</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOM_SYNTHESIS_COPY.steps.map((s) => (
              <div
                key={s.step}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--c-blue)] hover:shadow-md"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[var(--c-blue)] opacity-75 transition-opacity group-hover:opacity-100" />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--c-blue)]/10 text-xs font-extrabold text-[var(--c-blue)]">
                    {s.step}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-[var(--c-blue)]" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--ink)]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          8. QUALITY + MANUFACTURING (Split Showcase + Clean Metrics)
         =================================================================== */}
      <section className="relative overflow-hidden bg-white py-20">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-blue)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--c-blue)]">
                <Award className="h-3.5 w-3.5" />
                Quality &amp; Manufacturing
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
                Analytical <span style={{ color: "var(--c-purple)" }}>Precision</span> &amp; Scalable Infrastructure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                Every batch from gram-scale route scouting to multi-ton production is backed by
                in-house HPLC, GC-MS, NMR, and Karl Fischer verification at our Jeedimetla units.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {QUALITY_COUNTERS.map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-[var(--c-blue)]"
                  >
                    <div className="text-3xl font-extrabold text-[var(--c-blue)]">
                      <AnimatedCounter value={c.value} suffix={c.suffix} />
                    </div>
                    <p className="mt-1.5 text-sm font-bold text-[var(--ink)]">{c.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <Image
                  src="/banners/banner-3.webp"
                  alt="Varna Chems cleanroom chemical manufacturing reactors"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 px-4 py-2.5 shadow-md backdrop-blur-sm">
                  <p className="text-xs font-bold text-[var(--ink)]">
                    Phase V, IDA Jeedimetla • Hyderabad
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    Glass-Lined &amp; SS Reactors • Full COA &amp; EHS Compliance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          9. CTA BAND (Theme: All Colors — Aurora + Magnetic Button)
         =================================================================== */}
      <section className="relative overflow-hidden py-20">
        <AuroraMeshBg />
        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white/85 p-10 shadow-xl backdrop-blur-md sm:p-14">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-[var(--ink)]">
              <FlaskConical className="h-3.5 w-3.5 text-[var(--c-magenta)]" />
              <span>Grams • Kilograms • Commercial Tons</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-4xl">
              Need Custom Synthesis or{" "}
              <span style={{ color: "var(--c-orange)" }}>Bulk</span> Intermediates?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--ink-muted)] sm:text-base">
              Share your target CAS number, literature route, or custom specification. Our
              Hyderabad R&amp;D team responds within 24 hours.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact#enquiry">
                <MagneticButton className="inline-flex items-center gap-2 rounded-xl bg-[var(--c-magenta)] px-7 py-3.5 text-sm font-bold text-white shadow-lg">
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--c-blue)]"
              >
                <CheckCircle2 className="h-4 w-4 text-[var(--c-green)]" />
                <span>Browse 622 Products</span>
              </Link>
              <Link
                href="/custom-synthesis"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--c-orange)]"
              >
                <ShieldCheck className="h-4 w-4 text-[var(--c-orange)]" />
                <span>NDA Custom Synthesis</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
