"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "framer-motion";

// Lottie player + JSON both load lazily on scroll-in so they never block LCP.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

interface LazyLottieProps {
  /** JSON path under /public, e.g. "/lottie/wave.json" */
  src: string;
  className?: string;
  /** Plays once by default (ANIMATION.md — once, not looping) */
  loop?: boolean;
}

/**
 * Decorative Lottie micro-animation (max 3 on the site).
 * Reduced motion → renders the static first frame, no playback.
 */
export default function LazyLottie({ src, className, loop = false }: LazyLottieProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const [data, setData] = useState<object | null>(null);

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
      {data && <Lottie animationData={data} loop={loop} autoplay={!reduced} />}
    </div>
  );
}
