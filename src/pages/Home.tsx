/**
 * Home — the main single-page flow. Section order lives here.
 * The preloader plays once per visit (not again when you come
 * back from a project page).
 */
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { scrollToAnchor } from "@/lib/motion";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";
import { Studio } from "@/components/Studio";
import { About } from "@/components/About";
import { Toolkit } from "@/components/Toolkit";
import { Contact } from "@/components/Contact";

/** Remembered across route changes so the counter only plays once. */
let preloaderPlayed = false;

export default function Home() {
  const [loaded, setLoaded] = useState(preloaderPlayed);
  const { hash } = useLocation();

  // arriving with a hash (e.g. nav click from a project page) →
  // scroll to that section once the page is up
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const timer = setTimeout(() => scrollToAnchor(hash), 350);
    return () => clearTimeout(timer);
  }, [hash]);

  function onPreloaderDone() {
    preloaderPlayed = true;
    setLoaded(true);
  }

  return (
    <motion.div
      initial={{ opacity: preloaderPlayed ? 0 : 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45 }}
    >
      <AnimatePresence>
        {!loaded && <Preloader onDone={onPreloaderDone} />}
      </AnimatePresence>

      <main>
        <Hero ready={loaded} />
        <Manifesto />
        <Ticker />
        <Work />
        <Studio />
        <About />
        <Toolkit />
        <Contact />
      </main>
    </motion.div>
  );
}
