import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Industries from "@/components/site/Industries";
import Services from "@/components/site/Services";
import RealProjectShowcase from "@/components/site/RealProjectShowcase";
import SolutionFinderPreview from "@/components/site/SolutionFinderPreview";
import Process from "@/components/site/Process";
import Pricing from "@/components/site/Pricing";
import ContactCTA from "@/components/site/ContactCTA";
import Footer from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Industries />
        <Services />
        <RealProjectShowcase />
        <SolutionFinderPreview />
        <Process />
        <Pricing />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}