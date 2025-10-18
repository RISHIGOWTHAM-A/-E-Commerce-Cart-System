import React, { useEffect, useState } from "react";
import type { Section } from "../../types";
import { motion, AnimatePresence } from "framer-motion";


interface MobileMenuProps {
  isOpen: boolean;
  activeSection: Section;
  onSectionClick: (section: Section) => void;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  activeSection,
  onSectionClick,
  onClose,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  // Detect screen width
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navbarItems: { id: Section; label: string }[] = [
    {id:"home",label:"Home"},
    { id: "products", label: "Products" },
    { id: "features", label: "Features" },
    { id: "colors", label: "Colors" },
    { id: "reviews", label: "Reviews" },
  
  ];

  // Render only if mobile
  if (!isMobile) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Fullscreen dimmed backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Centered Floating Menu */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 flex items-center justify-center z-50 px-6"
          >
            <div className="w-full max-w-sm bg-white/10 backdrop-blur-3xl rounded-3xl p-8 relative border border-white/30 shadow-2xl shadow-green-300/10">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white hover:text-lime-400 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Menu Items */}
              <div className="flex flex-col space-y-4">
                {navbarItems.map((item) => (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 12px rgba(164, 243, 248, 0.5)" }}
                    onClick={() => {
                      onSectionClick(item.id);
                      onClose();
                    }}
                    className={`w-full py-3 rounded-2xl font-semibold text-center transition-all
                      ${
                        activeSection === item.id
                          ? "bg-gradient-to-r from-lime-400 via-green-400 to-blue-500 text-white shadow-lg"
                          : "text-white hover:bg-white/20 hover:text-lime-400"
                      }`}
                  >
                    {item.label}
                  </motion.button>
                ))}

                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(164, 243, 248, 0.6)" }}
                  onClick={() => {
                    onSectionClick("products");
                    onClose();
                  }}
                  className="mt-4 w-full bg-gradient-to-r from-lime-500 via-green-400 to-blue-500 text-white py-3 rounded-2xl font-bold shadow-lg hover:shadow-lime-400/50 transition-all"
                >
                  Shop Collection 🚀
                </motion.button>
              </div>

              {/* Neon Glow Behind */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-lime-400 via-green-400 to-blue-500 opacity-20 blur-xl -z-10"></div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
