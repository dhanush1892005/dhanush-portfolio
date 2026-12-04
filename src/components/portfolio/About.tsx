import { BrainCircuit, Layers, Puzzle, Rocket, type LucideIcon } from "lucide-react";

import { aboutHighlights, aboutParagraphs } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons: LucideIcon[] = [Layers, BrainCircuit, Puzzle, Rocket];

export function About() {
  return (
    <Section id="about" eyebrow="01 — Who I am" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {aboutParagraphs.map((paragraph, i) => (
            <p key={i} className={i === 0 ? "text-foreground/90" : undefined}>
              {paragraph}
            </p>
          ))}
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {aboutHighlights.map((title, i) => {
            const Icon = icons[i] ?? Layers;
            return (
              <Reveal key={title} delay={i * 0.08}>
                <div className="glass-card group h-full p-6 hover:-translate-y-1">
                  <div className="mb-5 grid size-12 place-items-center rounded-xl bg-primary/15 text-primary-glow transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="text-lg font-semibold leading-snug text-foreground">{title}</h3>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
