"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

const RINGS = [
  { left: "6%", top: "12%", dur: 14 },
  { left: "82%", top: "18%", dur: 17 },
  { left: "14%", top: "74%", dur: 19 },
  { left: "76%", top: "72%", dur: 15 },
];

/**
 * Section 7 (Purple): Floating molecular-structure field behind Capabilities chips.
 */
export function FloatingMoleculesBg() {
  const prefersReduced = useReducedMotion();
  const { ref, inView } = useInViewport();

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {RINGS.map((r, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 80 80"
          style={{ left: r.left, top: r.top }}
          className="absolute h-24 w-24 opacity-[0.14]"
          animate={
            prefersReduced || !inView
              ? undefined
              : { y: [0, -14, 0], rotate: [0, 12, 0] }
          }
          transition={{ duration: r.dur, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon
            points="40,8 68,24 68,56 40,72 12,56 12,24"
            fill="none"
            stroke="#6A3F9A"
            strokeWidth="2.5"
          />
          <circle cx="40" cy="40" r="14" fill="none" stroke="#6A3F9A" strokeWidth="1.5" strokeDasharray="4 4" />
        </motion.svg>
      ))}
    </div>
  );
}
