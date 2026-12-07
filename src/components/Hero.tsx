"use client";

import { ArrowRight, Mail } from "lucide-react";
import type { CSSProperties } from "react";
import { hero, profile } from "@/data/portfolio";
import { useTilt } from "@/lib/useTilt";
import { CodeCard } from "./CodeCard";
import { MagneticButton } from "./ui/MagneticButton";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";

/*
 * The hero entrance is CSS-driven (.enter-* classes in globals.css) and starts
 * when <html data-ready> is set — no re-render, so it stays smooth on phones.
 */
const leadWords = hero.headline.lead.split(" ");
const highlightWords = hero.headline.highlight.split(" ");
const WORD_STAGGER_MS = 60;
const HEADLINE_DONE_MS = 250 + (leadWords.length + highlightWords.length) * WORD_STAGGER_MS;

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** A word that slides up from behind a mask. `index` sets its place in the stagger. */
function MaskWord({ children, index, className }: { children: string; index: number; className?: string }) {
  return (
    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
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

export function Hero() {
  const { ref: tiltRef, style: tiltStyle, handlers: tiltHandlers } = useTilt<HTMLDivElement>(6);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative pt-32 pb-20 md:pt-40 lg:pb-28"
      {...tiltHandlers}
    >
      <div className="shell grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
        <div className="min-w-0">
          <p className="enter-up inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-muted">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60 [animation-duration:2.4s]" />
              <span className="relative inline-flex size-2 rounded-full bg-mint" />
            </span>
            {profile.statusLine}
          </p>

          <p className="enter-up mt-7 text-lg font-medium text-lavender" style={delay(80)}>
            {hero.greeting}
          </p>

          <h1 id="hero-heading" className="mt-4 text-h1 font-bold text-text">
            {leadWords.map((w, i) => (
              <span key={`l${i}`}>
                <MaskWord index={i}>{w}</MaskWord>{" "}
              </span>
            ))}
            {highlightWords.map((w, i) => (
              <span key={`h${i}`}>
                <MaskWord index={leadWords.length + i} className="text-apricot">
                  {w}
                </MaskWord>
                {i < highlightWords.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p className="enter-up mt-7 max-w-xl text-body text-muted" style={delay(HEADLINE_DONE_MS)}>
            {hero.intro}
          </p>

          <div className="enter-up mt-9 flex flex-wrap items-center gap-3.5" style={delay(HEADLINE_DONE_MS + 100)}>
            <MagneticButton href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href={hero.secondaryCta.href} variant="outline" strength={0.2}>
              {hero.secondaryCta.label}
            </MagneticButton>
          </div>

          <ul className="enter-up mt-8 flex items-center gap-3" style={delay(HEADLINE_DONE_MS + 200)}>
            {iconLinks.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex size-11 items-center justify-center rounded-xl border border-border text-muted transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-apricot hover:text-apricot"
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:mr-0 lg:max-w-none">
          <div className="enter-card">
            <CodeCard tiltRef={tiltRef} tiltStyle={tiltStyle} />
          </div>
          <div className="enter-pop absolute -bottom-5 left-2 sm:-left-6">
            <p className="animate-float rounded-full bg-apricot px-4 py-2 text-sm font-semibold text-ink shadow-[0_14px_30px_-12px_var(--color-apricot)]">
              {hero.badge}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
