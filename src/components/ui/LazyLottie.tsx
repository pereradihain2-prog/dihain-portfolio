"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "framer-motion";
import type { LottieRefCurrentProps } from "lottie-react";

// Lottie player + JSON both load lazily on scroll-in so they never block LCP.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface LazyLottieProps {
  /** JSON path under /public, e.g. "/lottie/wave.json" */
  src: string;
  className?: string;
  /** Plays once by default (ANIMATION.md — once, not looping) */
  loop?: boolean;
  /**
   * Which frame to show statically under reduced motion:
   * "first" for idle poses (wave), "last" for end states
   * (drawn checkmark, parked car).
   */
  restFrame?: "first" | "last";
}

/**
 * Decorative Lottie micro-animation (max 3 on the site).
 * Reduced motion → a static frame, no playback.
 */
export default function LazyLottie({
  src,
  className,
  loop = false,
  restFrame = "first",
}: LazyLottieProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [data, setData] = useState<{ op?: number } | null>(null);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    fetch(src)
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        /* decorative — fail silently */
      });
    return () => {
      cancelled = true;
    };
  }, [inView, src]);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {data && (
        <Lottie
          lottieRef={lottieRef}
          animationData={data}
          loop={loop}
          autoplay={!reduced}
          onDOMLoaded={() => {
            if (reduced && restFrame === "last") {
              lottieRef.current?.goToAndStop(Math.max((data.op ?? 1) - 1, 0), true);
            }
          }}
        />
      )}
    </div>
  );
}
