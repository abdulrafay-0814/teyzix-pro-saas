import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import ProductShowcase from '../components/ProductShowcase';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ThemeCustomizer from '../components/ThemeCustomizer';

const LandingPage: React.FC = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <ProductShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
      <ThemeCustomizer />
    </div>
  );
};

export default LandingPage;