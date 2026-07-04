"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { Stat } from "@/content/site";
import { EASE_ENGINE } from "@/lib/motion";

// Quarter-circle arc geometry for the gauge behind each number
const ARC_PATH = "M 8 56 A 48 48 0 0 1 56 8";
const ARC_LENGTH = 2 * Math.PI * 48 * 0.25;

/**
 * Speedometer counter: the number sweeps 0 → target over ~1.2s,
 * decelerating like a needle settling, while a thin 90° arc gauge
 * fills in sync. Fires once on scroll-in. Reduced motion → the
 * final number simply appears.
 */
export default function StatCounter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(stat.value);
      setProgress(1);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 1.2,
      ease: EASE_ENGINE,
      onUpdate: (v) => {
        setDisplay(Math.round(v));
        setProgress(stat.value === 0 ? 1 : v / stat.value);
      },
    });
    return () => controls.stop();
  }, [inView, reduced, stat.value]);

  return (
    <div ref={ref} className="relative">
      <div className="relative inline-block">
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="absolute -left-4 -top-3 h-16 w-16"
          fill="none"
        >
          <path d={ARC_PATH} stroke="currentColor" strokeWidth="2" className="text-line" />
          <path
            d={ARC_PATH}
            stroke="currentColor"
            strokeWidth="2"
            className="text-racing"
            strokeDasharray={ARC_LENGTH}
            strokeDashoffset={ARC_LENGTH * (1 - progress)}
          />
        </svg>
        <p className="relative font-mono text-6xl font-semibold text-paper md:text-7xl">
          {/* Screen readers get the real number immediately, not the sweep */}
          <span aria-hidden="true">{display}</span>
          <span className="sr-only">{stat.value}</span>
        </p>
      </div>
      <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-titanium">
        {stat.label}
      </p>
    </div>
  );
}
