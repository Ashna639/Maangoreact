import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Portfolio from "./components/Portfolio";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Services />
        <Process />
        <About />
        <TechStack />
        <Portfolio />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
