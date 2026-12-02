"use client";

import React from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { ProductRecord } from "@/lib/products";
import { useQuoteCart } from "./QuoteCartContext";

export function ProductDetailActions({ product }: { product: ProductRecord }) {
  const { addItem, removeItem, hasItem } = useQuoteCart();
  const inQuote = hasItem(product.id);

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <Link
        href="#product-enquiry"
        className="rounded-xl bg-[var(--c-magenta)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:opacity-95"
      >
        Request Quote
      </Link>
      <button
        type="button"
        onClick={() =>
          inQuote
            ? removeItem(product.id)
            : addItem({
                id: product.id,
                name: product.name,
                casNumber: product.casNumber,
                slug: product.slug,
              })
        }
        className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-semibold ${
          inQuote
            ? "border-[#7AB929] bg-[#7AB929]/15 text-[#3F6B0B]"
            : "border-slate-300 bg-white text-[var(--ink)]"
        }`}
      >
        {inQuote ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        <span>{inQuote ? "Added to Quote List" : "Add to Quote List"}</span>
      </button>
    </div>
  );
}
