import React, { useState } from "react";
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileMenu from './components/layout/Mobilemenu';
import CartSidebar from './components/common/CartSidebar';
import Pricing from './components/common/pricing'; 
import Hero from './sections/Hero';
import Products from './sections/Products';
import Features from './sections/Features';
import Colors from './sections/Colors';
import Reviews from './sections/Reviews';
import CTA from './sections/CTA';
import CheckoutForm from './components/checkout/CheckoutForm';
import type { Section } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('products');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (section: Section) => {
    setActiveSection(section);
    setIsMobileMenuOpen(false);
    const element = document.getElementById(section);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans overflow-x-hidden">
      {/* Header & Navigation */}
      <Header
        activeSection={activeSection}
        onSectionClick={scrollToSection}
        onCartOpen={() => setIsCartOpen(true)}
        onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        activeSection={activeSection}
        onSectionClick={scrollToSection}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Main Sections */}
      <Hero onSectionClick={scrollToSection} />
      <Products />
      <Features />
      
      {/* Pricing Section */}
     <Pricing />

      <Colors onCartOpen={() => setIsCartOpen(true)} />
      <Reviews />
      <CTA onSectionClick={scrollToSection} />

      {/* Shopping Cart & Checkout Section */}
      <section id="cart" className="py-16 lg:py-24 px-4 lg:px-6 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-20">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-700 text-white font-medium text-sm mb-4">
              🛒 Your Shopping Cart
            </div>
            <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
              Complete Your
              <span className="block bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                Purchase
              </span>
            </h2>
            <p className="text-gray-300 text-base lg:text-xl max-w-2xl mx-auto px-4">
              Review your items and proceed to secure checkout
            </p>
          </div>

          <div id="cart-checkout">
            <CheckoutForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default App;
