import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";
import { cn } from "@/lib/cn";

type SectionLabelProps = { number: string; label: string; className?: string };

/** Console-style section tag: [ SEC_01 // ABOUT ME ] with the index scrambling in. */
export function SectionLabel({ number, label, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs tracking-[0.25em] uppercase",
        className,
      )}
    >
      <span className="text-apricot">[</span>
      <span className="text-apricot">
        SEC_<ScrambleText text={number} />
      </span>
      <span aria-hidden="true" className="text-faint">
        {"//"}
      </span>
      <span className="text-muted">{label}</span>
      <span className="text-apricot">]</span>
    </span>
  );
}

type SectionHeadingProps = SectionLabelProps & {
  id: string;
  children: ReactNode;
  align?: "left" | "center";
};

/** Console tag on a divider rule + H2, revealed on scroll. */
export function SectionHeading({
  id,
  number,
  label,
  children,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      <div
        className={cn(
          "flex items-center gap-4 border-t border-border/80 pt-4",
          align === "center" && "justify-center",
        )}
      >
        <SectionLabel number={number} label={label} />
        {align !== "center" && (
          <span aria-hidden="true" className="ml-auto size-1.5 animate-blink rounded-full bg-apricot" />
        )}
      </div>
      <h2 id={id} className="mt-5 text-h2 font-bold text-text">
        {children}
      </h2>
    </Reveal>
  );
}
