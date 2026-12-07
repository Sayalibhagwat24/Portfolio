"use client";

import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { profile, projects, projectsSection } from "@/data/portfolio";
import { useHydrated } from "@/lib/media";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export function Projects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const openProject = projects.find((project) => project.slug === openSlug) ?? null;
  const close = useCallback(() => setOpenSlug(null), []);
  const hydrated = useHydrated();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="projects-heading" number={projectsSection.number} label={projectsSection.label}>
            {projectsSection.heading}
          </SectionHeading>
          <Reveal delay={0.1}>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-apricot transition-colors duration-300 hover:text-text"
            >
              {projectsSection.allProjectsLabel}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 space-y-6">
          {featured.map((project, i) => (
            <Reveal key={project.slug}>
              <FeaturedProject project={project} onOpen={setOpenSlug} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {others.length > 0 && (
          <RevealGroup as="ul" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" gap={0.12}>
            {others.map((project) => (
              <RevealItem as="li" key={project.slug} className="[perspective:1000px]">
                <ProjectCard project={project} onOpen={setOpenSlug} />
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </div>

      {hydrated &&
        createPortal(
          <AnimatePresence>
            {openProject && <ProjectModal key={openProject.slug} project={openProject} onClose={close} />}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
