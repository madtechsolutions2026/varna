"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import Fuse from "fuse.js";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileSpreadsheet,
  FileText,
  Plus,
  Search,
  X,
} from "lucide-react";
import {
  ALL_PRODUCTS,
  PRODUCT_CATEGORIES,
  PRODUCT_INDUSTRIES,
  ProductRecord,
} from "@/lib/products";
import { loadCustomProducts } from "@/lib/customProducts";
import { SITE_INFO } from "@/data/siteContent";
import { useQuoteCart } from "./QuoteCartContext";

const PAGE_SIZE = 24;

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={i} className="rounded bg-[var(--c-yellow)]/45 px-0.5 text-[var(--ink)]">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function ProductsBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReduced = useReducedMotion();
  const { addItem, removeItem, hasItem, items } = useQuoteCart();

  const inputRef = useRef<HTMLInputElement | null>(null);
  const [rawQuery, setRawQuery] = useState(searchParams.get("q") ?? "");
  const [debouncedQuery, setDebouncedQuery] = useState(rawQuery);
  const [category, setCategory] = useState(searchParams.get("category") ?? "All");
  const [industry, setIndustry] = useState("All");
  const [sortAZ, setSortAZ] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [customProducts, setCustomProducts] = useState<ProductRecord[]>([]);

  useEffect(() => {
    setCustomProducts(loadCustomProducts());
  }, []);

  const combinedProducts = useMemo(
    () => [...customProducts, ...ALL_PRODUCTS],
    [customProducts]
  );

  // Debounce search input (180ms)
  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedQuery(rawQuery);
      setPage(1);
    }, 180);
    return () => clearTimeout(id);
  }, [rawQuery]);

  // Sync ?q= to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery.trim()) params.set("q", debouncedQuery.trim());
    if (category !== "All") params.set("category", category);
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }, [debouncedQuery, category, router]);

  // "/" shortcut to focus search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(combinedProducts, {
        keys: ["name", "casNumber", "formula", "category", "applications"],
        threshold: 0.32,
        ignoreLocation: true,
      }),
    [combinedProducts]
  );

  const filtered = useMemo(() => {
    let list: ProductRecord[] = debouncedQuery.trim()
      ? fuse.search(debouncedQuery.trim()).map((r) => r.item)
      : combinedProducts;

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }
    if (industry !== "All") {
      list = list.filter((p) => p.industries.includes(industry));
    }

    if (!debouncedQuery.trim()) {
      list = [...list].sort((a, b) =>
        sortAZ === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
      );
    }
    return list;
  }, [debouncedQuery, category, industry, sortAZ, fuse]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const copyCas = async (id: string, cas: string) => {
    try {
      await navigator.clipboard.writeText(cas);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
    } catch {
      // Ignore clipboard errors
    }
  };

  const clearAll = () => {
    setRawQuery("");
    setDebouncedQuery("");
    setCategory("All");
    setIndustry("All");
    setPage(1);
    inputRef.current?.focus();
  };

  return (
    <div className="bg-white">
      {/* Animated Products Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-12 md:py-16">
        <Image
          src="/banners/bg-products.webp"
          alt="3D crystalline hexagonal benzene and pyridine molecular array"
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
            <span className="inline-block rounded-full bg-[var(--c-blue)]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#006B9E]">
              622+ Specialty Intermediates
            </span>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl">
              Product <span style={{ color: "var(--c-blue)" }}>Catalog</span>
            </h1>
            <p className="mt-3 text-sm text-[var(--ink-muted)] sm:text-base">
              Instant search across product name, CAS number, formula, category, and
              applications. Press <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 text-xs font-bold">/</kbd> to focus search.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={SITE_INFO.downloads.pdf}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--c-magenta)] px-4 py-2.5 text-xs font-semibold text-white shadow-xs"
              >
                <FileText className="h-4 w-4" />
                Product List (PDF)
              </a>
              <a
                href={SITE_INFO.downloads.excel}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-[#16834A] px-4 py-2.5 text-xs font-semibold text-white shadow-xs"
              >
                <FileSpreadsheet className="h-4 w-4" />
                Product List (Excel)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Dedicated Search & Filter Bar */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                ref={inputRef}
                type="text"
                value={rawQuery}
                onChange={(e) => setRawQuery(e.target.value)}
                placeholder="Search by chemical name, CAS # (e.g. 504-29-0), formula, or application..."
                aria-label="Search products"
                className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-10 text-sm text-[var(--ink)] shadow-sm focus:border-[var(--c-blue)] focus:outline-none"
              />
              {rawQuery && (
                <button
                  type="button"
                  onClick={() => setRawQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-3">
              <select
                value={industry}
                onChange={(e) => {
                  setIndustry(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by industry"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3.5 text-sm text-[var(--ink)] focus:border-[var(--c-blue)] focus:outline-none"
              >
                {PRODUCT_INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>
                    Industry: {ind}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={sortAZ}
                onChange={(e) => setSortAZ(e.target.value as "asc" | "desc")}
                aria-label="Sort order"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3.5 text-sm text-[var(--ink)] focus:border-[var(--c-blue)] focus:outline-none"
              >
                <option value="asc">Sort: A – Z</option>
                <option value="desc">Sort: Z – A</option>
              </select>
            </div>
          </div>

          {/* Category Chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {PRODUCT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[var(--c-blue)] text-white"
                      : "border border-slate-200 bg-white text-[var(--ink-muted)] hover:border-[var(--c-blue)] hover:text-[var(--ink)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            {(rawQuery || category !== "All" || industry !== "All") && (
              <button
                type="button"
                onClick={clearAll}
                className="ml-1 text-xs font-semibold text-[var(--c-magenta)] hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Results Header */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <motion.p
            key={filtered.length}
            initial={prefersReduced ? false : { opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-semibold text-[var(--ink)]"
          >
            Showing {filtered.length} of {combinedProducts.length} products
          </motion.p>

          {items.length > 0 && (
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--c-magenta)] px-4 py-2 text-xs font-bold text-white"
            >
              Send Combined Quote ({items.length}) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
            <h2 className="text-lg font-bold text-[var(--ink)]">
              No catalog match for &ldquo;{debouncedQuery || category}&rdquo;
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              We custom-synthesize intermediates from grams to commercial tons.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact#enquiry"
                className="rounded-xl bg-[var(--c-magenta)] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Request this product
              </Link>
              <button
                type="button"
                onClick={clearAll}
                className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink)]"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((product) => {
                const inQuote = hasItem(product.id);
                return (
                  <div
                    key={product.id}
                    className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[var(--c-blue)] hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-muted)]">
                          {product.category}
                        </span>
                        {/* Molecule icon draws on hover */}
                        <svg
                          viewBox="0 0 32 32"
                          className="h-6 w-6 shrink-0 text-[var(--c-blue)] opacity-35 transition-opacity group-hover:opacity-100"
                          fill="none"
                        >
                          <polygon
                            points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                        </svg>
                      </div>

                      <Link href={`/products/${product.slug}`} className="mt-3 block">
                        <h2 className="text-base font-bold text-[var(--ink)] group-hover:text-[var(--c-blue)]">
                          <HighlightMatch text={product.name} query={debouncedQuery} />
                        </h2>
                      </Link>

                      <div className="mt-2 flex items-center gap-2">
                        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-semibold text-[var(--ink)] tabular-nums">
                          CAS: <HighlightMatch text={product.casNumber} query={debouncedQuery} />
                        </span>
                        <button
                          type="button"
                          onClick={() => copyCas(product.id, product.casNumber)}
                          aria-label={`Copy CAS ${product.casNumber}`}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ink-muted)] hover:text-[var(--c-blue)]"
                        >
                          {copiedId === product.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#16834A]" />
                              <span className="text-[#16834A]">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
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
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          inQuote
                            ? "bg-[#7AB929]/15 text-[#3F6B0B]"
                            : "bg-slate-100 text-[var(--ink)] hover:bg-slate-200"
                        }`}
                      >
                        {inQuote ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        <span>{inQuote ? "In Quote List" : "Quote List"}</span>
                      </button>

                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--c-blue)] px-3 py-1.5 text-xs font-semibold text-white opacity-90 transition-all group-hover:opacity-100"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-3 text-xs font-semibold text-[var(--ink-muted)]">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
