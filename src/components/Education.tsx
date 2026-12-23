import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";

/** Education data-panel with plasma-magenta accents (matches the lab console). */
export function Education() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-card-lg border border-border bg-surface/70 p-7 md:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_80%_at_100%_0%,color-mix(in_oklab,var(--color-lavender)_20%,transparent),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-full w-0.5 bg-lavender/70"
      />
      <div className="relative flex items-center justify-between">
        <h2 className="font-mono text-xs tracking-[0.25em] text-lavender uppercase">[ {education.label} ]</h2>
        <GraduationCap aria-hidden="true" className="size-6 text-lavender" strokeWidth={1.6} />
      </div>
      <h3 className="relative mt-6 font-display text-2xl leading-snug font-semibold text-text md:text-[1.7rem]">
        {education.degree}
      </h3>
      <p className="relative mt-3 text-[0.98rem] text-muted">{education.school}</p>
      <p className="relative mt-auto pt-10 font-mono text-sm tracking-wider text-lavender">{education.years}</p>
    </div>
  );
}
