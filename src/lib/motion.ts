import type { Variants } from "framer-motion";

/**
 * Central motion library (ANIMATION.md). Every animated component
 * imports these — no one-off inline animations scattered around.
 *
 * Signature easing: fast launch, smooth settle — like a car
 * accelerating then holding a gear. Use everywhere unless noted.
 */
export const EASE_ENGINE = [0.22, 1, 0.36, 1] as const;

/** Scroll reveals fire once, slightly before fully in view. */
export const viewportOnce = { once: true, margin: "-10% 0px" } as const;

/**
 * Standard scroll reveal: fade up 24px. Pass a delay (seconds)
 * via the motion component's `custom` prop when sequencing.
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_ENGINE, delay },
  }),
};

/**
 * Reduced-motion fallback for EVERY animation: a simple 200ms
 * fade, no movement (ANIMATION.md — reduced motion is law).
 */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.2, delay },
  }),
};

/** Container that staggers its children 60ms apart. */
export const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

/** The racing line: width 0 → full, drawn left to right (~0.6s). */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease: EASE_ENGINE } },
};
