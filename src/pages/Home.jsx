// src/pages/Home.jsx 
import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection/FeaturesSection';
import AboutSection from '../components/AboutSection';
import PricingSection from '../components/Pricing/PricingSection';
import FAQSection from '../components/FAQ/FAQSection';
import ContactUs from '../components/ContactUs';
import FooterSection from '../components/Footer/FooterSection';
const Home = () => {
  return (
    <div>
      <Navbar />

      <section id="hero">
        <HeroSection />
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section id="features">
        <FeaturesSection />
      </section>

      <section id="pricing">
        <PricingSection />
      </section>

      <section id="faq">
        <FAQSection />
      </section>

      <section id="contact">
        <ContactUs />
      </section>
      <FooterSection />
    </div>
  );
};

export default Home;
