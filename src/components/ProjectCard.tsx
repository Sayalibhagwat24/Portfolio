"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { useTilt } from "@/lib/useTilt";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectLinks, Tags } from "./ProjectLinks";

type ProjectCardProps = { project: Project; onOpen: (slug: string) => void };

/** Grid project card: tilts toward the cursor and opens the detail panel on click. */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { ref: tiltRef, style: tiltStyle, handlers: tiltHandlers } = useTilt<HTMLElement>(5);

  return (
    <motion.article
      ref={tiltRef}
      layoutId={`project-${project.slug}`}
      style={{ ...tiltStyle, borderRadius: 24 }}
      {...tiltHandlers}
      className="group relative flex h-full flex-col overflow-hidden border border-border bg-surface transition-[border-color,box-shadow] duration-500 hover:border-apricot hover:shadow-[0_30px_60px_-35px_var(--color-code-bg)] has-[button:focus-visible]:border-apricot has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-apricot"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 ease-soft group-hover:scale-105">
          <ProjectVisual project={project} size="card" sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-xs text-lavender">{project.category}</p>
        <h3 className="mt-2 font-display text-h3 font-semibold text-text">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
            <span className="sr-only"> — view project details</span>
          </button>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{project.summary}</p>
        <Tags tags={project.tags} className="mt-5" />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-medium text-apricot">
            View project
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
}
