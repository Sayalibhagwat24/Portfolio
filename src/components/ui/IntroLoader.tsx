"use client";

import { useLenis } from "lenis/react";
import { useEffect, useRef } from "react";
import { INTRO_KEY, markIntroDone, setPageReady } from "@/lib/intro";
import { profile } from "@/data/portfolio";

/* Choreography (ms from start) */
const GATHER = 700; // scattered field converges to a ring
const COLLAPSE = 1500; // wavefunction collapses to a point
const NAME = 1750; // name resolves from scrambled glyphs
const EXIT = 2550; // curtain lifts, hero entrance begins
const WIPE = 700;

const NAME_TEXT = profile.name.toUpperCase();
const GLYPHS = "01<>/[]{}#%&*+=∴ψΔ";
const rand = (s: string) => s[Math.floor(Math.random() * s.length)]!;

type Node = { x: number; y: number; a: number; rf: number; size: number; kind: 0 | 1 | 2; seed: number };

/**
 * First-visit intro. A quantum field gathers into a superposition ring, orbits,
 * then "collapses" to a measured point with a flash — after which the name
 * resolves out of scrambled glyphs and the curtain lifts into the hero.
 *
 * The inline <head> script sets data-intro="seen" on repeat visits / reduced
 * motion, so the overlay is hidden instantly and this sequence never runs.
 */
export function IntroLoader() {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const overlayRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const playing = useRef(false);

  useEffect(() => {
    lenisRef.current = lenis;
    if (playing.current) lenis?.stop();
  }, [lenis]);

  useEffect(() => {
    if (document.documentElement.dataset.intro === "seen") {
      markIntroDone();
      return;
    }
    playing.current = true;
    lenisRef.current?.stop();

    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let R = 0;
    let nodes: Node[] = [];

    const build = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cx = w / 2;
      cy = h / 2;
      R = Math.min(w, h) * 0.24;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length) return;
      const count = Math.min(150, Math.max(60, Math.round((w * h) / 12000)));
      nodes = Array.from({ length: count }, (_, i): Node => {
        const roll = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          a: (i / count) * Math.PI * 2 + Math.random() * 0.4,
          rf: 0.55 + Math.random() * 0.75,
          size: Math.random() * 1.4 + 0.8,
          kind: roll > 0.9 ? 2 : roll > 0.78 ? 1 : 0,
          seed: Math.random() * 6.28,
        };
      });
    };

    build();
    window.addEventListener("resize", build);

    const start = performance.now();
    let raf = 0;
    let exited = false;

    const color = (k: Node["kind"], a: number) =>
      k === 1 ? `rgba(79,230,255,${a})` : k === 2 ? `rgba(255,92,160,${a})` : `rgba(198,250,75,${a})`;

    const draw = (now: number) => {
      const t = now - start;

      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        const rot = t * 0.0016;
        const collapsing = t >= COLLAPSE;
        const cT = collapsing ? Math.min(1, (t - COLLAPSE) / 260) : 0;
        const fade = t >= COLLAPSE + 120 ? Math.max(0, 1 - (t - COLLAPSE - 120) / 320) : 1;

        // faint ring guide while in superposition
        if (!collapsing && t > GATHER * 0.5) {
          ctx.strokeStyle = `rgba(198,250,75,${0.12 * Math.min(1, (t - GATHER * 0.5) / 400)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.stroke();
        }

        for (const n of nodes) {
          const ang = n.a + rot;
          const ringX = cx + Math.cos(ang) * R * n.rf;
          const ringY = cy + Math.sin(ang) * R * n.rf;
          let tx = ringX;
          let ty = ringY;
          if (collapsing) {
            tx = cx + (ringX - cx) * (1 - cT) + (Math.random() - 0.5) * 2;
            ty = cy + (ringY - cy) * (1 - cT) + (Math.random() - 0.5) * 2;
          }
          const ease = collapsing ? 0.28 : t < GATHER ? 0.1 : 0.16;
          n.x += (tx - n.x) * ease;
          n.y += (ty - n.y) * ease;

          const twinkle = 0.6 + 0.4 * Math.sin(t * 0.006 + n.seed);
          const a = fade * (n.kind === 0 ? 0.75 : 0.95) * twinkle;
          ctx.fillStyle = color(n.kind, a);
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // central measured point + flash
        const flashT =
          t < COLLAPSE - 60
            ? 0
            : t < COLLAPSE + 90
              ? (t - (COLLAPSE - 60)) / 150
              : Math.max(0, 1 - (t - (COLLAPSE + 90)) / 260);
        if (flashT > 0) {
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.6);
          g.addColorStop(0, `rgba(220,255,170,${0.9 * flashT})`);
          g.addColorStop(0.3, `rgba(198,250,75,${0.5 * flashT})`);
          g.addColorStop(1, "rgba(198,250,75,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, R * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Readout
      if (counterRef.current) {
        const c = t < COLLAPSE ? Math.min(99, Math.floor((t / COLLAPSE) * 100)) : 100;
        counterRef.current.textContent = String(c).padStart(3, "0");
      }
      if (statusRef.current) {
        statusRef.current.textContent =
          t < 500
            ? "INITIALIZING FIELD"
            : t < 1000
              ? "ENTANGLING QUBITS"
              : t < COLLAPSE
                ? "SUPERPOSITION STABLE"
                : t < NAME
                  ? "▶ MEASURING"
                  : "STATE RESOLVED";
      }

      // MEASURE flash word
      if (measureRef.current) {
        const show = t >= COLLAPSE - 80 && t < NAME + 120;
        measureRef.current.style.opacity = show ? String(0.5 + 0.5 * Math.abs(Math.sin(t * 0.02))) : "0";
      }

      // Name scramble resolve
      if (nameRef.current) {
        if (t >= NAME) {
          const p = Math.min(1, (t - NAME) / 560);
          const settled = Math.floor(p * NAME_TEXT.length);
          let out = "";
          for (let i = 0; i < NAME_TEXT.length; i++) {
            const ch = NAME_TEXT[i]!;
            out += ch === " " ? " " : i < settled ? ch : rand(GLYPHS);
          }
          nameRef.current.textContent = out;
          nameRef.current.style.opacity = "1";
        } else {
          nameRef.current.style.opacity = "0";
        }
      }
      if (subRef.current) {
        subRef.current.style.opacity = t >= NAME + 340 ? "1" : "0";
      }

      // Exit
      if (t >= EXIT && !exited) {
        exited = true;
        if (nameRef.current) nameRef.current.textContent = NAME_TEXT;
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {
          /* storage blocked — intro simply replays next time */
        }
        setPageReady();
        markIntroDone();
        if (overlay) {
          overlay.style.transition = `transform ${WIPE}ms cubic-bezier(0.76, 0, 0.24, 1)`;
          overlay.style.transform = "translateY(-100%)";
        }
        window.setTimeout(() => {
          playing.current = false;
          if (overlay) overlay.style.display = "none";
          lenisRef.current?.start();
        }, WIPE);
        return; // stop the loop
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    // Safety net: force finish even if rAF is throttled.
    const safety = window.setTimeout(() => {
      if (exited) return;
      exited = true;
      setPageReady();
      markIntroDone();
      if (overlay) overlay.style.display = "none";
      lenisRef.current?.start();
      playing.current = false;
    }, EXIT + WIPE + 900);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
      window.removeEventListener("resize", build);
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      role="presentation"
      className="intro-loader fixed inset-0 z-[100] overflow-hidden bg-code-bg"
    >
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Corner brackets */}
      <span className="absolute top-5 left-5 size-5 border-t border-l border-apricot/40" />
      <span className="absolute top-5 right-5 size-5 border-t border-r border-apricot/40" />
      <span className="absolute bottom-5 left-5 size-5 border-b border-l border-apricot/40" />
      <span className="absolute right-5 bottom-5 size-5 border-b border-r border-apricot/40" />

      {/* Center: MEASURE flash word → resolved name */}
      <div className="absolute inset-0 grid place-items-center px-6 text-center">
        <div>
          <div
            ref={measureRef}
            className="font-mono text-sm tracking-[0.6em] text-apricot opacity-0"
            style={{ transition: "opacity 120ms linear" }}
          >
            ▶ MEASURE
          </div>
          <h1
            ref={nameRef}
            className="mt-4 font-display text-[clamp(2rem,9vw,6rem)] leading-none font-extrabold tracking-tight text-text opacity-0"
            style={{ textShadow: "0 0 40px rgba(198,250,75,0.25)" }}
          >
            {NAME_TEXT}
          </h1>
          <p
            ref={subRef}
            className="mt-5 font-mono text-xs tracking-[0.35em] text-muted uppercase opacity-0"
            style={{ transition: "opacity 400ms ease" }}
          >
            {profile.role} · {profile.location}
          </p>
        </div>
      </div>

      {/* Bottom readout */}
      <div className="absolute inset-x-0 bottom-8 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.3em] text-faint uppercase">
        <span ref={statusRef} className="text-apricot">
          INITIALIZING FIELD
        </span>
        <span className="text-faint">{"//"}</span>
        <span>
          <span ref={counterRef} className="text-text tabular-nums">
            000
          </span>
          %
        </span>
      </div>
    </div>
  );
}
