import Nav from "@/components/Nav";
import Hero from "@/components/Hero";

/**
 * Single-page portfolio. Sections are added phase by phase —
 * Stats/About (3), Projects (4), Skills/Education (5),
 * Contact/Footer (6).
 */
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
      </main>
    </>
  );
}
