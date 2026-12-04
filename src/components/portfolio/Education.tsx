import { Award, CalendarDays, GraduationCap, MapPin } from "lucide-react";

import { education } from "@/lib/portfolio-data";
import { Section } from "./Section";
import { Timeline, TimelineItem } from "./Timeline";

export function Education() {
  return (
    <Section id="education" eyebrow="06 — Where I've studied" title="Education">
      <Timeline>
        {education.map((entry, i) => (
          <TimelineItem key={entry.degree} index={i}>
            <article className="glass-card p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-foreground">{entry.degree}</h3>
                  <p className="mt-1.5 flex items-start gap-2 font-medium text-primary-glow">
                    <GraduationCap className="mt-0.5 size-4 shrink-0" />
                    <span className="min-w-0">{entry.institution}</span>
                  </p>
                  <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays className="size-4 shrink-0" />
                      {entry.duration}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="size-4 shrink-0" />
                      {entry.location}
                    </span>
                  </p>
                </div>
                <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-foreground">
                  <Award className="size-4 text-primary-glow" />
                  {entry.result}
                </p>
              </div>
            </article>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
