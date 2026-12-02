import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Leaf, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "Our Philosophy",
  description:
    "Varna Chems' mission, vision, and commitment to quality, sustainability, and customer satisfaction.",
};

export default function OurPhilosophyPage() {
  return (
    <div className="relative overflow-hidden bg-white">
      <section className="relative overflow-hidden border-b border-slate-100 bg-white py-12 md:py-20">
        <Image
          src="/banners/bg-philosophy.webp"
          alt="3D botanical molecular double helix on white"
          fill
          priority
          className="hidden object-cover object-right contrast-[1.05] md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-full bg-gradient-to-r from-white via-white/95 to-transparent md:block lg:w-3/5"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-blue)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--c-blue)]">
            <Leaf className="h-3.5 w-3.5" />
            Our Philosophy
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Cleaner Chemistry, <span style={{ color: "var(--c-green)" }}>Reproducible</span> Value
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[var(--ink-muted)]">
            We support the complete chemical lifecycle—from early process development and
            responsible procurement to reliable commercial supply chain execution—delivering
            cost-effective, reproducible, on-spec, and on-time solutions.
          </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
            <h2 className="text-xl font-bold text-[var(--ink)]">Our Mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
              {SITE_INFO.mission}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs">
            <h2 className="text-xl font-bold text-[var(--ink)]">Our Vision</h2>
            <p className="mt-3 text-base font-semibold italic text-[var(--c-magenta)]">
              &ldquo;{SITE_INFO.vision}&rdquo;
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-9">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
            <ShieldCheck className="h-5 w-5 text-[var(--c-blue)]" />
            <span>Quality Is Our Greatest Asset</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
            Our commitment to quality spans R&amp;D, manufacturing, raw material suppliers, and
            service partners—ensuring 100% customer satisfaction through:
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Reproducible process parameters from gram to commercial ton scale",
              "Comprehensive analytical verification (HPLC, GC-MS, NMR, KF)",
              "Environmentally friendlier synthesis and responsible waste minimization",
              "Strict IP protection, global logistics, and on-time delivery",
            ].map((goal) => (
              <li key={goal} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--c-blue)]" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--c-blue)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              Partner With Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
