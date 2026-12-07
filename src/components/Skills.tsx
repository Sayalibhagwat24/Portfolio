"use client";

import { motion } from "motion/react";
import { skills } from "@/data/portfolio";
import { VIEWPORT } from "@/lib/motion";
import { SectionHeading } from "./ui/SectionHeading";
import { RevealGroup, RevealItem } from "./ui/Reveal";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-section">
      <div className="shell">
        <SectionHeading id="skills-heading" number={skills.number} label={skills.label}>
          {skills.heading}
        </SectionHeading>

        <RevealGroup as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {skills.groups.map((group) => (
            <RevealItem
              as="li"
              key={group.title}
              className="rounded-card border border-border bg-surface p-6 md:p-7"
            >
              <h3 className="font-display text-h3 font-semibold text-text">{group.title}</h3>
              <motion.ul
                className="mt-5 flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } } }}
                aria-label={`${group.title} skills`}
              >
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={{
                      hidden: { opacity: 0, scale: 0.6 },
                      show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 20 } },
                    }}
                    className="cursor-default rounded-full border border-border bg-bg/40 px-3.5 py-1.5 text-sm text-text transition-colors duration-300 hover:border-apricot hover:bg-apricot hover:text-ink"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
