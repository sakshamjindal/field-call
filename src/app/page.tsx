import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { Transform } from "@/components/sections/Transform";
import { Results } from "@/components/sections/Results";
import { Testimonials } from "@/components/sections/Testimonials";
import { Dashboard } from "@/components/sections/Dashboard";
import { CtaFooter } from "@/components/sections/CtaFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />
        <Transform />
        <Results />
        <Testimonials />
        <Dashboard />
        <CtaFooter />
      </main>
      <Footer />
    </>
  );
}
