import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import PaymentsSection from "./components/PaymentsSection";
import CTASection from "./components/CTASection";
import PartnersSection from "./components/PartnersSection";
import AppCTASection from "./components/AppCTASection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-[#f8f9fb] min-h-screen">

      {/* MAIN CONTAINER */}
      <div className="max-w-[1600px] mx-auto relative">

        <Header />
        <Hero />

      </div>
      <Features />
      <PaymentsSection />
      <CTASection />
      <PartnersSection />
      <AppCTASection />
      <Footer />

    </div>
  );
}