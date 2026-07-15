/**
 * WorkPage (/work) — the full project wall. Opens like the other
 * pages (giant headline + stamp), then every polaroid in a
 * balanced, gently tilted grid. Each links to /project/<slug>.
 */
import { useEffect } from "react";
import { motion } from "motion/react";
import { projects, workPage } from "@/content/site";
import { fadeUp, staggerParent } from "@/lib/motion";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export default function WorkPage() {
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
      className="mx-auto max-w-6xl overflow-x-clip px-6 pb-28 pt-32"
    >
      {/* giant headline, matching the other pages */}
      <motion.div variants={staggerParent(0.1)} initial="hidden" animate="show">
        <motion.p
          variants={fadeUp}
          className="font-mono text-xs tracking-[0.25em] text-muted"
        >
          {workPage.brand}
        </motion.p>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.h1
            variants={fadeUp}
            className="mt-4 font-display text-[clamp(3.2rem,10.5vw,10rem)] leading-[0.95] text-ink"
          >
            {workPage.title}
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="pb-4 font-mono text-xs tracking-[0.15em] text-muted"
          >
            <span className="font-semibold text-ink">{workPage.stamp}</span>{" "}
            {workPage.scrollNote}
          </motion.p>
        </div>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.25em] text-muted">
          <span>{workPage.pill.toUpperCase()}</span>
          <span aria-hidden className="text-accent">·</span>
          <span>
            {workPage.countTemplate
              .replace("{count}", String(projects.length))
              .toUpperCase()}
          </span>
        </motion.div>
      </motion.div>

      {/* the wall — balanced two-column polaroid grid */}
      <div className="mt-20 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-20">
        {projects.map((project, i) => (
          <Reveal
            key={project.slug}
            delay={(i % 2) * 0.12}
            className={i % 2 === 1 ? "md:mt-24" : undefined}
          >
            <div style={{ rotate: `${i % 2 === 0 ? -1.5 : 1.8}deg` }}>
              <ProjectCard project={project} />
            </div>
          </Reveal>
        ))}
      </div>

      {/* closing CTA */}
      <Reveal delay={0.1}>
        <div className="mt-28 border-t border-line pt-12 text-center">
          <p className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
            {workPage.cta.label}
          </p>
          <div className="mt-8 flex justify-center">
            <Button to={workPage.cta.route}>{workPage.cta.buttonLabel}</Button>
          </div>
        </div>
      </Reveal>
    </motion.main>
  );
}
