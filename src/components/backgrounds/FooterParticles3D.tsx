"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useInViewport } from "../motion/MotionPrimitives";

const COLORS = ["#0093D8", "#F7941D", "#7AB929", "#C2185B", "#FFC20E", "#38BDF8"];

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  r: number;
  color: string;
}

/**
 * 3D perspective-projected moving molecular particles & bonds for the Footer.
 */
export function FooterParticles3D() {
  const prefersReduced = useReducedMotion();
  const { ref: wrapRef, inView } = useInViewport("80px");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const depth = 500;
    const count = 42;
    const particles: Particle3D[] = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * w,
      y: (Math.random() - 0.5) * h,
      z: Math.random() * depth,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      vz: (Math.random() - 0.5) * 0.8 - 0.25,
      r: 2.5 + (i % 3) * 1.4,
      color: COLORS[i % COLORS.length],
    }));

    const onResize = () => {
      if (!canvas) return;
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    const render = () => {
      ctx.clearRect(0, 0, w, h);
      const focal = 340;
      const cx = w / 2;
      const cy = h / 2;

      const projected = particles.map((p) => {
        if (!prefersReduced && inView) {
          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
          if (p.z < 20) p.z = depth;
          if (p.z > depth) p.z = 20;
          if (p.x < -w * 0.6 || p.x > w * 0.6) p.vx *= -1;
          if (p.y < -h * 0.6 || p.y > h * 0.6) p.vy *= -1;
        }
        const scale = focal / (focal + p.z);
        return {
          sx: cx + p.x * scale,
          sy: cy + p.y * scale,
          sr: p.r * scale * 1.5,
          alpha: Math.max(0.15, Math.min(0.85, 1 - p.z / depth)),
          color: p.color,
        };
      });

      // Connecting 3D bond lines
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(31, 47, 61, ${(1 - dist / 130) * 0.15})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // 3D shaded spheres
      for (const pt of projected) {
        const grad = ctx.createRadialGradient(
          pt.sx - pt.sr * 0.3,
          pt.sy - pt.sr * 0.3,
          pt.sr * 0.1,
          pt.sx,
          pt.sy,
          pt.sr
        );
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.5, pt.color);
        grad.addColorStop(1, "rgba(0, 147, 216, 0.15)");

        ctx.globalAlpha = pt.alpha * 0.65;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.sr, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReduced && inView) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReduced, inView]);

  return (
    <div ref={wrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
