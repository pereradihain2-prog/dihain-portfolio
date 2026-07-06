/**
 * Studio — the Northrise Digital feature banner. A burnt-orange
 * panel that echoes the hero: blueprint grid, crosshairs, a giant
 * ghost "NORTHRISE" drifting across, and the arrow-square button.
 */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { studio } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

export function Studio() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const ghostX = useTransform(scrollYProgress, [0, 1], [60, reduced ? 60 : -160]);

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <Reveal>
        <div className="hero-ember relative overflow-hidden rounded-[2rem] px-8 py-16 md:px-16 md:py-20">
          {/* hero motifs: grid + crosshairs */}
          <div className="hero-grid absolute inset-0" aria-hidden />
          <div aria-hidden className="pointer-events-none absolute inset-0 font-mono text-sm text-white/30">
            <span className="absolute left-[8%] top-[14%]">+</span>
            <span className="absolute right-[14%] top-[22%]">+</span>
            <span className="absolute left-[40%] top-[80%]">+</span>
            <span className="absolute right-[6%] top-[70%]">+</span>
          </div>

          {/* giant ghost word drifting on scroll */}
          <motion.span
            aria-hidden
            style={{ x: ghostX }}
            className="pointer-events-none absolute -bottom-6 left-0 select-none whitespace-nowrap font-display text-[clamp(6rem,16vw,14rem)] leading-none text-white/10"
          >
            {studio.ghostWord}
          </motion.span>

          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-white backdrop-blur">
              <span aria-hidden className="text-accent-soft">✳</span>
              {studio.badge.toUpperCase()}
            </span>

            <h2 className="mt-7 font-heading text-4xl font-bold uppercase leading-[1.05] tracking-tight text-white md:text-6xl">
              {studio.headline.split("\n").map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              {studio.body}
            </p>

            {/* mono chips row */}
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-[0.2em] text-white/70">
              {studio.chips.map((chip, i) => (
                <span key={chip} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden className="text-accent-soft">✳</span>}
                  {chip.toUpperCase()}
                </span>
              ))}
            </p>

            <Magnetic className="mt-10">
              <a
                href={studio.cta.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-8 bg-white py-3 pl-5 pr-3 font-heading text-sm font-semibold tracking-wide text-neutral-900 transition-all duration-300 hover:shadow-[0_12px_36px_rgb(0_0_0_/_0.3)]"
              >
                {studio.cta.label.toUpperCase()}
                <span className="flex h-9 w-9 items-center justify-center bg-accent text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
