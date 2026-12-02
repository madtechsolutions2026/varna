import type { Metadata } from "next";
import Image from "next/image";
import { Lock, ShieldCheck } from "lucide-react";
import { CUSTOM_SYNTHESIS_COPY } from "@/data/siteContent";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Custom Synthesis",
  description:
    "Fixed-price custom chemical synthesis with timeline estimates and strict confidentiality for pharma and fine chemical industries.",
};

export default function CustomSynthesisPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-100 bg-white py-12 md:py-20">
        <Image
          src="/banners/bg-capabilities.webp"
          alt="3D catalytic molecular cluster for custom synthesis"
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
          <span className="inline-block rounded-full bg-[var(--c-blue)]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--c-blue)]">
            Custom Synthesis
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Bespoke Route Design &amp; <span style={{ color: "var(--c-magenta)" }}>Fixed-Price</span> Quotes
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)]">
            {CUSTOM_SYNTHESIS_COPY.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {CUSTOM_SYNTHESIS_COPY.namedReactions.map((rxn) => (
              <span
                key={rxn}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)]"
              >
                {rxn}
              </span>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            {CUSTOM_SYNTHESIS_COPY.steps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="text-xs font-bold text-[var(--c-blue)]">STEP {s.step}</span>
                <h2 className="mt-1 text-lg font-bold text-[var(--ink)]">{s.title}</h2>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">{s.detail}</p>
              </div>
            ))}

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
                <Lock className="h-4 w-4 text-[var(--c-blue)]" />
                <span>Confidentiality Guarantee</span>
              </div>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                {CUSTOM_SYNTHESIS_COPY.confidentiality}
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[var(--ink)]">
                <ShieldCheck className="h-4 w-4 text-[var(--c-blue)]" />
                <span>Mutual NDA executed prior to structure exchange</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultProduct="Custom Synthesis Project"
              title="Request Fixed-Price Custom Synthesis Quote"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
