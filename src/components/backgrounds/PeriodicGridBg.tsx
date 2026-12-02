"use client";

import React, { useState } from "react";
import { useReducedMotion } from "framer-motion";

const ELEMENTS = [
  { sym: "C", num: 6 },
  { sym: "N", num: 7 },
  { sym: "O", num: 8 },
  { sym: "F", num: 9 },
  { sym: "P", num: 15 },
  { sym: "S", num: 16 },
  { sym: "Cl", num: 17 },
  { sym: "Pd", num: 46 },
  { sym: "Br", num: 35 },
  { sym: "I", num: 53 },
  { sym: "B", num: 5 },
  { sym: "Li", num: 3 },
];

/**
 * Section 5 (Yellow): Periodic-table tile grid that lights up near the cursor.
 */
export function PeriodicGridBg() {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-4 gap-3 px-6 pt-8 sm:grid-cols-6 lg:grid-cols-12">
        {ELEMENTS.map((el, idx) => {
          const isLit = !prefersReduced && activeIdx === idx;
          return (
            <div
              key={el.sym}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              className={`pointer-events-auto rounded-lg border p-2 transition-colors duration-300 ${
                isLit
                  ? "border-[#FFC20E] bg-[#FFC20E]/25"
                  : "border-[#FFC20E]/25 bg-white/40"
              }`}
            >
              <div className="text-[10px] font-semibold text-[#1F2F3D]/50">{el.num}</div>
              <div className="text-sm font-bold text-[#1F2F3D]/70">{el.sym}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
