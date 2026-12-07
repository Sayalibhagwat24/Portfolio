import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";
import { cn } from "@/lib/cn";

type SectionLabelProps = { number: string; label: string; className?: string };

/** Small mono label like "01 — About me", with the number scrambling in. */
export function SectionLabel({ number, label, className }: SectionLabelProps) {
  return (
    <span className={cn("font-mono text-sm tracking-wide text-apricot", className)}>
      <ScrambleText text={number} /> <span aria-hidden="true">—</span> {label}
    </span>
  );
}

type SectionHeadingProps = SectionLabelProps & {
  id: string;
  children: ReactNode;
  align?: "left" | "center";
};

/** Section label + H2, revealed on scroll. */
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
      <SectionLabel number={number} label={label} />
      <h2 id={id} className="mt-4 text-h2 font-semibold text-text">
        {children}
      </h2>
    </Reveal>
  );
}
