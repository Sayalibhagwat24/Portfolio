"use client";

import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { Check, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { hasText, type Project } from "@/data/portfolio";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { EASE } from "@/lib/motion";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectLinks, Tags } from "./ProjectLinks";

type ProjectModalProps = { project: Project; onClose: () => void };

/**
 * Project detail panel. Shares a `layoutId` with its card, so it grows out of
 * the card and shrinks back into it. Esc closes, focus is trapped while open.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const titleId = `project-${project.slug}-title`;

  useFocusTrap(panelRef, true, onClose);

  useEffect(() => {
    lenis?.stop();
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
      lenis?.start();
    };
  }, [lenis]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-code-bg/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        onClick={onClose}
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        layoutId={`project-${project.slug}`}
        transition={{ duration: 0.55, ease: EASE }}
        style={{ borderRadius: 28 }}
        className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden border border-border bg-surface shadow-[0_50px_100px_-30px_var(--color-code-bg)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-border bg-bg/80 text-text backdrop-blur transition-colors duration-300 hover:border-apricot hover:text-apricot"
        >
          <X aria-hidden="true" className="size-5" />
        </button>

        <div data-lenis-prevent className="overflow-y-auto overscroll-contain">
          <div className="relative aspect-[16/8] overflow-hidden">
            <ProjectVisual project={project} size="modal" sizes="(min-width: 768px) 768px, 100vw" />
          </div>

          <motion.div
            className="p-6 sm:p-9"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.25, duration: 0.5, ease: EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <p className="font-mono text-xs text-lavender">{project.category}</p>
            <h3 id={titleId} className="mt-3 font-display text-h3-lg font-semibold text-text">
              {project.title}
            </h3>
            <p className="mt-4 text-body text-muted">{project.summary}</p>
            <p className="mt-4 text-body text-muted">{project.description}</p>

            {project.highlights.length > 0 && (
              <>
                <h4 className="mt-8 font-mono text-xs tracking-wide text-apricot uppercase">Highlights</h4>
                <ul className="mt-4 space-y-3">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.98rem] leading-relaxed text-text">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-mint" />
                      {point}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {hasText(project.note) && <p className="mt-6 text-sm text-muted italic">{project.note}</p>}

            {project.gallery && project.gallery.length > 0 && (
              <>
                <h4 className="mt-8 font-mono text-xs tracking-wide text-apricot uppercase">Screenshots</h4>
                <ul className="mt-4 space-y-4">
                  {project.gallery.map((shot) => (
                    <li key={shot.src} className="overflow-hidden rounded-xl border border-border">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 768px) 700px, 100vw"
                        className="h-auto w-full"
                      />
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h4 className="mt-8 font-mono text-xs tracking-wide text-apricot uppercase">Tech stack</h4>
            <Tags tags={project.tags} className="mt-4" />

            <ProjectLinks project={project} className="mt-8" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
