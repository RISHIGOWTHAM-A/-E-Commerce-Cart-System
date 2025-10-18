import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { Section } from "../types";

interface HeroProps {
  onSectionClick: (section: Section) => void;
}

const Hero: React.FC<HeroProps> = ({ onSectionClick }) => {
  const [headphoneImages, setHeadphoneImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const apiKey = "CdMwrjxDoAX5YaimGXGTJhy9JhDQ7iResJ0Su779vtY9KAlFm6DefXXI";
        const res = await fetch(
          `https://api.pexels.com/v1/search?query=premium+wireless+headphones&per_page=6&orientation=landscape`,
          { headers: { Authorization: apiKey } }
        );
        const data = await res.json();
        if (data.photos?.length) {
          setHeadphoneImages(data.photos.map((p: any) => p.src.landscape));
        } else throw new Error("No images found");
      } catch {
        setHeadphoneImages([
          "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
          "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg",
          "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchImages();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-lime-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full mb-4"
        />
        <p className="text-gray-500 font-medium tracking-wide">Preparing your experience...</p>
      </div>
    );
  }

  return (
    <section className="relative min-h-screen mt-20  flex items-center justify-center px-6 lg:px-12 overflow-hidden  bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white">
      {/* Subtle gradient light effect */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: [
            "radial-gradient(circle at 30% 40%, rgba(99,102,241,0.25), transparent 70%)",
            "radial-gradient(circle at 70% 70%, rgba(132,204,22,0.25), transparent 70%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
      />

      <div className="relative z-10 max-w-7xl mt-20 mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* Text Section */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block bg-white/10 text-lime-400 px-5 py-2 rounded-full font-medium text-sm backdrop-blur-sm border border-white/20">
            🎧 Next-Gen Sound
          </div>

          <motion.h1
            className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Experience
            <span className="block bg-gradient-to-r from-lime-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              True Wireless Audio
            </span>
          </motion.h1>

          <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-md">
            Redefining sound precision with immersive bass and elegant craftsmanship. Designed to deliver studio-grade clarity — wherever you are.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSectionClick("products")}
              className="bg-gradient-to-r from-lime-400 to-lime-500 text-gray-900 px-10 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-lime-500/30 transition-all"
            >
              Shop Now 🚀
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onSectionClick("features")}
              className="border border-gray-500 text-gray-100 px-10 py-4 rounded-2xl font-semibold hover:border-lime-400 hover:text-lime-400 transition-all"
            >
              Discover Features ▶️
            </motion.button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-10">
            {[
              { number: "40mm", label: "Drivers" },
              { number: "42h", label: "Battery" },
              { number: "5.3", label: "Bluetooth" },
            ].map((spec, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.2 }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-lime-400">{spec.number}</div>
                <div className="text-sm text-gray-400 mt-1">{spec.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Rectangular Hero Image */}
        <motion.div
          className="relative rounded-3xl overflow-hidden shadow-[0_0_60px_-15px_rgba(132,204,22,0.3)] border border-white/10"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src={headphoneImages[0]}
            alt="Wireless Headphones"
            className="w-full h-[460px] object-cover rounded-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6">
            <h3 className="text-lg font-semibold text-lime-400">Wireless Pro X</h3>
            <p className="text-sm text-gray-300">Noise Cancelling • 42hr Battery • Hi-Fi Audio</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

