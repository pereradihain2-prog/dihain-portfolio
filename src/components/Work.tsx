/**
 * Work — "MY PROJECTS." A scattered polaroid collage. Each polaroid
 * starts small and tilted, then grows and settles into place as you
 * scroll ("developing photo" opening animation). Links to /work for
 * the full collection; each polaroid opens its own story page.
 */
import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { projects, workSection } from "@/content/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** Grows from 70% → 100% and settles into its tilt while scrolling in. */
function Develop({
  rotate,
  className,
  children,
}: {
  /** Final resting tilt in degrees */
  rotate: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center 0.55"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [reduced ? 1 : 0.7, 1]);
  const tilt = useTransform(scrollYProgress, [0, 1], [reduced ? rotate : rotate * 3, rotate]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [reduced ? 1 : 0.35, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, rotate: tilt, opacity }}>{children}</motion.div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl overflow-x-clip px-6 py-28 md:py-36">
      {/* heading, template style: mono eyebrow + two-tone headline */}
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.25em] text-muted">
          {workSection.badge.toUpperCase()}
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-6 font-heading text-6xl font-bold tracking-tight md:text-8xl">
          <span className="block text-ink">{workSection.headlineTop}</span>
          <span className="block text-ink/30">{workSection.headlineBottom}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.18}>
        <p className="mt-6 font-mono text-[11px] tracking-[0.25em] text-muted">
          {workSection.hint.toUpperCase()}
        </p>
      </Reveal>

      {/* the polaroid collage — scattered, tilted, growing in */}
      <div className="mt-24 grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-x-6 md:gap-y-0">
        {projects[0] && (
          <Develop rotate={-2} className="md:col-span-6 md:col-start-1">
            <ProjectCard project={projects[0]} />
          </Develop>
        )}
        {projects[1] && (
          <Develop rotate={2.5} className="md:col-span-5 md:col-start-8 md:mt-40">
            <ProjectCard project={projects[1]} />
          </Develop>
        )}
        {projects[2] && (
          <Develop rotate={-1.5} className="md:col-span-5 md:col-start-4 md:-mt-10">
            <ProjectCard project={projects[2]} />
          </Develop>
        )}
      </div>

      {/* all projects CTA */}
      <Reveal delay={0.1}>
        <div className="mt-24 flex flex-wrap items-center justify-center gap-6">
          <Button to={workSection.allCta.route}>{workSection.allCta.label}</Button>
          <span className="font-mono text-[11px] tracking-[0.25em] text-muted">
            {projects.length} PROJECTS & COUNTING
          </span>
        </div>
      </Reveal>
    </section>
  );
}
