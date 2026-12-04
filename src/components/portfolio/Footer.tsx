import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

const linkClass =
  "grid size-10 place-items-center rounded-full border border-input text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-glow/60 hover:text-primary-glow";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-12 text-center sm:px-8">
        <div>
          <p className="font-display text-xl font-semibold text-foreground">{profile.name}</p>
          <p className="mt-2 text-sm italic text-muted-foreground">
            "Designed with passion. Built with code."
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={linkClass}>
            <FaGithub className="size-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={linkClass}>
            <FaLinkedinIn className="size-4" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className={linkClass}>
            <Mail className="size-4" />
          </a>
        </div>

        <Button
          type="button"
          variant="glass"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp />
          Back to Top
        </Button>

        <p className="text-xs text-muted-foreground">
          © 2026 {profile.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
