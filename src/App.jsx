import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import PaymentsSection from "./components/PaymentsSection";
import CTASection from "./components/CTASection";
import PartnersSection from "./components/PartnersSection";
import AppCTASection from "./components/AppCTASection";
import Footer from "./components/Footer";

import LoginModal from "./components/LoginModel";
import SignupModal from "./components/SignupModel";

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="bg-[#f8f9fb] min-h-screen">

      <Header
        openSignup={() => setShowSignup(true)}
        openLogin={() => setShowLogin(true)}
      />

      <div className="max-w-[1600px] mx-auto relative">
        <Hero />
      </div>

      <Features />
      <PaymentsSection />
      <CTASection />
      <PartnersSection />
      <AppCTASection />
      <Footer />

      {/* LOGIN MODAL */}
      {showLogin && (
        <LoginModal
          close={() => setShowLogin(false)}
          openSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }}
        />
      )}

      {/* SIGNUP MODAL */}
      {showSignup && (
        <SignupModal
          close={() => setShowSignup(false)}
          openLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}
    </div>
  );
}