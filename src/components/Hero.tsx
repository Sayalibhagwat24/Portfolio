"use client";

import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { useEffect, useRef, type CSSProperties } from "react";
import { hero, profile } from "@/data/portfolio";
import { useTilt } from "@/lib/useTilt";
import { usePrefersReducedMotion } from "@/lib/media";
import { MagneticButton } from "./ui/MagneticButton";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

/*
 * Hero entrance is CSS-driven (.enter-* in globals.css), released when the intro
 * sets <html data-ready> — no re-render, so it stays smooth on phones.
 */
const leadWords = hero.headline.lead.split(" ");
const highlightWords = hero.headline.highlight.replace(/\.$/, "").split(" ");
const WORD_STAGGER_MS = 55;
const HEADLINE_DONE_MS = 220 + (leadWords.length + highlightWords.length) * WORD_STAGGER_MS;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** A word that slides up from behind a mask. `index` sets its place in the stagger. */
function MaskWord({ children, index, className }: { children: string; index: number; className?: string }) {
  return (
    <span className="-mb-[0.12em] mr-[0.18em] inline-block overflow-hidden pb-[0.12em] align-bottom">
      <span className={`enter-word inline-block ${className ?? ""}`} style={{ "--i": index } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

const iconLinks = [
  { href: profile.links.github, label: "GitHub profile", Icon: GithubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn profile", Icon: LinkedinIcon, external: true },
  { href: `mailto:${profile.email}`, label: `Email ${profile.email}`, Icon: Mail, external: false },
];

/** Animated oscilloscope waveform for the signal panel. */
function Waveform() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const render = (phase: number) => {
      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;
      // centreline
      ctx.strokeStyle = "rgba(124,134,151,0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, mid);
      ctx.lineTo(w, mid);
      ctx.stroke();

      // waveform
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const k = x / w;
        const y =
          mid +
          Math.sin(k * 10 + phase) * (h * 0.22) * Math.sin(k * Math.PI) +
          Math.sin(k * 34 - phase * 1.7) * (h * 0.07);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(198,250,75,0.9)";
      ctx.lineWidth = 1.6;
      ctx.shadowColor = "rgba(198,250,75,0.6)";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    if (reduced) {
      render(0);
      return;
    }
    let phase = 0;
    const loop = () => {
      if (!running) return;
      phase += 0.03;
      render(phase);
      raf = requestAnimationFrame(loop);
    };
    loop();
    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [reduced]);

  return <canvas ref={ref} aria-hidden="true" className="h-20 w-full" />;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-border/60 py-2.5">
      <span className="shrink-0 font-mono text-[11px] tracking-widest text-faint uppercase">{label}</span>
      <span className="text-right font-mono text-[13px] text-text">{children}</span>
    </div>
  );
}

/** Instrument panel: live waveform + a readout built from hero data. */
function SignalPanel() {
  const { ref, style, handlers } = useTilt<HTMLDivElement>(5);
  const { code } = hero;
  return (
    <motion.div ref={ref} style={style} {...handlers} className="relative w-full">
      <div className="pointer-events-none absolute -inset-px rounded-card-lg bg-[linear-gradient(135deg,var(--color-apricot),transparent_40%,transparent_60%,var(--color-lavender))] opacity-20" />
      <figure className="relative overflow-hidden rounded-card-lg border border-border bg-surface/80 backdrop-blur-md">
        <figcaption className="flex items-center gap-2 border-b border-border/70 px-4 py-3">
          <span className="animate-pulse-dot size-2 rounded-full bg-mint" />
          <span className="font-mono text-xs text-muted">live_signal.dat</span>
          <span className="ml-auto font-mono text-[10px] tracking-widest text-mint uppercase">◍ online</span>
        </figcaption>

        <div className="relative border-b border-border/60 bg-code-bg/60 px-4 pt-3">
          <span className="absolute top-3 left-4 font-mono text-[10px] tracking-widest text-faint uppercase">
            qubit · ψ
          </span>
          <Waveform />
        </div>

        <dl className="px-5 py-3">
          <Row label="role">
            <span className="text-apricot">{code.role}</span>
          </Row>
          <Row label="stack">{code.stack.join(" · ")}</Row>
          <Row label="loves">
            <span className="text-lavender">{code.loves.join(" · ")}</span>
          </Row>
          <Row label="hackathon">
            <span className="text-mint">{code.hackathon}</span>
          </Row>
          <Row label="status">
            <span className="text-mint">{code.status}</span>
          </Row>
        </dl>
      </figure>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-center pt-28 pb-16 md:pt-32"
    >
      <div className="shell w-full">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="enter-up inline-flex items-center gap-2.5 rounded-sm border border-border bg-surface/50 px-3.5 py-1.5 font-mono text-xs tracking-wide text-muted backdrop-blur">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex size-2 rounded-full bg-mint" />
            </span>
            {profile.statusLine}
          </p>
          <p className="enter-up font-mono text-xs tracking-[0.3em] text-apricot uppercase" style={delay(60)}>
            {"// "}
            {hero.greeting}
          </p>
        </div>

        {/* Full-width kinetic statement */}
        <h1 id="hero-heading" className="mt-7 text-h1 font-extrabold text-text uppercase md:mt-9">
          {leadWords.map((w, i) => (
            <MaskWord key={`l${i}`} index={i}>
              {w}
            </MaskWord>
          ))}
          {highlightWords.map((w, i) => (
            <MaskWord key={`h${i}`} index={leadWords.length + i} className="text-apricot">
              {w}
            </MaskWord>
          ))}
        </h1>

        {/* Supporting band: copy + CTAs on the left, live panel on the right */}
        <div className="mt-10 grid items-end gap-10 md:mt-12 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-14">
          <div className="min-w-0 order-2 lg:order-1">
            <p className="enter-up max-w-xl text-body text-muted" style={delay(HEADLINE_DONE_MS)}>
              {hero.intro}
            </p>

            <div
              className="enter-up mt-8 flex flex-wrap items-center gap-3.5"
              style={delay(HEADLINE_DONE_MS + 90)}
            >
              <MagneticButton href={hero.primaryCta.href} variant="primary" className="uppercase tracking-wider">
                {hero.primaryCta.label}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton
                href={hero.secondaryCta.href}
                variant="outline"
                strength={0.2}
                className="uppercase tracking-wider"
              >
                {hero.secondaryCta.label}
              </MagneticButton>
            </div>

            <ul className="enter-up mt-7 flex items-center gap-3" style={delay(HEADLINE_DONE_MS + 180)}>
              {iconLinks.map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex size-11 items-center justify-center rounded-sm border border-border text-muted transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-apricot hover:text-apricot"
                  >
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative order-1 w-full lg:order-2">
            <div className="enter-card">
              <SignalPanel />
            </div>
            <div className="enter-pop absolute -bottom-3.5 left-2 sm:-left-4">
              <p className="animate-float rounded-sm border border-apricot/50 bg-code-bg/90 px-4 py-2 font-mono text-xs font-bold tracking-wide text-apricot backdrop-blur">
                {hero.badge}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
