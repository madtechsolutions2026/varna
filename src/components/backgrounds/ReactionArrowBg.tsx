"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Section 6 (Red): Reaction arrow (Reactants -> Product) that draws itself on scroll.
 */
export function ReactionArrowBg() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const pathLength = useTransform(scrollYProgress, [0.15, 0.7], [0, 1]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 1000 180"
        className="mx-auto mt-10 w-full max-w-5xl opacity-25"
        fill="none"
      >
        <text x="40" y="95" fill="#E8412C" fontSize="18" fontWeight="700">
          REACTANTS (Ar-X + Nu)
        </text>
        <motion.path
          d="M 270 90 L 720 90 M 700 74 L 724 90 L 700 106"
          stroke="#E8412C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={prefersReduced ? 1 : undefined}
          style={prefersReduced ? undefined : { pathLength }}
        />
        <text x="748" y="95" fill="#E8412C" fontSize="18" fontWeight="700">
          TARGET PRODUCT
        </text>
      </svg>
    </div>
  );
}
