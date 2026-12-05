import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSolution from "./components/ProblemSolution";
import ModularHardware from "./components/ModularHardware";
import AppShowcase from "./components/AppShowcase";
import HowItWorks from "./components/HowItWorks";
import PricingSection from "./components/PricingSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import WhatsAppWidget from "./components/WhatsAppWidget";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <ModularHardware />
        <AppShowcase />
        <HowItWorks />
        <PricingSection />
        <FaqSection />
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}
