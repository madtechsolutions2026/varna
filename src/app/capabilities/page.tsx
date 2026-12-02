import type { Metadata } from "next";
import Image from "next/image";
import { CapabilitiesMatrix } from "@/components/CapabilitiesMatrix";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Explore Varna Chems' 42+ specialized organic reaction capabilities from gram R&D to commercial ton scale.",
};

export default function CapabilitiesPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-100 bg-white py-12 md:py-20">
        <Image
          src="/banners/bg-capabilities.webp"
          alt="3D catalytic molecular reaction cluster on white"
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
            Technical Capabilities
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Chemical Reaction <span style={{ color: "var(--c-purple)" }}>Matrix</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[var(--ink-muted)]">
            Filter our validated reaction portfolio across halogenations, couplings,
            heterocyclic ring synthesis, reductions, and oxidations.
          </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <CapabilitiesMatrix showSearch />
      </section>
    </div>
  );
}
