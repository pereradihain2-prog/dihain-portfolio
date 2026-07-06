/**
 * About — "WHO IS / DIHAIN." A polaroid portrait card + animated
 * counters on the left, the story + gray fact cards on the right,
 * closing with the pull-quote and a link to the full /about page.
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
import { about, hero } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Number that counts up from 0 the first time it scrolls into view. */
export function Counter({ value }: { value: number }) {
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
    <motion.span ref={ref} className="font-display text-4xl text-ink md:text-5xl">
      {rounded}
    </motion.span>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      {/* heading, template style: pill badge + two-tone headline */}
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-600">
          <span aria-hidden className="text-accent">✳</span>
          {about.badge.toUpperCase()}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-heading text-6xl font-bold tracking-tight md:text-8xl">
          <span className="block text-ink">{about.headlineTop}</span>
          <span className="block text-ink/30">{about.headlineBottom}</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* portrait polaroid + counters */}
        <div className="flex flex-col gap-6">
          {hero.portrait && (
            <Reveal>
              <div className="rounded-2xl bg-white p-3 shadow-[0_2px_16px_rgb(0_0_0_/_0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgb(0_0_0_/_0.12)]">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={hero.portrait}
                    alt={hero.portraitAlt}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-lg bg-neutral-100 px-4 py-2.5">
                  <span className="flex items-center gap-2 font-heading text-sm font-semibold text-neutral-900">
                    <span aria-hidden className="text-accent">✳</span>
                    {about.portraitCaption.title}
                  </span>
                  <span className="font-mono text-[11px] tracking-wide text-neutral-500">
                    /{about.portraitCaption.category}
                  </span>
                </div>
              </div>
            </Reveal>
          )}

          <div className="grid grid-cols-3 gap-4">
            {about.stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.1 + i * 0.1}>
                <div className="h-full rounded-2xl bg-white p-4 text-center shadow-[0_2px_16px_rgb(0_0_0_/_0.05)] transition-all duration-500 hover:-translate-y-1">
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

        {/* story + fact cards */}
        <div>
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p
                className={
                  i === 0
                    ? "font-heading text-2xl font-semibold leading-snug tracking-tight text-ink md:text-3xl"
                    : "mt-6 text-base leading-relaxed text-muted md:text-lg"
                }
              >
                {paragraph}
              </p>
            </Reveal>
          ))}

          {/* gray fact cards, like the contact page */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {about.facts.map((fact, i) => (
              <Reveal key={fact.label} delay={0.1 + i * 0.06}>
                <div className="flex h-28 flex-col justify-between rounded-xl bg-neutral-200/60 p-5">
                  <p className="font-mono text-xs text-muted">{fact.label}</p>
                  <p className="font-heading text-sm font-bold uppercase leading-snug text-ink">
                    {fact.value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="mt-10 border-l-2 border-accent pl-6">
              <p className="font-heading text-xl font-semibold leading-snug tracking-tight text-ink md:text-2xl">
                {about.pullQuote}
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10">
              <Button to={about.cta.route} variant="ghost">
                {about.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
