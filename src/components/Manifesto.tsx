/**
 * Manifesto — the intro statement that "lights up" word by word
 * as you scroll through it. Words wrapped in *asterisks* in
 * site.ts render in the accent color.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { manifesto } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const accent = word.startsWith("*") && word.endsWith("*");
  const clean = accent ? word.slice(1, -1) : word;

  return (
    <motion.span
      style={{ opacity }}
      className={accent ? "text-accent" : undefined}
    >
      {clean}{" "}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });

  const words = manifesto.text.split(" ");

  return (
    <section className="relative mx-auto max-w-4xl px-6 py-32 md:py-44">
      {/* mono eyebrow, template style — every section opens the same way */}
      <Reveal>
        <p className="font-mono text-[11px] tracking-[0.25em] text-muted">
          {manifesto.badge.toUpperCase()}
        </p>
      </Reveal>

      <div ref={ref} className="mt-10">
        <p className="font-heading text-2xl font-semibold leading-snug tracking-tight md:text-4xl md:leading-snug">
          {words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              word={word}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
