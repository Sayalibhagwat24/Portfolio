import { about } from "@/data/portfolio";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { StatCard } from "./StatCard";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-section">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="about-heading" number={about.number} label={about.label}>
            {about.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-body text-muted">{about.body}</p>
          </Reveal>
        </div>

        <RevealGroup as="ul" className="grid grid-cols-2 gap-4 md:gap-5" gap={0.1}>
          {about.stats.map((stat) => (
            <RevealItem as="li" key={stat.label}>
              <StatCard stat={stat} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
