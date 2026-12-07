import { ArrowRight, ArrowUpRight } from "lucide-react";
import { hasLink, type Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

/** "View code" / "Live demo" links — each only renders when its URL is filled in. */
export function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  const code = hasLink(project.githubUrl);
  const live = hasLink(project.liveUrl);
  if (!code && !live) return null;

  const linkClass =
    "group/link relative z-10 inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors duration-300";

  return (
    <div className={cn("flex flex-wrap items-center gap-x-6 gap-y-2", className)}>
      {code && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View code for ${project.title} on GitHub (opens in a new tab)`}
          className={cn(linkClass, "text-apricot hover:text-text")}
        >
          View code
          <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
        </a>
      )}
      {live && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the live demo of ${project.title} (opens in a new tab)`}
          className={cn(linkClass, "text-lavender hover:text-text")}
        >
          Live demo
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </a>
      )}
    </div>
  );
}

export function Tags({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Tech stack">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-lavender">
          {tag}
        </li>
      ))}
    </ul>
  );
}
