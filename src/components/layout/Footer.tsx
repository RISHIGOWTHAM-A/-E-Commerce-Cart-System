import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 lg:py-16 px-4 lg:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4 lg:mb-6">
              <div className="bg-gradient-to-r from-blue-500 to-green-400 rounded-xl w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center">
                <span className="text-white font-bold text-lg lg:text-xl">α</span>
              </div>
              <span className="font-bold text-xl lg:text-2xl">AURAMAX</span>
            </div>
            <p className="text-gray-400 text-sm lg:text-base">
              Revolutionizing audio experience with cutting-edge technology and premium design.
            </p>
          </div>
          
          {[
            {
              title: 'Product',
              links: ['Products', 'Features', 'Colors', 'Pricing', 'Reviews']
            },
            {
              title: 'Company',
              links: ['About Us', 'Careers', 'Press', 'Blog']
            },
            {
              title: 'Support',
              links: ['Help Center', 'Contact', 'Shipping', 'Returns']
            }
          ].map((category, index) => (
            <div key={index}>
              <h4 className="font-bold text-lg mb-3 lg:mb-4">{category.title}</h4>
              <ul className="space-y-2 text-gray-400">
                {category.links.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="hover:text-white transition-colors text-sm lg:text-base">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-gray-800 mt-8 lg:mt-12 pt-6 lg:pt-8 text-center text-gray-400 text-sm lg:text-base">
          <p>&copy; 2024 AuraMax. All rights reserved. Crafted with ❤️ for audio lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;