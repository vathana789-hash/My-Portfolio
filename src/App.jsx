import Navbar from "@/Layout/Navbar";
import About from "@/Sections/About";
import Contact from "@/Sections/Contact";
import Experience from "@/Sections/Experience";
import Hero from "@/Sections/Hero";
import Projects from "@/Sections/Projects";
import Skills from "@/Sections/Skills";
import Testimonials from "@/Sections/Testimonials";
import Footer from "./Layout/Footer";


function App() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />

    </div>
  );
}

export default App;