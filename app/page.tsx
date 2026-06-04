import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import Problems from "@/components/home/Problems";
import Solutions from "@/components/home/Solutions";
import Industries from "@/components/home/Industries";
import Projects from "@/components/home/Projects";
import Process from "@/components/home/Process";
import Pricing from "@/components/home/Pricing";
import Commitments from "@/components/home/Commitments";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/home/Footer";
import FloatingContact from "@/components/home/FloatingContact";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Solutions />
        <Industries />
        <Projects />
        <Process />
        <Pricing />
        <Commitments />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}