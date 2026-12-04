import { BadgeCheck, Cloud, Code2, type LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import { FaAws, FaMicrosoft } from "react-icons/fa6";
import { SiSnowflake } from "react-icons/si";

import { certifications } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const issuerIcons: Record<string, IconType | LucideIcon> = {
  "Microsoft Certified": FaMicrosoft,
  "Salesforce Certified": Cloud,
  Snowflake: SiSnowflake,
  AWS: FaAws,
  CODSOFT: Code2,
};

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="05 — What I've earned"
      title="Certifications"
      className="bg-surface/30"
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => {
          const Icon = issuerIcons[cert.issuer] ?? BadgeCheck;
          return (
            <li key={`${cert.issuer}-${cert.title}`}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="glass-card group relative h-full overflow-hidden p-6 hover:-translate-y-1">
                  <div
                    aria-hidden
                    className="absolute -right-10 -top-10 size-32 rounded-full bg-primary/20 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-50"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-primary-glow/30 bg-background/60 text-primary-glow transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-7" />
                    </span>
                    <BadgeCheck className="size-5 shrink-0 text-primary" />
                  </div>
                  <p className="relative mt-6 font-mono text-xs uppercase tracking-widest text-primary-glow">
                    {cert.issuer}
                  </p>
                  <h3 className="relative mt-2 text-lg font-semibold leading-snug text-foreground">
                    {cert.title}
                  </h3>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
