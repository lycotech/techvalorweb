import Intro from "@/components/Intro";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Terminal from "@/components/Terminal";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import TechStack from "@/components/sections/TechStack";
import Process from "@/components/sections/Process";
import Network from "@/components/sections/Network";
import Stats from "@/components/sections/Stats";
import CodeShowcase from "@/components/sections/CodeShowcase";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <Intro />
      <Cursor />
      <Navbar />
      <Terminal />
      <main id="top">
        <Hero />
        <Services />
        <Products />
        <TechStack />
        <Process />
        <Network />
        <Stats />
        <CodeShowcase />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
