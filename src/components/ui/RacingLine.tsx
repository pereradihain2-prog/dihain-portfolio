"use client";

import { motion, useReducedMotion } from "framer-motion";
import { drawLine, fade, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface RacingLineProps {
  className?: string;
}

/**
 * The signature element: a 2px racing-red line that draws itself
 * left → right as the section scrolls in. Once per section.
 * Reduced motion → the line simply fades in, no drawing.
 */
export default function RacingLine({ className }: RacingLineProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className={cn("h-0.5 w-full origin-left bg-racing", className)}
      variants={reduced ? fade : drawLine}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    />
  );
}
