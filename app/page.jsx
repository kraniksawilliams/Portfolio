import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Certifications from "../components/Certifications";
import Achievements from "../components/Achievements";
import Education from "../components/Education";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "0 1.5rem" }}>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Achievements />
        <Education />
      </main>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 1.5rem" }}>
        <Footer />
      </div>
    </>
  );
}
