"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { CAPABILITIES_LIST } from "@/data/siteContent";

/**
 * Interactive reaction-type chip grid with live filter/search, wave cascade entry,
 * and subtle neighbor-repel on hover.
 */
export function CapabilitiesMatrix({ showSearch = true }: { showSearch?: boolean }) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAPABILITIES_LIST;
    return CAPABILITIES_LIST.filter((c) => c.toLowerCase().includes(q));
  }, [query]);

  return (
    <div>
      {showSearch && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter reaction capabilities (e.g., Bromination)..."
              aria-label="Filter reaction capabilities"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-[var(--ink)] shadow-xs focus:border-[var(--c-blue)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <span className="text-xs font-semibold text-[var(--c-blue)]">
            Showing {filtered.length} of {CAPABILITIES_LIST.length} capabilities
          </span>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-8 text-center">
          <p className="text-sm font-medium text-[var(--ink-muted)]">
            No capabilities match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-3 rounded-lg bg-[var(--c-blue)] px-4 py-1.5 text-xs font-semibold text-white"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2.5">
          {filtered.map((cap, idx) => {
            const isHovered = hoveredIdx === idx;
            // Subtle repel for immediate neighbors
            let repelX = 0;
            if (!prefersReduced && hoveredIdx !== null && !isHovered) {
              const diff = idx - hoveredIdx;
              if (Math.abs(diff) <= 2) {
                repelX = diff < 0 ? -4 : 4;
              }
            }

            return (
              <motion.span
                key={cap}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReduced ? 0 : Math.min(idx * 0.015, 0.45),
                }}
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        x: repelX,
                        scale: isHovered ? 1.05 : 1,
                      }
                }
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`cursor-default rounded-full border px-3.5 py-2 text-xs font-semibold transition-shadow sm:text-sm ${
                  isHovered
                    ? "border-[var(--c-blue)] bg-[var(--c-blue)] text-white shadow-[0_0_20px_rgba(0,147,216,0.28)]"
                    : "border-slate-200 bg-white text-[var(--ink)] hover:border-[var(--c-blue)]"
                }`}
              >
                {cap}
              </motion.span>
            );
          })}
        </div>
      )}
    </div>
  );
}
