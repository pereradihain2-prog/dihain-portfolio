"use client";

import { motion, useReducedMotion } from "framer-motion";
import { stats } from "@/content/site";
import Container from "@/components/ui/Container";
import StatCounter from "@/components/StatCounter";
import { fade, fadeUp, stagger, viewportOnce } from "@/lib/motion";

/** Stats bar — three speedometer counters (ANIMATION.md set piece #3). */
export default function Stats() {
  const reduced = useReducedMotion();
  const item = reduced ? fade : fadeUp;

  return (
    <section aria-label="Key numbers" className="bg-carbon py-section-sm md:py-section">
      <Container>
        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8"
        >
          {stats.map((stat) => (
            <motion.li key={stat.label} variants={item}>
              <StatCounter stat={stat} />
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
