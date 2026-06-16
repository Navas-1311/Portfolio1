import Background from "@/Components/Background";
import Navbar from "@/Components/Navbar";
import About from "@/Components/About";
import Hero from "@/Components/Hero";
import RecruiterBanner from "@/Components/RecruiterBanner";
import Projects from "@/Components/Projects";
import Skills from "@/Components/Skills";
import Experience from "@/Components/Experience";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";
import SectionTitle from "@/Components/SectionTitle";

<SectionTitle title="Projects" />


export default function Home() {
  return (
    <>
      <Background />

      <Navbar />
      <Hero />
      <RecruiterBanner />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}