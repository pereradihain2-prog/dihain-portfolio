/**
 * Toolkit — four glass cards of tools, chips staggering in as the
 * grid scrolls into view.
 */
import { motion } from "motion/react";
import { toolkit } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerParent } from "@/lib/motion";

export function Toolkit() {
  return (
    <section id="toolkit" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading eyebrow={toolkit.eyebrow} headline={toolkit.headline} />

      <motion.div
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        variants={staggerParent(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-12% 0px" }}
      >
        {toolkit.groups.map((group) => (
          <motion.div
            key={group.title}
            variants={fadeUp}
            className="glass group rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_12px_40px_rgb(255_90_31_/_0.1)]"
          >
            <h3 className="flex items-center gap-2.5 font-mono text-xs tracking-[0.25em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
              {group.title.toUpperCase()}
            </h3>
            <ul className="mt-6 space-y-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-line pb-3 font-heading text-base font-medium text-ink transition-colors duration-300 last:border-0 last:pb-0 hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
