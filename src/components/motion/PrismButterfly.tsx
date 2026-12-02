"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Realistic 3D-shaded iridescent Varna prism butterfly that moves around the entire
 * website across every page, combining scroll-linked flight with gentle ambient drift.
 */
export function PrismButterfly() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 20,
    restDelta: 0.001,
  });

  const [ambient, setAmbient] = useState({ x: 0, y: 0, rot: 0 });

  useEffect(() => {
    if (prefersReduced) return;
    let t = 0;
    const id = setInterval(() => {
      t += 0.04;
      setAmbient({
        x: Math.sin(t * 0.9) * 24,
        y: Math.cos(t * 1.3) * 16,
        rot: Math.sin(t * 0.7) * 8,
      });
    }, 50);
    return () => clearInterval(id);
  }, [prefersReduced]);

  const scrollX = useTransform(
    smoothScroll,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    ["72vw", "12vw", "74vw", "16vw", "70vw", "44vw"]
  );
  const scrollY = useTransform(
    smoothScroll,
    [0, 0.25, 0.5, 0.75, 1],
    ["14vh", "32vh", "20vh", "40vh", "24vh"]
  );
  const scrollRotate = useTransform(
    smoothScroll,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [-16, 18, -14, 15, -12, 6]
  );

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: scrollX, y: scrollY, rotate: scrollRotate, perspective: 600 }}
      className="pointer-events-none fixed left-0 top-0 z-30"
    >
      <motion.div
        animate={{ x: ambient.x, y: ambient.y, rotate: ambient.rot }}
        transition={{ duration: 0.15, ease: "linear" }}
        className="drop-shadow-[0_14px_22px_rgba(31,47,61,0.22)]"
      >
        <svg viewBox="0 0 140 120" className="h-20 w-24 sm:h-24 sm:w-28 lg:h-28 lg:w-32" fill="none">
          <defs>
            <linearGradient id="wing-orange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFC20E" />
              <stop offset="55%" stopColor="#F7941D" />
              <stop offset="100%" stopColor="#E8412C" />
            </linearGradient>
            <linearGradient id="wing-purple" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E8412C" />
              <stop offset="50%" stopColor="#C2185B" />
              <stop offset="100%" stopColor="#6A3F9A" />
            </linearGradient>
            <linearGradient id="wing-green" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B8E650" />
              <stop offset="60%" stopColor="#7AB929" />
              <stop offset="100%" stopColor="#0093D8" />
            </linearGradient>
            <linearGradient id="wing-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#0093D8" />
              <stop offset="100%" stopColor="#6A3F9A" />
            </linearGradient>
            <linearGradient id="body-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1F2F3D" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* Left Forewing & Hindwing */}
          <motion.g
            style={{ transformOrigin: "70px 58px" }}
            animate={{ scaleX: [1, 0.28, 1], skewY: [0, -6, 0] }}
            transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M68 54 C46 18, 12 12, 10 34 C9 48, 32 58, 66 58 Z"
              fill="url(#wing-orange)"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            <path
              d="M66 60 C38 60, 18 72, 26 92 C34 108, 58 92, 68 68 Z"
              fill="url(#wing-purple)"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            {/* Delicate wing veins */}
            <path
              d="M64 55 Q38 36 18 32 M64 56 Q38 48 22 46 M64 62 Q42 74 32 88"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Right Forewing & Hindwing */}
          <motion.g
            style={{ transformOrigin: "70px 58px" }}
            animate={{ scaleX: [1, 0.28, 1], skewY: [0, 6, 0] }}
            transition={{ duration: 0.42, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M72 54 C94 18, 128 12, 130 34 C131 48, 108 58, 74 58 Z"
              fill="url(#wing-green)"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            <path
              d="M74 60 C102 60, 122 72, 114 92 C106 108, 82 92, 72 68 Z"
              fill="url(#wing-blue)"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            {/* Delicate wing veins */}
            <path
              d="M76 55 Q102 36 122 32 M76 56 Q102 48 118 46 M76 62 Q98 74 108 88"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Realistic Thorax, Abdomen & Antennae */}
          <ellipse cx="70" cy="46" rx="3.2" ry="4" fill="url(#body-grad)" />
          <ellipse cx="70" cy="58" rx="3.6" ry="9" fill="url(#body-grad)" />
          <ellipse cx="70" cy="76" rx="2.3" ry="12" fill="url(#body-grad)" />
          <path
            d="M69 43 Q60 28 54 24 M71 43 Q80 28 86 24"
            stroke="#1F2F3D"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="53.5" cy="23.5" r="1.4" fill="#1F2F3D" />
          <circle cx="86.5" cy="23.5" r="1.4" fill="#1F2F3D" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
