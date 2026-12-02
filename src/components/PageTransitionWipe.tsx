"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WIPE_COLORS = [
  "var(--c-orange)",
  "var(--c-yellow)",
  "var(--c-green)",
  "var(--c-blue)",
  "var(--c-magenta)",
];

/**
 * Logo-spectrum colour wipe when navigating between App Router pages.
 */
export function PageTransitionWipe({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    setWiping(true);
    const timer = setTimeout(() => setWiping(false), 480);
    return () => clearTimeout(timer);
  }, [pathname, prefersReduced]);

  return (
    <>
      <AnimatePresence>
        {wiping && !prefersReduced && (
          <motion.div
            key={`wipe-${pathname}`}
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 0.48, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[70] flex origin-left"
          >
            {WIPE_COLORS.map((col, idx) => (
              <div
                key={idx}
                className="h-full flex-1 opacity-25"
                style={{ backgroundColor: col }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
