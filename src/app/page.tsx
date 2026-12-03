import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Technologies from "@/components/Technologies";
import Project from "@/components/Project";

export default function Home() {
  return (
    <main className="site-shell antialiased">
      <div className="content-width">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Technologies />
        <Project />
        <Contact />
      </div>
    </main>
  );
}
