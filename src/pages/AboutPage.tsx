/**
 * AboutPage (/about) — the full story. Opens like the contact page
 * (giant headline + stamp), then the portrait polaroid, story,
 * fact cards, and counters. Marked "still growing" — add more
 * sections here as they're written (content lives in site.ts).
 */
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { about, aboutPage, hero } from "@/content/site";
import { fadeUp, staggerParent } from "@/lib/motion";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/About";

export default function AboutPage() {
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
      {/* giant headline, contact-page style */}
      <motion.div variants={staggerParent(0.1)} initial="hidden" animate="show">
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs tracking-[0.25em] text-muted"
        >
          {aboutPage.brand}
        </motion.p>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.h1
            variants={fadeUp}
            className="mt-4 font-display text-[clamp(3.4rem,11.5vw,11rem)] leading-[0.95] text-ink"
          >
            {aboutPage.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="pb-4 font-mono text-xs tracking-[0.15em] text-muted"
          >
            <span className="font-semibold text-ink">{aboutPage.stamp}</span>{" "}
            {aboutPage.scrollNote}
          </motion.p>
        </div>

        <motion.p variants={fadeUp} className="mt-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-600">
            <span aria-hidden className="text-accent">✳</span>
            {aboutPage.pill.toUpperCase()}
          </span>
        </motion.p>
      </motion.div>

      {/* the story so far */}
      <div className="mt-20 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          {hero.portrait && (
            <Reveal>
              <div className="rounded-2xl bg-white p-3 shadow-[0_2px_16px_rgb(0_0_0_/_0.06)]">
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
                <div className="h-full rounded-2xl bg-white p-4 text-center shadow-[0_2px_16px_rgb(0_0_0_/_0.05)]">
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
        </div>
      </div>

      {/* still growing + CTAs */}
      <Reveal delay={0.1}>
        <div className="mt-24 border-t border-line pt-10 text-center">
          <p className="font-mono text-[11px] tracking-[0.25em] text-muted">
            {aboutPage.wipNote.toUpperCase()}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Link
              to={aboutPage.ctas.work.target}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-heading text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_36px_rgb(255_90_31_/_0.45)]"
            >
              {aboutPage.ctas.work.label}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Button to={aboutPage.ctas.talk.route} variant="ghost">
              {aboutPage.ctas.talk.label}
            </Button>
          </div>
        </div>
      </Reveal>
    </motion.main>
  );
}
