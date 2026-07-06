/**
 * About — the student-builder story. Staggered paragraphs on the
 * left, a quick-facts glass card + animated counters on the right,
 * closed by the accent pull-quote.
 */
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { about } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Number that counts up from 0 the first time it scrolls into view. */
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration: 1.6, ease: "circOut" });
    return () => controls.stop();
  }, [inView, value, mv, reduced]);

  return (
    <motion.span ref={ref} className="font-display text-5xl text-ink md:text-6xl">
      {rounded}
    </motion.span>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading eyebrow={about.eyebrow} headline={about.headline} />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        {/* story */}
        <div>
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="mb-6 text-base leading-relaxed text-muted md:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <blockquote className="mt-10 border-l-2 border-accent pl-6">
              <p className="font-heading text-2xl font-semibold leading-snug tracking-tight text-ink md:text-3xl">
                {about.pullQuote}
              </p>
            </blockquote>
          </Reveal>
        </div>

        {/* quick facts + counters */}
        <div className="flex flex-col gap-6">
          <Reveal delay={0.15}>
            <div className="glass rounded-3xl p-7 transition-colors duration-500 hover:border-accent/30">
              <dl className="space-y-5">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="flex items-baseline justify-between gap-4 border-b border-line pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-[10px] tracking-[0.25em] text-accent">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-heading text-sm font-semibold text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-4">
            {about.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.2 + i * 0.1}>
                <div className="glass h-full rounded-2xl p-4 text-center transition-colors duration-500 hover:border-accent/30">
                  <div className="flex items-baseline justify-center gap-0.5">
                    <Counter value={stat.value} />
                    {stat.suffix && (
                      <span className="font-heading text-sm text-accent">{stat.suffix}</span>
                    )}
                  </div>
                  <p className="mt-2 text-[11px] leading-snug text-muted">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
