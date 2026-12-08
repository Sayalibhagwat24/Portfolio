"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/lib/media";
import { cn } from "@/lib/cn";
import { ProjectVisual } from "./ProjectVisual";
import { ProjectLinks, Tags } from "./ProjectLinks";

type FeaturedProjectProps = {
  project: Project;
  onOpen: (slug: string) => void;
  /** Image on the right instead of the left (alternates for multiple featured projects). */
  reverse?: boolean;
  priority?: boolean;
};

/** Full-width featured project with a subtle parallax image. */
export function FeaturedProject({ project, onOpen, reverse = false, priority = false }: FeaturedProjectProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-3.5%", "3.5%"]);

  return (
    <motion.article
      ref={ref}
      layoutId={`project-${project.slug}`}
      style={{ borderRadius: 28 }}
      className="group relative grid overflow-hidden border border-border bg-surface transition-[border-color,box-shadow] duration-500 hover:border-apricot hover:shadow-[0_40px_80px_-45px_var(--color-code-bg)] has-[button:focus-visible]:border-apricot has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-apricot lg:grid-cols-2"
    >
      <div className={cn("relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:min-h-[420px]", reverse && "lg:order-2")}>
        <motion.div style={{ y }} className="absolute -inset-y-[4%] inset-x-0">
          <div className="absolute inset-0 transition-transform duration-700 ease-soft group-hover:scale-105">
            <ProjectVisual project={project} size="featured" sizes="(min-width: 1024px) 600px, 100vw" priority={priority} />
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col justify-center p-7 md:p-10 lg:p-12">
        <p className="font-mono text-xs text-lavender">{project.category}</p>
        <h3 className="mt-3 font-display text-h3-lg font-semibold text-text">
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
        <p className="mt-4 text-body text-muted">{project.summary}</p>
        <Tags tags={project.tags} className="mt-6" />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-medium text-text">
            Read more
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
          <ProjectLinks project={project} />
        </div>
      </div>
    </motion.article>
  );
}
