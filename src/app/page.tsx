import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Projects from "@/components/Projects";

/**
 * Single-page portfolio. Sections are added phase by phase —
 * Skills/Education (5), Contact/Footer (6).
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Projects />
      </main>
    </>
  );
}
