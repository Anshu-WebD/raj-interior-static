import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import Hero from "@/components/Hero";
import Dream from "@/components/Dream";
import Services from "@/components/Services";
import Interiors from "@/components/Interiors";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Collaborate from "@/components/Collaborate";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Dream />
        <Services />
        <Interiors />
        <About />
        <Process />
        <Projects />
        <Collaborate />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
