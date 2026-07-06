/**
 * Studio — the Northrise Digital banner. A wide glass panel with a
 * giant outlined "N" watermark that drifts on scroll.
 */
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { studio } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Studio() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [60, reduced ? 60 : -60]);

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-6 py-28 md:py-36">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] px-8 py-14 md:px-16 md:py-20">
          {/* ember glow along the top edge */}
          <div
            aria-hidden
            className="absolute inset-x-0 -top-24 h-48 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse 60% 100% at 50% 0%, rgb(255 90 31 / 0.22), transparent 70%)",
            }}
          />
          {/* giant outlined watermark */}
          <motion.span
            aria-hidden
            style={{ y: watermarkY }}
            className="text-outline pointer-events-none absolute -right-6 top-1/2 -translate-y-1/2 select-none font-display text-[16rem] leading-none opacity-70 md:text-[24rem]"
          >
            N
          </motion.span>

          <div className="relative max-w-2xl">
            <p className="font-mono text-xs tracking-[0.3em] text-accent">
              {studio.eyebrow}
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold tracking-tight text-ink md:text-5xl">
              {studio.headline}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
              {studio.body}
            </p>
            <div className="mt-9">
              <Button href={studio.cta.href}>{studio.cta.label}</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
