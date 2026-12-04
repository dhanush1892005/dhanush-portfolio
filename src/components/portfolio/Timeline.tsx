import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Vertical line that draws itself in, with a glowing dot per item. */
export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ol className="relative space-y-10 pl-8 sm:pl-12">
      <motion.span
        aria-hidden
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-linear-to-b from-primary via-primary-glow to-transparent sm:left-[15px]"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      {children}
    </ol>
  );
}

export function TimelineItem({ children, index }: { children: ReactNode; index: number }) {
  return (
    <motion.li
      className="relative"
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        aria-hidden
        className="absolute -left-8 top-7 grid size-[15px] place-items-center rounded-full bg-gradient-primary shadow-glow sm:-left-12 sm:ml-2"
      >
        <span className="size-1.5 rounded-full bg-background" />
      </span>
      {children}
    </motion.li>
  );
}
