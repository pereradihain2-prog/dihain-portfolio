/**
 * Hero — the opening screen, styled after the Portfoliob template:
 * a burnt-orange backdrop with the portrait front and center.
 * Layers (back → front):
 *   1. ember gradient + blueprint grid + "+" crosshair marks
 *   2. giant ghost name (parallax: rises as you scroll)
 *   3. portrait, anchored to the hero's bottom edge
 *   4. left copy block + the giant name (in front of the portrait)
 *   5. floating white cards + dark "Let's Talk" card (desktop)
 */
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { MouseEvent } from "react";
import { hero } from "@/content/site";
import { EASE, staggerParent, fadeUp, scrollToAnchor } from "@/lib/motion";
import { Button } from "@/components/ui/Button";

interface HeroProps {
  /** false while the preloader is still up — the intro waits for it */
  ready: boolean;
}

/** One floating white reference card that drifts with the cursor. */
function Chip({
  label,
  sub,
  position,
  depth,
  index,
  ready,
  smx,
  smy,
}: {
  label: string;
  sub: string;
  position: string;
  depth: number;
  index: number;
  ready: boolean;
  smx: ReturnType<typeof useSpring>;
  smy: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(smx, (v: number) => v * depth);
  const y = useTransform(smy, (v: number) => v * depth);

  return (
    // outer div = cursor drift · inner div = entrance animation
    <motion.div className={`absolute ${position}`} style={{ x, y }}>
      <motion.div
        className="rounded-2xl bg-white px-5 py-4 shadow-[0_16px_40px_rgb(0_0_0_/_0.25)]"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.0 + index * 0.15, duration: 0.8, ease: EASE }}
      >
        <p className="flex items-center gap-2 font-heading text-sm font-semibold text-neutral-900">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {label}
        </p>
        <p className="mt-1 font-mono text-[11px] tracking-wider text-neutral-500">{sub}</p>
      </motion.div>
    </motion.div>
  );
}

export function Hero({ ready }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // --- scroll parallax: layers move at different speeds -------
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 140]);
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -120]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 60]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // --- mouse parallax for the floating cards -------------------
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });
  const chipDepths = [30, 20];

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (reduced) return;
    const { innerWidth, innerHeight } = window;
    mx.set(e.clientX / innerWidth - 0.5);
    my.set(e.clientY / innerHeight - 0.5);
  }

  const statementLines = hero.statement.split("\n");

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMouseMove}
      className="hero-ember relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* layer 1 — grid, crosshairs, soft vignette */}
      <div className="hero-grid absolute inset-0" aria-hidden />
      <div aria-hidden className="pointer-events-none absolute inset-0 font-mono text-sm text-white/30">
        <span className="absolute left-[16%] top-[18%]">+</span>
        <span className="absolute left-[46%] top-[10%]">+</span>
        <span className="absolute right-[12%] top-[34%]">+</span>
        <span className="absolute left-[8%] top-[62%]">+</span>
        <span className="absolute right-[30%] top-[74%]">+</span>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 20%, transparent 55%, rgb(0 0 0 / 0.28) 100%)",
        }}
      />

      {/* layer 2 — giant ghost name behind the portrait */}
      <motion.span
        aria-hidden
        style={{ y: ghostY }}
        className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[clamp(6rem,21vw,20rem)] leading-none text-white/10"
      >
        {hero.ghostWord}
      </motion.span>

      {/* layer 3 — the portrait, anchored to the hero's bottom */}
      {hero.portrait && (
        <motion.div
          aria-hidden={false}
          style={{ y: portraitY }}
          className="pointer-events-none absolute bottom-[11svh] left-1/2 z-[5] -translate-x-1/2 lg:bottom-[15svh]"
          initial={{ opacity: 0, y: 60 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 1, ease: EASE }}
        >
          <img
            src={hero.portrait}
            alt={hero.portraitAlt}
            className="portrait-mask h-[42svh] w-auto max-w-none object-cover sm:h-[48svh] lg:h-[58svh]"
          />
        </motion.div>
      )}

      {/* layer 4a — the left copy block */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-28 pb-[38svh] sm:pb-[30svh] lg:pb-56"
        style={{ opacity: fadeOut }}
        variants={staggerParent(0.12, 0.15)}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
      >
        <div className="max-w-md">
          <motion.p
            variants={fadeUp}
            className="font-mono text-[11px] tracking-[0.35em] text-white/70"
          >
            {hero.eyebrow.toUpperCase()}
          </motion.p>

          <h1 className="mt-5 font-heading text-2xl font-bold uppercase leading-snug tracking-wide text-white md:text-3xl">
            {statementLines.map((line) => (
              <span key={line} className="block overflow-hidden">
                <motion.span variants={fadeUp} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-sm text-sm leading-relaxed text-white/75 md:text-base"
          >
            {hero.subline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <Button
              anchor={hero.primaryCta.anchor}
              className="bg-bg text-ink hover:shadow-[0_0_36px_rgb(0_0_0_/_0.4)]"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              anchor={hero.ghostCta.anchor}
              variant="ghost"
              className="border-white/30 bg-white/10 text-white hover:border-white/60 hover:shadow-[0_0_28px_rgb(255_255_255_/_0.15)]"
            >
              {hero.ghostCta.label}
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* layer 5 — floating white cards (desktop only) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        {hero.chips.map((chip, i) => {
          const positions = ["right-[7%] top-[24%]", "right-[15%] top-[52%]"];
          return (
            <Chip
              key={chip.label}
              label={chip.label}
              sub={chip.sub}
              position={positions[i % positions.length]}
              depth={chipDepths[i % chipDepths.length]}
              index={i}
              ready={ready}
              smx={smx}
              smy={smy}
            />
          );
        })}
      </div>

      {/* layer 5b — the dark "Let's Talk" card (desktop only) */}
      <motion.div
        className="absolute bottom-[9%] right-[4%] z-20 hidden lg:block"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1.3, duration: 0.8, ease: EASE }}
      >
        <button
          onClick={() => scrollToAnchor(hero.talkCard.anchor)}
          className="group flex items-center gap-4 rounded-2xl bg-bg/90 py-3 pl-3 pr-4 text-left shadow-[0_16px_40px_rgb(0_0_0_/_0.35)] backdrop-blur transition-transform duration-300 hover:-translate-y-1"
        >
          {hero.portrait && (
            <img
              src={hero.portrait}
              alt=""
              className="h-12 w-12 rounded-xl object-cover object-top"
            />
          )}
          <span>
            <span className="block font-mono text-[10px] tracking-widest text-muted">
              {hero.talkCard.title.toUpperCase()}
            </span>
            <span className="block font-heading text-sm font-semibold text-ink">
              {hero.talkCard.name}
            </span>
            <span className="block text-xs text-muted">{hero.talkCard.role}</span>
          </span>
          <span className="ml-2 flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-bg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </button>
      </motion.div>

      {/* layer 4b — the giant name, bottom-left, in front of the portrait */}
      <motion.div
        aria-hidden
        style={{ y: nameY }}
        className="pointer-events-none absolute bottom-0 left-0 z-10 w-full select-none"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 1, ease: EASE }}
      >
        <div className="mx-auto max-w-6xl px-6 pb-4 md:pb-6">
          <p className="mb-2 font-mono text-xs tracking-[0.25em] text-white/70">
            {hero.stamp}
          </p>
          <span className="block font-display text-[clamp(4.2rem,15.5vw,15rem)] leading-[0.9] text-white">
            {hero.giantName}
          </span>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-8 right-6 z-20 lg:left-1/2 lg:right-auto lg:-translate-x-1/2"
        style={{ opacity: fadeOut }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.7, duration: 0.8 }}
      >
        <span className="flex items-center gap-3 rounded-full bg-bg/60 px-5 py-2.5 font-mono text-[10px] tracking-[0.35em] text-white/80 backdrop-blur">
          {hero.scrollCue.toUpperCase()}
          <motion.span
            aria-hidden
            animate={reduced ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-accent-soft"
          >
            ↓
          </motion.span>
        </span>
      </motion.div>
    </section>
  );
}
