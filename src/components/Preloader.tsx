/**
 * Preloader — the 0→100% counter that plays once on first load,
 * then the whole panel lifts away and the hero animates in.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { preloader } from "@/content/site";
import { EASE } from "@/lib/motion";

interface PreloaderProps {
  /** Called once the counter hits 100 (App then unmounts this) */
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const reduced = useReducedMotion();
  const doneRef = useRef(false);

  useEffect(() => {
    // Lock scrolling while the loader is up
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }

    const DURATION = 1400; // ms for 0 → 100
    const start = performance.now();
    let rafId: number;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setCount(Math.round(eased * 100));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        setTimeout(onDone, 250);
      }
    }
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone, reduced]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: EASE }}
      aria-hidden
    >
      <span className="font-display text-[clamp(5rem,20vw,14rem)] leading-none text-ink">
        {count}
        <span className="text-accent">%</span>
      </span>
      <span className="mt-6 font-mono text-xs tracking-[0.4em] text-muted">
        {preloader.label}
      </span>
      {/* thin progress line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-line">
        <div
          className="h-full bg-accent transition-[width] duration-100"
          style={{ width: `${count}%` }}
        />
      </div>
    </motion.div>
  );
}
