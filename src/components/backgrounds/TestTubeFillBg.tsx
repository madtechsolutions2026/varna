"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Section 8 (Teal / Ink): Test tube filling with liquid as the user scrolls.
 */
export function TestTubeFillBg() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const fillHeight = useTransform(scrollYProgress, [0.15, 0.75], ["12%", "86%"]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute right-8 top-1/2 hidden h-64 w-16 -translate-y-1/2 overflow-hidden rounded-b-full rounded-t-lg border-2 border-[#1F2F3D]/20 bg-white/60 lg:block">
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0093D8]/35 to-[#7AB929]/35"
          style={{ height: prefersReduced ? "72%" : fillHeight }}
        />
      </div>
    </div>
  );
}
