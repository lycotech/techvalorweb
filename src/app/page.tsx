import Intro from "@/components/Intro";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Terminal from "@/components/Terminal";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
// Products section hidden for now. To restore: uncomment this import and <Products /> below,
// then re-add the nav link, footer column and terminal command (see README).
// import Products from "@/components/sections/Products";
import Clients from "@/components/sections/Clients";
import TechStack from "@/components/sections/TechStack";
import Process from "@/components/sections/Process";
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
        {/* <Products /> */}
        <Clients />
        <TechStack />
        <Process />
        <Stats />
        <CodeShowcase />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
