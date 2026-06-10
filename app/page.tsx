import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import About from "./_components/About";
import Skills from "./_components/Skills";
import Projects from "./_components/Projects";
import Experience from "./_components/Experience";
import Contact from "./_components/Contact";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Subtle section dividers via relative positioning for glow lines */}
        <div className="relative">
          <About />
        </div>

        <div className="relative bg-[#0a0c14]">
          <Skills />
        </div>

        <div className="relative">
          <Projects />
        </div>

        <div className="relative bg-[#0a0c14]">
          <Experience />
        </div>

        <div className="relative">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
