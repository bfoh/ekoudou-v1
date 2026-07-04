import { SmoothScroll } from "@/components/SmoothScroll";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhyUs } from "@/components/WhyUs";
import { ArrowsSection } from "@/components/ArrowsSection";
import { RewiredSteps } from "@/components/RewiredSteps";
import { ForAgents } from "@/components/ForAgents";
import { Testimonials } from "@/components/Testimonials";
import { Services } from "@/components/Services";
import { Features } from "@/components/Features";
import { Blog } from "@/components/Blog";
import { Outro } from "@/components/Outro";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <ArrowsSection />
        <RewiredSteps />
        <ForAgents />
        <Testimonials />
        <Services />
        <Features />
        <Blog />
        <Outro />
      </main>
      <Footer />
    </>
  );
}
