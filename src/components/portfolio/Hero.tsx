import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Braces, Cpu, MessageCircle, Terminal } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import portraitAsset from "@/assets/portrait.webp.asset.json";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/portfolio-data";

// Fixed positions so the server and the browser draw the same particles.
const particles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: 2 + (i % 3),
  delay: `${(i % 6) * -2}s`,
  duration: `${10 + (i % 5) * 2}s`,
}));

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backdropY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative isolate flex min-h-svh items-center overflow-hidden pb-16 pt-28"
    >
      {/* Background layers */}
      <motion.div aria-hidden style={{ y: backdropY }} className="absolute inset-0 -z-20">
        <div className="animated-backdrop absolute inset-0" />
        <div className="grid-overlay absolute inset-0" />
      </motion.div>
      <div
        aria-hidden
        className="pointer-events-none absolute -z-10 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl transition-[left,top] duration-300 ease-out"
        style={{ left: "var(--mx, 70%)", top: "var(--my, 35%)" }}
      />
      <div aria-hidden className="absolute inset-0 -z-10">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-background"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.p
            variants={item}
            className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-primary-glow/30 bg-primary-glow/10 px-4 py-1.5 text-xs font-medium text-primary-glow sm:text-sm"
          >
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-glow opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-primary-glow" />
            </span>
            {profile.availability}
          </motion.p>

          <motion.p variants={item} className="mt-8 font-mono text-base text-muted-foreground">
            Hi, I'm
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-2 text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl xl:text-7xl"
          >
            Siva Sai <span className="text-gradient">Dhanush Bandi</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 text-base font-medium text-foreground/90 sm:text-lg md:text-xl"
          >
            {profile.role}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-5 border-l-2 border-primary pl-4 text-lg italic text-foreground/80 sm:text-xl"
          >
            "{profile.tagline}"
          </motion.p>
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild variant="hero" size="xl">
              <a href="#projects">
                Explore My Projects
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#contact">
                <MessageCircle />
                Let's Connect
              </a>
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="grid size-11 place-items-center rounded-full border border-input bg-surface/50 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-glow/60 hover:text-primary-glow"
            >
              <FaGithub className="size-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-11 place-items-center rounded-full border border-input bg-surface/50 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-glow/60 hover:text-primary-glow"
            >
              <FaLinkedinIn className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: portraitY }}
          className="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]"
        >
          <div aria-hidden className="absolute inset-4 rounded-full bg-gradient-primary opacity-40 blur-3xl" />
          <div className="gradient-border relative aspect-square rounded-full p-2">
            <div className="size-full overflow-hidden rounded-full border border-border bg-surface">
              <img
                src={portraitAsset.url}
                alt="Portrait of Siva Sai Dhanush Bandi"
                width={900}
                height={900}
                fetchPriority="high"
                className="size-full scale-[1.12] object-cover"
              />
            </div>
          </div>

          {/* Floating code-inspired chips */}
          <div
            aria-hidden
            className="float-slow glass-card absolute -left-4 top-6 hidden items-center gap-2 px-3 py-2 font-mono text-xs text-primary-glow sm:flex"
          >
            <Braces className="size-4" />
            {"<FullStack />"}
          </div>
          <div
            aria-hidden
            className="float-slow glass-card absolute -right-4 top-1/2 hidden items-center gap-2 px-3 py-2 font-mono text-xs text-primary-glow sm:flex"
            style={{ animationDelay: "-2.5s" }}
          >
            <Cpu className="size-4" />
            model.fit()
          </div>
          <div
            aria-hidden
            className="float-slow glass-card absolute -bottom-2 left-6 flex items-center gap-2 px-3 py-2 font-mono text-xs text-foreground/80"
            style={{ animationDelay: "-4.5s" }}
          >
            <Terminal className="size-4 text-primary-glow" />
            build --ideas
            <span className="caret-blink inline-block h-3.5 w-1.5 bg-primary-glow" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
