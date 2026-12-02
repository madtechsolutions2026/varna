import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/siteContent";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Varna Chems in IDA Jeedimetla, Hyderabad for product quotes, custom synthesis RFQs, and technical enquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-100 bg-white py-12 md:py-16">
        <Image
          src="/banners/bg-products.webp"
          alt="3D crystalline molecular structure on white"
          fill
          priority
          className="hidden object-cover object-right opacity-75 md:block"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-full bg-gradient-to-r from-white via-white/95 to-transparent md:block lg:w-3/5"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
          <span className="inline-block rounded-full bg-[var(--c-blue)]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#006B9E]">
            Contact Varna Chems
          </span>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
            Request a <span style={{ color: "var(--c-orange)" }}>Quote</span> or Visit Our Hyderabad Units
          </h1>
          </div>
        </div>
      </section>

      <section id="enquiry" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-bold text-[var(--ink)]">Direct Channels</h2>
              <div className="mt-4 space-y-3 text-sm text-[var(--ink-muted)]">
                {SITE_INFO.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 font-medium text-[var(--ink)] hover:text-[var(--c-blue)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--c-blue)]" />
                    <span>{ph}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-2.5 font-medium text-[var(--ink)] hover:text-[var(--c-magenta)]"
                >
                  <Mail className="h-4 w-4 text-[var(--c-magenta)]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>
            </div>

            {[SITE_INFO.addresses.registered, SITE_INFO.addresses.manufacturing].map((addr, idx) => (
              <div
                key={addr.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className={`mt-0.5 h-5 w-5 shrink-0 ${
                      idx === 0 ? "text-[var(--c-orange)]" : "text-[var(--c-green)]"
                    }`}
                  />
                  <div>
                    <h3 className="text-base font-bold text-[var(--ink)]">{addr.title}</h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {addr.lines.join(" ")}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-xs font-medium text-slate-500">
                  TODO: Embed Google Maps iframe for {addr.title} (Jeedimetla, Hyderabad)
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
