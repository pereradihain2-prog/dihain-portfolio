/**
 * Reveal — wrap anything in <Reveal> and it fades/slides in
 * the first time it scrolls into view. Used across every section.
 */
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Extra delay in seconds (use for manual stagger between siblings) */
  delay?: number;
  /** Slide distance in px (0 = pure fade) */
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 36 }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
