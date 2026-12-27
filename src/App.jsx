import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProject from "./components/FeaturedProject";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Coursework from "./components/Coursework";
import BeyondCode from "./components/BeyondCode";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { keepScrollPlace } from "./lib/scrollMemory";

export default function App() {
  useEffect(keepScrollPlace, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <FeaturedProject />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Coursework />
        <BeyondCode />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
