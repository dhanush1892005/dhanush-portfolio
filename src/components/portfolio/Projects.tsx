import { Bot, CarFront, CheckCircle2, Code2, ExternalLink, Truck, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { projects, type Project } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section, Tag } from "./Section";

const illustrations: LucideIcon[] = [Truck, CarFront, Bot];

function ProjectLink({
  href,
  label,
  icon: Icon,
  variant,
}: {
  href: string | null;
  label: string;
  icon: LucideIcon;
  variant: "hero" | "glass";
}) {
  // No link yet: the button stays visible but inactive until the real URL is added.
  if (!href) {
    return (
      <Button type="button" variant={variant} disabled title="Link coming soon">
        <Icon />
        {label}
      </Button>
    );
  }
  return (
    <Button asChild variant={variant}>
      <a href={href} target="_blank" rel="noreferrer">
        <Icon />
        {label}
      </a>
    </Button>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Illustration = illustrations[index] ?? Code2;
  const flipped = index % 2 === 1;
  return (
    <Reveal>
      <article className="glass-card group grid overflow-hidden lg:grid-cols-5">
        <div
          aria-hidden
          className={`relative flex min-h-56 items-center justify-center overflow-hidden bg-background/60 lg:col-span-2 ${flipped ? "lg:order-last" : ""}`}
        >
          <div className="animated-backdrop absolute inset-0 opacity-80" />
          <div className="grid-overlay absolute inset-0" />
          <span className="absolute left-5 top-5 font-mono text-6xl font-bold text-foreground/5">
            0{index + 1}
          </span>
          <div className="relative grid size-28 place-items-center rounded-3xl border border-primary-glow/30 bg-surface/70 text-primary-glow shadow-glow backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-3 group-hover:scale-110">
            <Illustration className="size-14" strokeWidth={1.4} />
          </div>
        </div>

        <div className="min-w-0 p-6 sm:p-8 lg:col-span-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            <span className="font-mono uppercase tracking-widest text-primary-glow">
              {project.category}
            </span>
            <span className="text-muted-foreground">{project.year}</span>
            {project.status ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-glow/40 bg-primary-glow/10 px-2.5 py-0.5 font-medium text-primary-glow">
                <span className="size-1.5 animate-pulse rounded-full bg-primary-glow" />
                {project.status}
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 text-2xl font-semibold text-foreground sm:text-3xl">{project.title}</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>

          <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-foreground/80">
            Key Features
          </h4>
          <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-muted-foreground sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary-glow" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <ProjectLink href={project.demoUrl} label="Live Demo" icon={ExternalLink} variant="hero" />
            <ProjectLink
              href={project.sourceUrl}
              label="View Source Code"
              icon={Code2}
              variant="glass"
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="04 — What I've built" title="Featured Projects">
      <div className="space-y-8">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
