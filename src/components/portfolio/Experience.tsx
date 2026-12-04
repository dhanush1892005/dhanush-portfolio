import { Briefcase, CalendarDays, MapPin } from "lucide-react";

import { experiences } from "@/lib/portfolio-data";
import { Section, Tag } from "./Section";
import { Timeline, TimelineItem } from "./Timeline";

export function Experience() {
  return (
    <Section id="experience" eyebrow="02 — Where I've worked" title="Professional Experience">
      <Timeline>
        {experiences.map((job, i) => (
          <TimelineItem key={job.title} index={i}>
            <article className="glass-card p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-foreground sm:text-2xl">{job.title}</h3>
                  <p className="mt-1.5 flex items-center gap-2 font-medium text-primary-glow">
                    <Briefcase className="size-4 shrink-0" />
                    <span className="min-w-0">{job.organization}</span>
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-1.5 text-sm text-muted-foreground sm:items-end">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="size-4 shrink-0" />
                    {job.duration}
                  </span>
                  {job.location ? (
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="size-4 shrink-0" />
                      {job.location}
                    </span>
                  ) : null}
                </div>
              </div>

              <ul className="mt-6 space-y-3 text-muted-foreground">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary-glow" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </article>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
