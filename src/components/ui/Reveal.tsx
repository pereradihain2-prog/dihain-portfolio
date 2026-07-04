"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fade, fadeUp, viewportOnce } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  /** Delay in seconds (for simple sequencing) */
  delay?: number;
  className?: string;
}

/**
 * Scroll reveal wrapper: fades up 24px on enter, fires once.
 * Reduced motion → simple 200ms fade, no movement.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={reduced ? fade : fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  );
}
