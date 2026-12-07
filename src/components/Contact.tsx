"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { contact, profile } from "@/data/portfolio";
import { EASE } from "@/lib/motion";
import { SectionLabel } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { MagneticButton } from "./ui/MagneticButton";

type CopyState = "idle" | "copied" | "failed";

export function Contact({ resumeHref }: { resumeHref: string | null }) {
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    if (copyState === "idle") return;
    const id = window.setTimeout(() => setCopyState("idle"), 2200);
    return () => window.clearTimeout(id);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const linkClass =
    "group inline-flex items-center gap-1 rounded-md text-[0.95rem] font-medium text-apricot transition-colors duration-300 hover:text-text";

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-section">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-card-lg border border-border bg-surface px-5 py-16 text-center sm:px-10 md:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1/2 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-apricot),transparent)] opacity-[0.08]"
            />
            <SectionLabel number={contact.number} label={contact.label} className="relative" />
            <h2 id="contact-heading" className="relative mt-5 text-h2 font-semibold text-text md:text-[3.5rem] md:leading-[1.05]">
              {contact.heading.lead} <span className="text-apricot">{contact.heading.highlight}</span>
            </h2>
            <p className="relative mx-auto mt-6 max-w-md text-body text-muted">{contact.body}</p>

            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                href={`mailto:${profile.email}`}
                variant="primary"
                sized={false}
                className="max-w-full px-5 py-4 text-sm [overflow-wrap:anywhere] sm:px-8 sm:text-base"
                ariaLabel={`Email ${profile.email}`}
              >
                <Mail aria-hidden="true" className="size-4 shrink-0" />
                {profile.email}
              </MagneticButton>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="flex size-[3.25rem] items-center justify-center rounded-full border border-border text-text transition-colors duration-300 hover:border-apricot hover:text-apricot"
              >
                {copyState === "copied" ? (
                  <Check aria-hidden="true" className="size-5 text-mint" />
                ) : (
                  <Copy aria-hidden="true" className="size-5" />
                )}
              </button>
            </div>

            <ul className="relative mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              <li>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  GitHub
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  LinkedIn
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
              {resumeHref && (
                <li>
                  <a href={resumeHref} download className={linkClass}>
                    Resume
                    <ArrowDown aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    <span className="sr-only">(download PDF)</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Toast */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-4">
        <AnimatePresence>
          {copyState !== "idle" && (
            <motion.p
              key={copyState}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-code-bg px-5 py-3 text-sm font-medium text-text shadow-[0_20px_40px_-20px_var(--color-code-bg)]"
            >
              {copyState === "copied" ? (
                <>
                  <Check aria-hidden="true" className="size-4 text-mint" /> Copied!
                </>
              ) : (
                <>Couldn&apos;t copy — {profile.email}</>
              )}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
