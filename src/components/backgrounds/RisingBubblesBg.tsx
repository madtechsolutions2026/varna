"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

const BUBBLES = [
  { left: "10%", size: 16, dur: 8, delay: 0 },
  { left: "24%", size: 28, dur: 11, delay: 1.4 },
  { left: "40%", size: 12, dur: 7, delay: 0.7 },
  { left: "58%", size: 22, dur: 9.5, delay: 2.1 },
  { left: "73%", size: 18, dur: 10, delay: 0.5 },
  { left: "87%", size: 26, dur: 12, delay: 1.8 },
];

/**
 * Section 4 (Blue): Rising laboratory bubbles in the background.
 */
export function RisingBubblesBg() {
  const prefersReduced = useReducedMotion();
  const { ref, inView } = useInViewport();

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BUBBLES.map((b, i) => (
        <motion.div
          key={i}
          style={{ left: b.left, width: b.size, height: b.size, bottom: "-36px" }}
          className="absolute rounded-full border border-[#0093D8]/35 bg-[#0093D8]/10"
          animate={
            prefersReduced || !inView
              ? undefined
              : {
                  y: [0, -520],
                  opacity: [0, 0.75, 0],
                }
          }
          transition={{ duration: b.dur, delay: b.delay, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
