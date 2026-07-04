"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { hero, identity } from "@/content/site";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import MediaPlate from "@/components/ui/MediaPlate";
import SocialRow from "@/components/SocialRow";
import IgnitionLights, { type LightsStage } from "@/components/IgnitionLights";
import Ticker from "@/components/Ticker";
import { EASE_ENGINE, fade, fadeUp } from "@/lib/motion";

/** Name slams up from 24px below with a slight overshoot, then settles. */
const nameLaunch: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: [24, -6, 0],
    transition: { duration: 0.55, ease: EASE_ENGINE, times: [0, 0.75, 1] },
  },
};

/**
 * Hero with the ignition load sequence (ANIMATION.md set piece #1):
 * lights blink on → hold → lights out → name launches, content
 * staggers in after. Runs once per session (sessionStorage flag).
 * Reduced motion / repeat visit → simple fade, no lights.
 */
export default function Hero() {
  const reduced = useReducedMotion();
  const [launched, setLaunched] = useState(false);
  const [lights, setLights] = useState<LightsStage>("hidden");
  const [skipSequence, setSkipSequence] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("dp-ignition") === "1";
    if (reduced || seen) {
      setLaunched(true);
      return;
    }
    setSkipSequence(false);
    setLights("on");
    const out = setTimeout(() => setLights("out"), 850);
    const go = setTimeout(() => {
      setLaunched(true);
      sessionStorage.setItem("dp-ignition", "1");
    }, 1000);
    return () => {
      clearTimeout(out);
      clearTimeout(go);
    };
  }, [reduced]);

  const reveal = reduced || skipSequence ? fade : fadeUp;
  const state = launched ? "visible" : "hidden";

  return (
    <section id="home" aria-label="Introduction" className="bg-canvas pt-28">
      <Container>
        <div className="relative overflow-hidden rounded-card-lg border border-line bg-carbon p-8 md:p-14">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative">
            <div className="mb-6 h-2.5">
              {!skipSequence && <IgnitionLights stage={lights} />}
            </div>

            <motion.h1
              variants={reduced || skipSequence ? fade : nameLaunch}
              initial="hidden"
              animate={state}
              className="font-display text-[clamp(3.5rem,13vw,11rem)] uppercase leading-[0.92] text-paper"
            >
              {identity.heroName}
            </motion.h1>

            <motion.p
              variants={reveal}
              custom={0.15}
              initial="hidden"
              animate={state}
              className="mt-5 font-mono text-[13px] uppercase tracking-[0.08em] text-titanium"
            >
              {identity.heroRoleLine}
            </motion.p>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
              <motion.div variants={reveal} custom={0.25} initial="hidden" animate={state}>
                <p className="max-w-xl text-[19px] font-medium leading-relaxed text-paper">
                  {hero.intro.beforeAccent}
                  {/* The single racing-red hero word — bold so accent-on-carbon meets AA at large-text threshold */}
                  <strong className="font-bold text-racing">{hero.intro.accentWord}</strong>
                  {hero.intro.afterAccent}
                </p>
              </motion.div>

              <motion.div
                variants={reveal}
                custom={0.35}
                initial="hidden"
                animate={state}
                className="flex flex-col gap-6"
              >
                <MediaPlate
                  src={hero.portrait}
                  alt={hero.portraitAlt}
                  pendingLabel="Portrait — coming soon"
                  className="aspect-[16/7] lg:aspect-[16/6]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
                <p className="text-base leading-relaxed text-titanium">
                  {hero.currentFocus}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Button href={hero.primaryCta.anchor}>{hero.primaryCta.label}</Button>
                  <Button href={hero.ghostCta.anchor} variant="ghost">
                    {hero.ghostCta.label}
                  </Button>
                </div>
                <SocialRow links={hero.socials} />
              </motion.div>
            </div>
          </div>
        </div>
      </Container>

      <div className="mt-14">
        <Ticker />
      </div>
    </section>
  );
}
