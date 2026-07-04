"use client";

import { motion } from "framer-motion";

export type LightsStage = "hidden" | "on" | "out";

const row = {
  hidden: {},
  on: { transition: { staggerChildren: 0.15 } },
  out: {},
};

const light = {
  hidden: { opacity: 0.15 },
  on: { opacity: 1, transition: { duration: 0.12 } },
  out: { opacity: 0, transition: { duration: 0.12 } },
};

/**
 * F1 start lights for the hero ignition sequence: three lights
 * blink on in order, hold, then all cut out together ("lights out").
 * Purely decorative — hidden from assistive tech.
 */
export default function IgnitionLights({ stage }: { stage: LightsStage }) {
  return (
    <motion.div
      aria-hidden="true"
      className="flex gap-2.5"
      variants={row}
      initial="hidden"
      animate={stage}
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          variants={light}
          className="h-2.5 w-2.5 rounded-full bg-racing"
        />
      ))}
    </motion.div>
  );
}
