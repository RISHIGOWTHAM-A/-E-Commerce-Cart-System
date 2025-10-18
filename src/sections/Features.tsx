// import React, { useState, useEffect } from 'react';

// const Features: React.FC = () => {
//   const [headphoneImages, setHeadphoneImages] = useState<string[]>([]);

//   useEffect(() => {
//     // Use default images or fetch if needed
//     setHeadphoneImages([
//       "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
//       "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
//       "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
//       "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg"
//     ]);
//   }, []);

//   return (
//     <section id="features" className="py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-b from-gray-50 to-white">
//       <div className="max-w-7xl mx-auto">
//         {/* Section Header */}
//         <div className="text-center mb-12 lg:mb-20">
//           <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium text-sm mb-4">
//             ✨ Premium Features
//           </div>
//           <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
//             Engineered for
//             <span className="block bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
//               Perfection
//             </span>
//           </h2>
//           <p className="text-base lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
//             Every detail meticulously crafted to deliver an unparalleled audio experience
//           </p>
//         </div>

//         {/* Feature Grid */}
//         <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
//           {[
//             {
//               icon: '🔇',
//               title: 'Active Noise Cancellation',
//               description: 'Block out the world with our advanced ANC technology that adapts to your environment in real-time',
//               image: headphoneImages[1],
//               gradient: 'from-blue-50 to-white',
//               features: ['Adaptive ANC', 'Transparency Mode', 'Environmental Noise Reduction']
//             },
//             {
//               icon: '⚡',
//               title: '40-Hour Battery',
//               description: 'All-day power for uninterrupted listening with quick charge capabilities',
//               image: headphoneImages[2],
//               gradient: 'from-green-50 to-white',
//               features: ['40h Playback', '15-min Quick Charge', 'Wireless Charging']
//             },
//             {
//               icon: '🎵',
//               title: 'Hi-Res Audio',
//               description: 'Studio-quality sound with every note, certified for high-resolution audio',
//               image: headphoneImages[3],
//               gradient: 'from-purple-50 to-white',
//               features: ['40mm Drivers', 'LDAC Support', '24-bit/96kHz']
//             }
//           ].map((feature, index) => (
//             <div 
//               key={index}
//               className={`bg-gradient-to-b ${feature.gradient} rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2`}
//             >
//               <div className="text-4xl mb-4">{feature.icon}</div>
//               <h3 className="text-xl lg:text-2xl font-black mb-3">{feature.title}</h3>
//               <p className="text-gray-600 mb-6 text-sm lg:text-base">{feature.description}</p>
//               <ul className="space-y-2 mb-6">
//                 {feature.features.map((feat, idx) => (
//                   <li key={idx} className="flex items-center text-sm text-gray-600">
//                     <span className="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
//                     {feat}
//                   </li>
//                 ))}
//               </ul>
//               <div className="aspect-square rounded-2xl overflow-hidden">
//                 <img
//                   src={feature.image}
//                   alt={feature.title}
//                   className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
//                 />
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Additional Features */}
//         <div className="mt-12 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-center">
//           {[
//             { icon: '🎤', title: '8 Mics', description: 'Crystal Clear Calls' },
//             { icon: '🔄', title: 'Multi-Point', description: 'Connect Two Devices' },
//             { icon: '👂', title: 'Comfort', description: 'All-Day Wear' },
//             { icon: '🌐', title: 'Global', description: '5.3 Bluetooth' }
//           ].map((item, index) => (
//             <div key={index} className="p-4 lg:p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow">
//               <div className="text-2xl lg:text-3xl mb-2 lg:mb-3">{item.icon}</div>
//               <div className="font-bold text-sm lg:text-lg">{item.title}</div>
//               <div className="text-gray-600 text-xs lg:text-sm">{item.description}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Features;



import React, { useState, useEffect } from 'react';

const Features: React.FC = () => {
  const [headphoneImages, setHeadphoneImages] = useState<string[]>([]);

  useEffect(() => {
    // Use default images or fetch if needed
    setHeadphoneImages([
      "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
      "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
      "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg"
    ]);
  }, []);

  return (
    <section 
      id="features" 
      className="py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-800/30 text-blue-300 font-medium text-sm mb-4">
            ✨ Premium Features
          </div>
          <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
            Engineered for
            <span className="block bg-gradient-to-r from-white/90 to-gray-400 bg-clip-text text-transparent">
              Perfection
            </span>
          </h2>
          <p className="text-base lg:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Every detail meticulously crafted to deliver an unparalleled audio experience
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: '🔇',
              title: 'Active Noise Cancellation',
              description: 'Block out the world with our advanced ANC technology that adapts to your environment in real-time',
              image: headphoneImages[1],
              gradient: 'from-gray-800 to-gray-700',
              features: ['Adaptive ANC', 'Transparency Mode', 'Environmental Noise Reduction']
            },
            {
              icon: '⚡',
              title: '40-Hour Battery',
              description: 'All-day power for uninterrupted listening with quick charge capabilities',
              image: headphoneImages[2],
              gradient: 'from-gray-800 to-gray-700',
              features: ['40h Playback', '15-min Quick Charge', 'Wireless Charging']
            },
            {
              icon: '🎵',
              title: 'Hi-Res Audio',
              description: 'Studio-quality sound with every note, certified for high-resolution audio',
              image: headphoneImages[3],
              gradient: 'from-gray-800 to-gray-700',
              features: ['40mm Drivers', 'LDAC Support', '24-bit/96kHz']
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className={`bg-gradient-to-b ${feature.gradient} rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl lg:text-2xl font-black mb-3">{feature.title}</h3>
              <p className="text-gray-300 mb-6 text-sm lg:text-base">{feature.description}</p>
              <ul className="space-y-2 mb-6">
                {feature.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-300">
                    <span className="w-2 h-2 bg-lime-500 rounded-full mr-3"></span>
                    {feat}
                  </li>
                ))}
              </ul>
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features */}
        <div className="mt-12 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-center">
          {[
            { icon: '🎤', title: '8 Mics', description: 'Crystal Clear Calls' },
            { icon: '🔄', title: 'Multi-Point', description: 'Connect Two Devices' },
            { icon: '👂', title: 'Comfort', description: 'All-Day Wear' },
            { icon: '🌐', title: 'Global', description: '5.3 Bluetooth' }
          ].map((item, index) => (
            <div key={index} className="p-4 lg:p-6 rounded-2xl bg-gray-800 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-2xl lg:text-3xl mb-2 lg:mb-3">{item.icon}</div>
              <div className="font-bold text-sm lg:text-lg">{item.title}</div>
              <div className="text-gray-300 text-xs lg:text-sm">{item.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
