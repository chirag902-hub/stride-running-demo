import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedCollection from "@/components/FeaturedCollection";
import Manifesto from "@/components/Manifesto";
import Editorial from "@/components/Editorial";
import Showcase from "@/components/Showcase";
import Stats from "@/components/Stats";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Marquee />
        <FeaturedCollection />
        <Manifesto />
        <Editorial />
        <Showcase />
        <Stats />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
