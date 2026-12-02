"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

const PARTICLES = [
  { left: "8%", top: "20%", size: 22, dur: 9, delay: 0 },
  { left: "22%", top: "72%", size: 18, dur: 11, delay: 1.2 },
  { left: "48%", top: "14%", size: 26, dur: 12, delay: 0.6 },
  { left: "76%", top: "68%", size: 20, dur: 10, delay: 1.8 },
  { left: "88%", top: "28%", size: 24, dur: 13, delay: 0.3 },
];

/**
 * Section 3 (Green): Drifting leaf-and-molecule particles for sustainability theme.
 */
export function LeafMoleculeBg() {
  const prefersReduced = useReducedMotion();
  const { ref, inView } = useInViewport();

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 32 32"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          className="absolute opacity-25"
          animate={
            prefersReduced || !inView
              ? undefined
              : {
                  y: [0, -18, 0],
                  x: [0, 10, 0],
                  rotate: [0, 14, -8, 0],
                }
          }
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M26 6C14 6 6 14 6 26c12 0 20-8 20-20Z"
            fill="none"
            stroke="#7AB929"
            strokeWidth="2"
          />
          <circle cx="16" cy="16" r="3" fill="#7AB929" />
        </motion.svg>
      ))}
    </div>
  );
}
