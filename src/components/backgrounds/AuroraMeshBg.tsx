"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

/**
 * Section 9 & Products Hero: Slow multicolor aurora mesh from the Varna Chems logo spectrum.
 */
export function AuroraMeshBg({ subtle = false }: { subtle?: boolean }) {
  const prefersReduced = useReducedMotion();
  const { ref, inView } = useInViewport();

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className={`absolute -left-24 -top-24 h-96 w-96 rounded-full blur-3xl ${
          subtle ? "opacity-20" : "opacity-30"
        }`}
        style={{ background: "radial-gradient(circle, #F7941D 0%, transparent 70%)" }}
        animate={prefersReduced || !inView ? undefined : { x: [0, 36, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute right-0 top-0 h-96 w-96 rounded-full blur-3xl ${
          subtle ? "opacity-20" : "opacity-30"
        }`}
        style={{ background: "radial-gradient(circle, #0093D8 0%, transparent 70%)" }}
        animate={prefersReduced || !inView ? undefined : { x: [0, -32, 0], y: [0, 24, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute bottom-0 left-1/3 h-80 w-80 rounded-full blur-3xl ${
          subtle ? "opacity-15" : "opacity-25"
        }`}
        style={{ background: "radial-gradient(circle, #C2185B 0%, transparent 70%)" }}
        animate={prefersReduced || !inView ? undefined : { x: [0, 28, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
