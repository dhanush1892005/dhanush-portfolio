import {
  Binary,
  Bot,
  BrainCircuit,
  Code2,
  Database,
  Network,
  Search,
  Server,
  Sparkles,
  Workflow,
  Wrench,
  LayoutTemplate,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiQdrant,
  SiReact,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

import { skillGroups } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const skillIcons: Record<string, IconType | LucideIcon> = {
  Python: SiPython,
  SQL: Database,
  JavaScript: SiJavascript,
  HTML: SiHtml5,
  CSS: SiCss,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "REST APIs": Network,
  "Artificial Intelligence": Sparkles,
  "Machine Learning": BrainCircuit,
  RAG: Workflow,
  Embeddings: Binary,
  "Vector Search": Search,
  Qdrant: SiQdrant,
  "AI Agents": Bot,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  "VS Code": VscVscode,
};

const groupIcons: Record<string, LucideIcon> = {
  "Programming Languages": Code2,
  "Frontend Development": LayoutTemplate,
  "Backend Development": Server,
  "AI & Machine Learning": BrainCircuit,
  Databases: Database,
  "Tools & Platforms": Wrench,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="03 — What I work with"
      title="Technical Skills"
      className="bg-surface/30"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const GroupIcon = groupIcons[group.title] ?? Code2;
          return (
            <Reveal
              key={group.title}
              delay={(i % 3) * 0.08}
              className={group.skills.length > 4 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
            >
              <div className="glass-card h-full p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                    <GroupIcon className="size-5" />
                  </span>
                  <h3 className="min-w-0 text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="grid grid-cols-2 gap-3">
                  {group.skills.map((skill) => {
                    const Icon = skillIcons[skill] ?? Code2;
                    return (
                      <li
                        key={skill}
                        className="group flex min-w-0 items-center gap-2.5 rounded-lg border border-border bg-background/50 px-3 py-3 text-sm text-foreground/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-glow/50 hover:bg-primary/10"
                      >
                        <Icon className="size-5 shrink-0 text-primary-glow transition-transform duration-300 group-hover:scale-125" />
                        <span className="min-w-0 leading-tight">{skill}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
