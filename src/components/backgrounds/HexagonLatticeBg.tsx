"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

/**
 * Section 2 (Orange): Slowly rotating aromatic hexagon lattice background.
 */
export function HexagonLatticeBg() {
  const prefersReduced = useReducedMotion();
  const { ref, inView } = useInViewport();

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.svg
        viewBox="0 0 600 600"
        className="absolute -right-24 -top-24 h-[520px] w-[520px] opacity-[0.14]"
        animate={prefersReduced || !inView ? undefined : { rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <pattern id="hex-orange" width="60" height="52" patternUnits="userSpaceOnUse">
            <polygon
              points="30,2 56,15 56,39 30,50 4,39 4,15"
              fill="none"
              stroke="#F7941D"
              strokeWidth="1.4"
            />
          </pattern>
        </defs>
        <circle cx="300" cy="300" r="280" fill="url(#hex-orange)" />
      </motion.svg>
    </div>
  );
}
