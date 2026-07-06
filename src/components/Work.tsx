/**
 * Work — THE standout interaction.
 * On desktop the section pins to the screen and the project shelf
 * slides horizontally as you scroll (with an accent progress bar).
 * On mobile / reduced-motion it gracefully falls back to a
 * vertical stack of the same cards.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { projects, workSection } from "@/content/site";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** Desktop: pinned section with a scroll-driven horizontal shelf. */
function HorizontalShelf() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  // measure how far the shelf must travel (track width - viewport)
  useEffect(() => {
    function measure() {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    // total height = one screen + the horizontal distance, so scroll
    // speed feels 1:1 with the sideways movement
    <div ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-stretch gap-8 px-6 md:px-12">
          {/* lead panel: the section heading rides the shelf */}
          <div className="flex w-[34vw] min-w-[320px] flex-col justify-center pr-8">
            <p className="font-mono text-xs tracking-[0.3em] text-accent">
              {workSection.eyebrow}
            </p>
            <h2 className="mt-4 font-heading text-5xl font-bold tracking-tight text-ink xl:text-6xl">
              {workSection.headline}
            </h2>
            <p className="mt-6 flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-muted">
              {workSection.hint.toUpperCase()}
              <span aria-hidden className="text-accent">⟶</span>
            </p>
          </div>

          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              className={project.featured ? "w-[44vw] min-w-[460px]" : "w-[38vw] min-w-[400px]"}
            />
          ))}

          {/* breathing room at the end of the shelf */}
          <div className="w-[10vw]" />
        </motion.div>

        {/* progress bar */}
        <div className="absolute bottom-10 left-1/2 h-[2px] w-48 -translate-x-1/2 overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full origin-left bg-accent"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </div>
  );
}

/** Mobile / reduced-motion: the same cards, stacked vertically. */
function VerticalStack() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow={workSection.eyebrow} headline={workSection.headline} />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal
            key={project.slug}
            delay={(i % 2) * 0.12}
            className={project.featured ? "md:col-span-2" : undefined}
          >
            <ProjectCard project={project} className="h-full" />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Work() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useReducedMotion();

  return (
    <section id="work" className="relative">
      {isDesktop && !reduced ? <HorizontalShelf /> : <VerticalStack />}
    </section>
  );
}
