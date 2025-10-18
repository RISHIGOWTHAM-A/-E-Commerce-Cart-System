import React from "react";
import type { Section } from "../../types";
import CartIcon from "../common/CartIcon";
import { motion } from "framer-motion";

interface HeaderProps {
  activeSection: Section;
  onSectionClick: (section: Section) => void;
  onCartOpen: () => void;
  onMobileMenuToggle: () => void;
  gradient?: string; // dynamic gradient
}

const Header: React.FC<HeaderProps> = ({
  activeSection,
  onSectionClick,
  onCartOpen,
  onMobileMenuToggle,
  gradient = "from-blue-500 via-green-400 to-lime-400",
}) => {
  const navbarItems: { id: Section; label: string }[] = [
    {id:"home",label:"Home"},
    { id: "products", label: "Products" },
    { id: "features", label: "Features" },
    { id: "colors", label: "Colors" },
    { id: "reviews", label: "Reviews" },
   
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-4 lg:px-16 py-4 lg:py-5 
                 backdrop-blur-2xl bg-white/70 border-b border-white/30 shadow-lg 
                 transition-all duration-500"
    >
      <div className="flex justify-between items-center">
        {/* --- Logo --- */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-3 cursor-pointer"
        >
          <div
            className={`bg-gradient-to-r ${gradient} rounded-2xl w-10 h-10 lg:w-12 lg:h-12 
                        flex items-center justify-center shadow-lg`}
          >
            <span className="text-white font-extrabold text-xl">α</span>
          </div>
          <h1
            className={`font-extrabold text-2xl lg:text-3xl 
                        bg-gradient-to-r ${gradient} bg-clip-text text-transparent 
                        tracking-wide`}
          >
            AURAMAX
          </h1>
        </motion.div>

        {/* --- Desktop Menu --- */}
        <div className="hidden lg:flex items-center space-x-10 font-semibold text-sm tracking-wide">
          {navbarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionClick(item.id)}
              className={`relative py-1 transition-all duration-300 uppercase
                          ${
                            activeSection === item.id
                              ? `text-gray-900 after:w-full after:bg-gradient-to-r ${gradient}`
                              : "text-gray-600 hover:text-gray-900 after:w-0 hover:after:w-full"
                          }
                          after:absolute after:bottom-0 after:left-0 after:h-[2px] 
                          after:transition-all after:duration-300`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* --- Desktop Right Side --- */}
        <div className="hidden lg:flex items-center space-x-5">
          <CartIcon 
            onClick={onCartOpen}
            className="p-3 text-gray-700 hover:text-black transition-colors"
          />

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSectionClick("products")}
            className={`bg-gradient-to-r ${gradient} text-white 
                        px-8 py-3 rounded-full font-semibold 
                        shadow-lg hover:shadow-green-400/40 
                        hover:scale-105 transition-all duration-300`}
          >
            Shop Now
          </motion.button>
        </div>

        {/* --- Mobile Menu --- */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={onCartOpen}
            className="p-2 text-gray-700 hover:text-black transition-all"
          >
            <CartIcon />
          </button>
          <button
            onClick={onMobileMenuToggle}
            className="p-2 text-gray-700 hover:text-black transition-all"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* --- Subtle Bottom Glow --- */}
      <motion.div
        className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r ${gradient} opacity-80 blur-sm`}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.nav>
  );
};

export default Header;

