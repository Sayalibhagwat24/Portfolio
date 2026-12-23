"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/media";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  /** 0 = base node, 1 = cyan excited, 2 = magenta excited */
  kind: 0 | 1 | 2;
  ph: number;
};

const RGB = {
  base: "150,170,205",
  cyan: "79,230,255",
  magenta: "255,92,160",
  lime: "198,250,75",
};

/**
 * Ambient "quantum field": slowly drifting nodes that thread faint links to
 * their neighbours, with a few excited cyan/magenta points pulsing. Canvas is
 * DPR-capped and pauses when the tab is hidden. Reduced motion → just the grid.
 */
export function QuantumField() {
  const reduced = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let particles: P[] = [];
    let raf = 0;
    let running = true;

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(130, Math.max(36, Math.round((w * h) / 16000)));
      particles = Array.from({ length: count }, (): P => {
        const roll = Math.random();
        const kind: P["kind"] = roll > 0.93 ? 2 : roll > 0.84 ? 1 : 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: kind === 0 ? Math.random() * 1.1 + 0.6 : Math.random() * 1.4 + 1.3,
          kind,
          ph: Math.random() * Math.PI * 2,
        };
      });
    };

    const LINK = 132;
    const LINK2 = LINK * LINK;

    const frame = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);

      // Links first (under the nodes)
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]!;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK2) {
            const alpha = (1 - d2 / LINK2) * 0.16;
            ctx.strokeStyle = `rgba(${RGB.base},${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.ph += 0.02;
        if (p.x < -20) p.x = w + 20;
        else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        else if (p.y > h + 20) p.y = -20;

        const color = p.kind === 1 ? RGB.cyan : p.kind === 2 ? RGB.magenta : RGB.base;
        if (p.kind === 0) {
          ctx.fillStyle = `rgba(${color},0.5)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const pulse = 0.5 + 0.5 * Math.sin(p.ph);
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
          glow.addColorStop(0, `rgba(${color},${0.55 * pulse + 0.2})`);
          glow.addColorStop(1, `rgba(${color},0)`);
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${color},0.95)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(frame);
    };

    build();
    frame();

    const onResize = () => build();
    const onVisibility = () => {
      running = document.visibilityState === "visible";
      if (running) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
      }
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="lab-grid absolute inset-0 opacity-70" />
      {!reduced && <canvas ref={canvasRef} className="absolute inset-0 opacity-90" />}
      <div className="vignette absolute inset-0" />
      <div className="scanlines absolute inset-0 opacity-40" />
    </div>
  );
}
