/**
 * motion.ts — shared animation values so every section moves the same way.
 * Tweak EASE / durations here and the whole site follows.
 */
import type { Variants } from "motion/react";

/** The site's signature ease — fast start, soft landing. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fade + rise. Used by <Reveal> and most staggered children. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

/** Parent container that staggers its children's `fadeUp`. */
export const staggerParent = (stagger = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/**
 * Smooth-scroll to an in-page anchor like "#work".
 * Uses Lenis when it's running, native smooth scroll otherwise.
 */
export function scrollToAnchor(anchor: string) {
  const el = document.querySelector(anchor);
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: -72, duration: 1.4 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
