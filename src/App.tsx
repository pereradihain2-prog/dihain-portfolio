/**
 * App — the whole site, top to bottom. Reorder sections here.
 */
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";
import { Studio } from "@/components/Studio";
import { About } from "@/components/About";
import { Toolkit } from "@/components/Toolkit";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <SmoothScroll />
      <div className="noise" aria-hidden />

      <AnimatePresence>
        {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      <Nav />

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

      <Footer />
    </>
  );
}
