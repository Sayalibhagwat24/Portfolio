import Image from "next/image";
import { Atom, Car, Code2, GraduationCap, Leaf, MapPinned, type LucideIcon } from "lucide-react";
import { hasText, type Project, type ProjectIcon } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const ICONS: Record<ProjectIcon, { Icon: LucideIcon; text: string; ring: string }> = {
  atom: { Icon: Atom, text: "text-lavender", ring: "border-lavender/50" },
  leaf: { Icon: Leaf, text: "text-mint", ring: "border-mint/50" },
  car: { Icon: Car, text: "text-apricot", ring: "border-apricot/50" },
  "graduation-cap": { Icon: GraduationCap, text: "text-lavender", ring: "border-lavender/50" },
  "map-pinned": { Icon: MapPinned, text: "text-mint", ring: "border-mint/50" },
  code: { Icon: Code2, text: "text-apricot", ring: "border-apricot/50" },
};

type ProjectVisualProps = {
  project: Project;
  size: "card" | "featured" | "modal";
  /** Used for next/image when a screenshot exists. */
  sizes: string;
  priority?: boolean;
};

/** A project's screenshot, or a tasteful icon placeholder until one exists. */
export function ProjectVisual({ project, size, sizes, priority = false }: ProjectVisualProps) {
  if (hasText(project.image)) {
    return (
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }

  const { Icon, text, ring } = ICONS[project.icon];
  const circle = size === "card" ? "size-28" : "size-40 md:size-48";
  const icon = size === "card" ? "size-10" : "size-14 md:size-16";

  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-surface-2">
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)] bg-size-[22px_22px] opacity-70" />
      <div className={cn("absolute animate-spin-slow rounded-full border border-dashed", circle, ring)} />
      <Icon className={cn("relative", icon, text)} strokeWidth={1.5} />
    </div>
  );
}
