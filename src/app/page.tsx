import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { Gallery } from "@/components/Gallery";
import { Stats } from "@/components/Stats";
import { Testimonials } from "@/components/Testimonials";
import { Newsletter } from "@/components/Newsletter";
import { FallingLeaves } from "@/components/FallingLeaves";

export default function Home() {
  return (
    <>
      <FallingLeaves />
      <Hero />
      <Features />
      <About />
      <Gallery />
      <Stats />
      <Testimonials />
      <Newsletter />
    </>
  );
}

