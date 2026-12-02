"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

/**
 * Pauses heavy canvas/SVG loops when an element scrolls off-screen
 * to keep CPU/GPU usage low and Lighthouse performance 90+.
 */
export function useInViewport(rootMargin = "120px") {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

/**
 * Top scroll progress bar using the full Varna Chems logo spectrum.
 */
export function ScrollProgressSpectrum() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left spectrum-bar pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Desktop-only atom dot + orbit ring cursor that expands over clickable elements.
 */
export function AtomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    setEnabled(true);
    document.body.classList.add("has-atom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("a, button, input, select, textarea, [role='button']");
      setHovered(Boolean(clickable));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      document.body.classList.remove("has-atom-cursor");
      window.removeEventListener("mousemove", onMove);
    };
  }, [prefersReduced, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--c-blue)]"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--c-magenta)]/70"
        animate={{
          width: hovered ? 40 : 24,
          height: hovered ? 40 : 24,
          borderColor: hovered ? "var(--c-orange)" : "rgba(194, 24, 91, 0.65)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}

/**
 * Word-by-word reveal for headlines.
 */
export function WordReveal({
  text,
  className = "",
  delay = 0,
  highlightWord,
  highlightColor = "var(--c-blue)",
}: {
  text: string;
  className?: string;
  delay?: number;
  highlightWord?: string;
  highlightColor?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return (
      <span className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            style={word === highlightWord ? { color: highlightColor } : undefined}
          >
            {word}
            {idx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
          <motion.span
            className="inline-block"
            style={word === highlightWord ? { color: highlightColor } : undefined}
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.45,
              delay: delay + idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/**
 * Magnetic CTA button that subtly pulls toward the cursor on hover.
 */
export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const prefersReduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 250, damping: 18 });
  const sy = useSpring(my, { stiffness: 250, damping: 18 });

  return (
    <motion.button
      type={type}
      onClick={onClick}
      style={prefersReduced ? undefined : { x: sx, y: sy }}
      onMouseMove={(e) => {
        if (prefersReduced) return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left - rect.width / 2) * 0.22);
        my.set((e.clientY - rect.top - rect.height / 2) * 0.22);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
