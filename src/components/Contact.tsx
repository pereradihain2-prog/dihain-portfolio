/**
 * Contact — the short closing call-to-action on the home page.
 * The real contact experience lives at /contact — every button
 * here leads there.
 */
import { motion } from "motion/react";
import { contact } from "@/content/site";
import { fadeUp, staggerParent } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const words = contact.headline.split(" ");

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* ember glow rising from the bottom */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 100%, rgb(255 90 31 / 0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 py-32 text-center md:py-44">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.3em] text-accent">
            {contact.eyebrow}
          </p>
        </Reveal>

        <motion.h2
          className="mt-8 font-heading text-5xl font-bold tracking-tight text-ink md:text-7xl"
          variants={staggerParent(0.12, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
        >
          {words.map((word, i) => (
            <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span variants={fadeUp} className="inline-block">
                {word}
                {i < words.length - 1 && " "}
              </motion.span>
            </span>
          ))}
        </motion.h2>

        <Reveal delay={0.25}>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg">
            {contact.body}
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">
            <Button to="/contact">Let's talk</Button>
            <Button href={contact.linkedin.href} variant="ghost">
              {contact.linkedin.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
