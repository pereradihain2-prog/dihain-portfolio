/**
 * StackPage (/stack) — what I build with. Opens like the other
 * pages (giant headline + stamp), then the four tool cards with
 * their polaroid-style caption bars.
 */
import { useEffect } from "react";
import { motion } from "motion/react";
import { toolkit } from "@/content/site";
import { fadeUp, staggerParent } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export default function StackPage() {
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-6xl px-6 pb-28 pt-32"
    >
      {/* giant headline, matching the other pages */}
      <motion.div variants={staggerParent(0.1)} initial="hidden" animate="show">
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs tracking-[0.25em] text-muted"
        >
          {toolkit.brand}
        </motion.p>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.h1
            variants={fadeUp}
            className="mt-4 font-display text-[clamp(3.4rem,11.5vw,11rem)] leading-[0.95] text-ink"
          >
            {toolkit.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="pb-4 font-mono text-xs tracking-[0.15em] text-muted"
          >
            <span className="font-semibold text-ink">{toolkit.stamp}</span>{" "}
            {toolkit.scrollNote}
          </motion.p>
        </div>

        <motion.p
          variants={fadeUp}
          className="mt-8 font-mono text-[11px] tracking-[0.25em] text-muted"
        >
          {toolkit.hint.toUpperCase()}
        </motion.p>
      </motion.div>

      {/* the cards — white plates with the polaroid caption bar */}
      <motion.div
        className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        variants={staggerParent(0.1, 0.3)}
        initial="hidden"
        animate="show"
      >
        {toolkit.groups.map((group, i) => (
          <motion.div
            key={group.title}
            variants={fadeUp}
            className="rounded-2xl bg-white p-4 shadow-[0_2px_16px_rgb(0_0_0_/_0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgb(0_0_0_/_0.12)]"
          >
            <div className="flex items-center justify-between rounded-lg bg-neutral-100 px-4 py-2.5">
              <span className="font-heading text-sm font-semibold text-neutral-900">
                {group.title}
              </span>
              <span className="font-mono text-[11px] tracking-wide text-neutral-500">
                /0{i + 1}
              </span>
            </div>
            <ul className="px-2 pb-1 pt-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-line py-3 font-heading text-base font-medium text-ink transition-colors duration-300 last:border-0 hover:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      <Reveal delay={0.1}>
        <p className="mt-16 text-center font-mono text-[11px] tracking-[0.25em] text-muted">
          {toolkit.footnote.toUpperCase()}
        </p>
      </Reveal>

      {/* closing CTA */}
      <Reveal delay={0.1}>
        <div className="mt-28 border-t border-line pt-12 text-center">
          <p className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            {toolkit.cta.label}
          </p>
          <div className="mt-8 flex justify-center">
            <Button to={toolkit.cta.route}>{toolkit.cta.buttonLabel}</Button>
          </div>
        </div>
      </Reveal>
    </motion.main>
  );
}
