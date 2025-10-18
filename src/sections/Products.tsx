import React from "react";
import ProductsGrid from "../components/products/ProductsGrid";

const Products: React.FC = () => {
  return (
    <section
      id="products"
      className="relative py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white overflow-hidden"
    >
      {/* Subtle dark glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-gray-700/10 to-black/10 blur-3xl -z-10"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md text-white font-semibold text-sm mb-4 lg:mb-6 shadow-inner border border-white/20">
            🎵 COMPLETE AUDIO COLLECTION
          </div>

          <h2 className="text-3xl lg:text-7xl font-black mb-4 lg:mb-6 leading-tight drop-shadow-lg">
            Find Your Perfect
            <span className="block bg-gradient-to-r from-gray-100 to-gray-300 bg-clip-text text-transparent">
              Audio Match
            </span>
          </h2>

          <p className="text-base lg:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed px-4">
            With over 20 meticulously engineered models, our AuraMax collection offers something for every listener.
            Whether you're a professional producer, fitness enthusiast, frequent traveler, or casual listener —
            discover headphones that match your lifestyle and elevate your audio experience.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12 lg:mb-16 px-4">
          {[
            {
              icon: "🏆",
              title: "Award-Winning Sound",
              description:
                "Consistently rated top in audio quality by industry experts",
            },
            {
              icon: "⚡",
              title: "Latest Technology",
              description:
                "Featuring Bluetooth 5.3, LDAC, and advanced noise cancellation",
            },
            {
              icon: "🌍",
              title: "Global Support",
              description:
                "2-year warranty with service centers in 50+ countries",
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 shadow-lg hover:shadow-gray-700/50 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-black text-white mb-2">{benefit.title}</h3>
              <p className="text-white/80 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Products Grid */}
        <ProductsGrid />

        {/* Technology Showcase */}
        <div className="mt-16 lg:mt-24 text-center px-4">
          <h3 className="text-2xl lg:text-3xl font-black mb-6 lg:mb-8 bg-gradient-to-r from-gray-100 via-gray-300 to-gray-200 bg-clip-text text-transparent drop-shadow-md">
            Powered by Cutting-Edge Technology
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 text-sm">
            {[
              { tech: "Bluetooth 5.3", desc: "Stable connection" },
              { tech: "LDAC Support", desc: "Hi-Res audio" },
              { tech: "Active Noise Cancellation", desc: "Immerse yourself" },
              { tech: "40mm Drivers", desc: "Rich sound" },
              { tech: "40H Battery", desc: "All-day power" },
              { tech: "Wireless Charging", desc: "Convenient power" },
              { tech: "Voice Assistant", desc: "Hands-free control" },
              { tech: "IPX5 Rating", desc: "Sweat resistant" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl shadow-md hover:shadow-gray-700/40 p-3 lg:p-4 transition-all"
              >
                <div className="font-semibold text-white text-sm lg:text-base">{item.tech}</div>
                <div className="text-white/70 text-xs lg:text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;

