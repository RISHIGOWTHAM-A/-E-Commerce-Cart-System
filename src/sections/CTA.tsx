// import React from 'react';
// import type { Section } from '../types';

// interface CTAProps {
//   onSectionClick: (section: Section) => void;
// }

// const CTA: React.FC<CTAProps> = ({ onSectionClick }) => {
//   return (
//     <section className="py-12 lg:py-20 px-4 lg:px-6 bg-gradient-to-r from-blue-600 to-green-500 text-white">
//       <div className="max-w-4xl mx-auto text-center">
//         <h2 className="text-3xl lg:text-5xl font-black mb-4 lg:mb-6">
//           Ready to Experience
//           <span className="block">Perfect Sound?</span>
//         </h2>
//         <p className="text-lg lg:text-xl mb-6 lg:mb-8 opacity-90">
//           Join thousands of audio enthusiasts who have already discovered AuraMax
//         </p>
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <button 
//             onClick={() => onSectionClick('products')}
//             className="bg-white text-black px-8 lg:px-12 py-3 lg:py-4 rounded-2xl font-black hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl text-sm lg:text-base"
//           >
//             Shop Collection
//           </button>
//           <button 
//             onClick={() => onSectionClick('features')}
//             className="border-2 border-white text-white px-8 lg:px-12 py-3 lg:py-4 rounded-2xl font-black hover:bg-white hover:text-black transition-all duration-300 text-sm lg:text-base"
//           >
//             Learn More
//           </button>
//         </div>
//         <p className="mt-4 lg:mt-6 text-xs lg:text-sm opacity-75">
//           🔥 Limited Time Offer: Free shipping + 1-year warranty included
//         </p>
//       </div>
//     </section>
//   );
// };

// export default CTA;


import React from 'react';
import type { Section } from '../types';

interface CTAProps {
  onSectionClick: (section: Section) => void;
}

const CTA: React.FC<CTAProps> = ({ onSectionClick }) => {
  return (
    <section className="py-12 lg:py-20 px-4 lg:px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl lg:text-5xl font-black mb-4 lg:mb-6">
          Ready to Experience
          <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Perfect Sound?
          </span>
        </h2>
        <p className="text-lg lg:text-xl mb-6 lg:mb-8 text-gray-300">
          Join thousands of audio enthusiasts who have already discovered AuraMax
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => onSectionClick('products')}
            className="bg-white text-gray-900 px-8 lg:px-12 py-3 lg:py-4 rounded-2xl font-black hover:bg-gray-300 transition-all duration-300 transform hover:scale-105 shadow-2xl text-sm lg:text-base"
          >
            Shop Collection
          </button>
          <button 
            onClick={() => onSectionClick('features')}
            className="border-2 border-white text-white px-8 lg:px-12 py-3 lg:py-4 rounded-2xl font-black hover:bg-white hover:text-gray-900 transition-all duration-300 text-sm lg:text-base"
          >
            Learn More
          </button>
        </div>
        <p className="mt-4 lg:mt-6 text-xs lg:text-sm text-gray-400">
          🔥 Limited Time Offer: Free shipping + 1-year warranty included
        </p>
      </div>
    </section>
  );
};

export default CTA;
