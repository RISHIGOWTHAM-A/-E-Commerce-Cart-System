// import React, { useState, useEffect } from 'react';
// import { useCartStore } from '../stores/cartStores';

// interface ColorsProps {
//   onCartOpen: () => void;
// }

// const Colors: React.FC<ColorsProps> = ({ onCartOpen }) => {
//   const [headphoneImages, setHeadphoneImages] = useState<string[]>([]);
//   const { addItem } = useCartStore();

//   useEffect(() => {
//     setHeadphoneImages([
//       "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
//       "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
//       "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
//       "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg"
//     ]);
//   }, []);

//   return (
//     <section id="colors" className="py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-b from-white to-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12 lg:mb-20">
//           <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-700 font-medium text-sm mb-4">
//             🎨 Choose Your Style
//           </div>
//           <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
//             Available in
//             <span className="block bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
//               Premium Finishes
//             </span>
//           </h2>
//           <p className="text-base lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
//             Four exquisite colors crafted from premium materials that feel as good as they look
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
//           {headphoneImages.slice(0, 4).map((image, index) => (
//             <div 
//               key={index} 
//               className="group relative bg-white rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 lg:hover:-translate-y-4"
//             >
//               <div className="aspect-square mb-4 lg:mb-6 overflow-hidden rounded-2xl">
//                 <img
//                   src={image}
//                   alt={`AuraMax ${['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index]}`}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                 />
//               </div>
//               <h3 className="text-xl lg:text-2xl font-black text-center mb-2">
//                 {['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index]}
//               </h3>
//               <p className="text-gray-500 text-center text-sm mb-4">
//                 Premium {['Matte', 'Gloss', 'Brushed', 'Metallic'][index]} Finish
//               </p>
//               <div className="flex justify-center space-x-2 mb-4">
//                 {['Current', 'Wait Time'].map((_status, idx) => (
//                   <span key={idx} className={`text-xs px-2 py-1 rounded-full ${
//                     idx === 0 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
//                   }`}>
//                     {idx === 0 ? 'In Stock' : '2-3 Days'}
//                   </span>
//                 ))}
//               </div>
//               <button 
//                 onClick={() => {
//                   addItem({
//                     id: `color-${index}`,
//                     name: `AuraMax ${['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index]}`,
//                     price: 299,
//                     originalPrice: 399,
//                     image: image,
//                     color: ['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index],
//                     description: 'Premium wireless headphones',
//                     features: ['AuraMax Headphones', 'Carrying Case', '1 Year Warranty'],
//                     category: 'flagship',
//                     rating: 4.5,
//                     inStock: true,
//                     specs: {
//                       battery: '40h',
//                       connectivity: 'Bluetooth 5.3',
//                       weight: '245g',
//                       drivers: '40mm Titanium'
//                     }
//                   });
//                   onCartOpen();
//                 }}
//                 className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 text-sm lg:text-base"
//               >
//                 Add to Cart
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Colors;



import React, { useState, useEffect } from 'react';
import { useCartStore } from '../stores/cartStores';

interface ColorsProps {
  onCartOpen: () => void;
}

const Colors: React.FC<ColorsProps> = ({ onCartOpen }) => {
  const [headphoneImages, setHeadphoneImages] = useState<string[]>([]);
  const { addItem } = useCartStore();

  useEffect(() => {
    setHeadphoneImages([
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
      "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg"
    ]);
  }, []);

  return (
    <section 
      id="colors" 
      className="py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-800/30 text-purple-300 font-medium text-sm mb-4">
            🎨 Choose Your Style
          </div>
          <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
            Available in
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Premium Finishes
            </span>
          </h2>
          <p className="text-base lg:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Four exquisite colors crafted from premium materials that feel as good as they look
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {headphoneImages.slice(0, 4).map((image, index) => (
            <div 
              key={index} 
              className="group relative bg-gray-800 rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 lg:hover:-translate-y-4"
            >
              <div className="aspect-square mb-4 lg:mb-6 overflow-hidden rounded-2xl">
                <img
                  src={image}
                  alt={`AuraMax ${['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index]}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl lg:text-2xl font-black text-center mb-2">
                {['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index]}
              </h3>
              <p className="text-gray-300 text-center text-sm mb-4">
                Premium {['Matte', 'Gloss', 'Brushed', 'Metallic'][index]} Finish
              </p>
              <div className="flex justify-center space-x-2 mb-4">
                {['Current', 'Wait Time'].map((_status, idx) => (
                  <span key={idx} className={`text-xs px-2 py-1 rounded-full ${
                    idx === 0 ? 'bg-green-700 text-green-100' : 'bg-blue-700 text-blue-100'
                  }`}>
                    {idx === 0 ? 'In Stock' : '2-3 Days'}
                  </span>
                ))}
              </div>
              <button 
                onClick={() => {
                  addItem({
                    id: `color-${index}`,
                    name: `AuraMax ${['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index]}`,
                    price: 299,
                    originalPrice: 399,
                    image: image,
                    color: ['Midnight Black', 'Arctic White', 'Space Gray', 'Ocean Blue'][index],
                    description: 'Premium wireless headphones',
                    features: ['AuraMax Headphones', 'Carrying Case', '1 Year Warranty'],
                    category: 'flagship',
                    rating: 4.5,
                    inStock: true,
                    specs: {
                      battery: '40h',
                      connectivity: 'Bluetooth 5.3',
                      weight: '245g',
                      drivers: '40mm Titanium'
                    }
                  });
                  onCartOpen();
                }}
                className="w-full bg-white text-gray-900 py-3 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 text-sm lg:text-base"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Colors;
