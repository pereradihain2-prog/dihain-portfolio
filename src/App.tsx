/**
 * App — routing + everything that appears on every page.
 * "/"               → Home (all the sections)
 * "/project/<slug>" → ProjectPage (one project, full story)
 */
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import Home from "@/pages/Home";
import ProjectPage from "@/pages/ProjectPage";
import ContactPage from "@/pages/ContactPage";
import AboutPage from "@/pages/AboutPage";

export default function App() {
  const location = useLocation();

  return (
    <>
      <SmoothScroll />
      <div className="noise" aria-hidden />
      <Nav />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/project/:slug" element={<ProjectPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </>
  );
}
