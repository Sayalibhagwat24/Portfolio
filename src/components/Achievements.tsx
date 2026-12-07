import { Award, Trophy, Zap, type LucideIcon } from "lucide-react";
import { achievementsSection, hasText, type AchievementIcon } from "@/data/portfolio";
import { SectionLabel } from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";
import { Education } from "./Education";

const ICONS: Record<AchievementIcon, LucideIcon> = { trophy: Trophy, zap: Zap, award: Award };

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="py-section">
      <RevealGroup className="shell grid gap-6 lg:grid-cols-[1.45fr_1fr]" gap={0.12}>
        <RevealItem className="rounded-card-lg border border-border bg-surface p-7 md:p-9">
          <h2 id="achievements-heading">
            <SectionLabel number={achievementsSection.number} label={achievementsSection.label} />
          </h2>
          <ul className="mt-8 space-y-6">
            {achievementsSection.items.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <li key={item.title} className="group flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-bg/50 text-apricot transition-[transform,border-color] duration-500 ease-soft group-hover:-rotate-6 group-hover:border-apricot">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-text">{item.title}</h3>
                    {hasText(item.detail) && <p className="mt-0.5 text-[0.95rem] text-muted">{item.detail}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </RevealItem>
        <RevealItem>
          <Education />
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
