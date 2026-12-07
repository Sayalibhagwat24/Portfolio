import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";

/** Lavender education card with dark text. */
export function Education() {
  return (
    <div className="flex h-full flex-col rounded-card-lg bg-lavender p-7 text-ink md:p-9">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-sm">{education.label}</h2>
        <GraduationCap aria-hidden="true" className="size-6" strokeWidth={1.6} />
      </div>
      <h3 className="mt-5 font-display text-2xl leading-snug font-semibold md:text-[1.7rem]">{education.degree}</h3>
      <p className="mt-3 text-[0.98rem]">{education.school}</p>
      <p className="mt-auto pt-10 font-mono text-sm">{education.years}</p>
    </div>
  );
}
