"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

const LOGO_COLORS = [
  "#F7941D",
  "#FFC20E",
  "#7AB929",
  "#0093D8",
  "#C2185B",
  "#6A3F9A",
];

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

/**
 * Interactive Hero molecule canvas: nodes & covalent bond lines drift gently
 * and subtly attract toward the user's cursor. Pauses when scrolled off-screen.
 */
export function MoleculeCanvas() {
  const prefersReduced = useReducedMotion();
  const { ref: wrapRef, inView } = useInViewport("80px");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const count = Math.min(34, Math.max(18, Math.floor((width * height) / 36000)));
    const nodes: Node[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 3 + (i % 3) * 1.4,
      color: LOGO_COLORS[i % LOGO_COLORS.length],
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced && inView) {
          if (mouseRef.current.active) {
            const dx = mouseRef.current.x - n.x;
            const dy = mouseRef.current.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 220 && dist > 10) {
              n.vx += (dx / dist) * 0.018;
              n.vy += (dy / dist) * 0.018;
            }
          }
          n.vx *= 0.99;
          n.vy *= 0.99;
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        // Covalent bonds to nearby atoms
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 150) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(31, 47, 61, ${(1 - d / 150) * 0.22})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Atom node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReduced && inView) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced, inView]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
