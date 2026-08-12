import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import { Hero } from "@/components/sections/hero";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Pricing } from "@/components/sections/pricing";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <AnimatedNavFramer />
      <main className="flex-1">
        <Hero />
        <LogoCloud />
        <Projects />
        <About />
        <Testimonials />
        <Faq />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
