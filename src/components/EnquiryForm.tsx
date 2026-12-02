"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, MessageCircle, Send, Trash2 } from "lucide-react";
import { SITE_INFO } from "@/data/siteContent";
import { useQuoteCart } from "./QuoteCartContext";

const enquirySchema = z.object({
  company: z.string().min(2, "Company / organization name is required"),
  name: z.string().min(2, "Your name is required"),
  email: z.string().email("Please enter a valid work email"),
  phone: z.string().min(7, "Please enter a valid phone or WhatsApp number"),
  productOrReaction: z.string().min(2, "Please specify a product, CAS #, or reaction"),
  scale: z.enum(["Grams (g)", "Kilograms (kg)", "Metric Tons (MT)"]),
  message: z.string().optional(),
  ndaRequired: z.boolean().optional(),
  website: z.string().optional(), // Honeypot field
});

type EnquiryValues = z.infer<typeof enquirySchema>;

export function EnquiryForm({
  defaultProduct = "",
  title = "Send Technical / Quote Enquiry",
}: {
  defaultProduct?: string;
  title?: string;
}) {
  const { items, removeItem, clearItems } = useQuoteCart();
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      scale: "Kilograms (kg)",
      ndaRequired: true,
      productOrReaction: defaultProduct,
      website: "",
    },
  });

  useEffect(() => {
    if (defaultProduct) {
      setValue("productOrReaction", defaultProduct);
    } else if (items.length > 0) {
      setValue(
        "productOrReaction",
        items.map((i) => `${i.name} (CAS ${i.casNumber})`).join("; ")
      );
    }
  }, [defaultProduct, items, setValue]);

  const onSubmit = async (values: EnquiryValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Unable to send enquiry. Please try WhatsApp or email.");
        return;
      }
      setSubmittedRef(data.referenceId || "VC-RFQ-2025");
      if (items.length > 0) clearItems();
      reset();
    } catch {
      setServerError("Network error. Please reach us directly at info@varnachems.com.");
    }
  };

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[#7AB929]/40 bg-[#7AB929]/10 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#16834A]" />
          <div>
            <h3 className="text-xl font-bold text-[var(--ink)]">Enquiry Received</h3>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Reference ID: <span className="font-semibold text-[var(--ink)]">{submittedRef}</span>
            </p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Our technical team in Hyderabad will respond with feasibility, fixed pricing, and
              timeline estimates within 24 business hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedRef(null)}
              className="mt-5 rounded-lg bg-[var(--c-blue)] px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <h3 className="text-xl font-bold text-[var(--ink)]">{title}</h3>
      <p className="mt-1 text-sm text-[var(--ink-muted)]">
        Fixed-price custom synthesis &amp; catalog quotes under strict confidentiality.
      </p>

      {/* Quote List Preview if populated */}
      {items.length > 0 && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--ink)]">
            <span>Selected Quote List ({items.length})</span>
            <button
              type="button"
              onClick={clearItems}
              className="text-[var(--c-magenta)] hover:underline"
            >
              Clear all
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {items.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-[var(--ink)]"
              >
                {item.name}
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="text-slate-400 hover:text-[var(--c-red)]"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        {...register("website")}
        className="hidden"
      />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
            Company / Organization *
          </label>
          <input
            type="text"
            {...register("company")}
            placeholder="e.g., Deccan Pharma Labs"
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
          />
          {errors.company && (
            <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.company.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
            Contact Name *
          </label>
          <input
            type="text"
            {...register("name")}
            placeholder="Dr. / Mr. / Ms."
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
            Work Email *
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="procurement@company.com"
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            {...register("phone")}
            placeholder="+91 90300 00693"
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[var(--c-magenta)]">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
            Product Name / CAS # / Reaction *
          </label>
          <input
            type="text"
            {...register("productOrReaction")}
            placeholder="e.g., 2-Aminopyridine (504-29-0) or Custom Synthesis"
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
          />
          {errors.productOrReaction && (
            <p className="mt-1 text-xs text-[var(--c-magenta)]">
              {errors.productOrReaction.message}
            </p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
            Required Scale
          </label>
          <select
            {...register("scale")}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
          >
            <option value="Grams (g)">Grams (g)</option>
            <option value="Kilograms (kg)">Kilograms (kg)</option>
            <option value="Metric Tons (MT)">Metric Tons (MT)</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-semibold text-[var(--ink)]">
          Specifications / Target Timeline
        </label>
        <textarea
          rows={3}
          {...register("message")}
          placeholder="Purity %, route preference, or delivery schedule..."
          className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[var(--c-blue)] focus:outline-none"
        />
      </div>

      <label className="mt-4 flex items-center gap-2 text-xs text-[var(--ink-muted)]">
        <input type="checkbox" {...register("ndaRequired")} className="rounded border-slate-300" />
        <span>Request mutual NDA prior to sharing proprietary structures or procedures</span>
      </label>

      {serverError && (
        <p className="mt-3 rounded-lg bg-[var(--c-magenta)]/10 px-3 py-2 text-xs font-medium text-[var(--c-magenta)]">
          {serverError}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--c-magenta)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60"
        >
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          <span>{isSubmitting ? "Submitting..." : "Submit Enquiry"}</span>
        </button>

        <a
          href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
            "Hello Varna Chems, I would like to request a quote."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[#25D366]"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          <span>WhatsApp Direct</span>
        </a>
      </div>
    </form>
  );
}
