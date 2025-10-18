// import React from 'react';

// const Reviews: React.FC = () => {
//   return (
//     <section id="reviews" className="py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-b from-white to-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12 lg:mb-20">
//           <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-medium text-sm mb-4">
//             ⭐ Customer Love
//           </div>
//           <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
//             What Our
//             <span className="block bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
//               Customers Say
//             </span>
//           </h2>
//           <p className="text-base lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
//             Join thousands of satisfied customers who have transformed their audio experience
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
//           {[
//             {
//               name: "Sarah Chen",
//               role: "Professional Musician",
//               rating: 5,
//               review: "The sound quality is absolutely phenomenal. As a musician, I'm blown away by the clarity and depth.",
//               image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
//             },
//             {
//               name: "Marcus Johnson",
//               role: "Tech Reviewer",
//               rating: 5,
//               review: "Best ANC I've ever experienced. The battery life actually exceeds the advertised 40 hours.",
//               image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
//             },
//             {
//               name: "Emily Rodriguez",
//               role: "Frequent Traveler",
//               rating: 5,
//               review: "These headphones have changed how I experience travel. The comfort during long flights is incredible.",
//               image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
//             }
//           ].map((review, index) => (
//             <div key={index} className="bg-white rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300">
//               <div className="flex items-center mb-4 lg:mb-6">
//                 <img 
//                   src={review.image} 
//                   alt={review.name}
//                   className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4"
//                 />
//                 <div>
//                   <div className="font-bold text-sm lg:text-base">{review.name}</div>
//                   <div className="text-gray-500 text-xs lg:text-sm">{review.role}</div>
//                 </div>
//               </div>
              
//               <div className="flex mb-3 lg:mb-4">
//                 {Array.from({ length: review.rating }).map((_, i) => (
//                   <span key={i} className="text-yellow-400 text-sm lg:text-base">⭐</span>
//                 ))}
//               </div>
              
//               <p className="text-gray-600 italic text-sm lg:text-base">"{review.review}"</p>
              
//               <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t border-gray-100 text-xs lg:text-sm text-gray-500">
//                 Verified Purchase • 2 days ago
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Stats */}
//         <div className="mt-12 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-center">
//           {[
//             { number: '10K+', label: 'Happy Customers' },
//             { number: '4.9/5', label: 'Average Rating' },
//             { number: '98%', label: 'Recommend Us' },
//             { number: '24/7', label: 'Support' }
//           ].map((stat, index) => (
//             <div key={index} className="p-4 lg:p-6">
//               <div className="text-2xl lg:text-3xl font-black text-gray-900 mb-2">{stat.number}</div>
//               <div className="text-gray-600 text-sm lg:text-base">{stat.label}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Reviews;


import React from 'react';

const Reviews: React.FC = () => {
  return (
    <section 
      id="reviews" 
      className="py-16 lg:py-24 px-4 lg:px-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-800/30 text-orange-300 font-medium text-sm mb-4">
            ⭐ Customer Love
          </div>
          <h2 className="text-3xl lg:text-6xl font-black mb-4 lg:mb-6">
            What Our
            <span className="block bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Customers Say
            </span>
          </h2>
          <p className="text-base lg:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Join thousands of satisfied customers who have transformed their audio experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              name: "Sarah Chen",
              role: "Professional Musician",
              rating: 5,
              review: "The sound quality is absolutely phenomenal. As a musician, I'm blown away by the clarity and depth.",
              image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
            },
            {
              name: "Marcus Johnson",
              role: "Tech Reviewer",
              rating: 5,
              review: "Best ANC I've ever experienced. The battery life actually exceeds the advertised 40 hours.",
              image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
            },
            {
              name: "Emily Rodriguez",
              role: "Frequent Traveler",
              rating: 5,
              review: "These headphones have changed how I experience travel. The comfort during long flights is incredible.",
              image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
            }
          ].map((review, index) => (
            <div key={index} className="bg-gray-800 rounded-3xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-4 lg:mb-6">
                <img 
                  src={review.image} 
                  alt={review.name}
                  className="w-10 h-10 lg:w-12 lg:h-12 rounded-full object-cover mr-3 lg:mr-4"
                />
                <div>
                  <div className="font-bold text-sm lg:text-base">{review.name}</div>
                  <div className="text-gray-400 text-xs lg:text-sm">{review.role}</div>
                </div>
              </div>
              
              <div className="flex mb-3 lg:mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm lg:text-base">⭐</span>
                ))}
              </div>
              
              <p className="text-gray-300 italic text-sm lg:text-base">"{review.review}"</p>
              
              <div className="mt-4 lg:mt-6 pt-4 lg:pt-6 border-t border-gray-700 text-xs lg:text-sm text-gray-400">
                Verified Purchase • 2 days ago
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 text-center">
          {[
            { number: '10K+', label: 'Happy Customers' },
            { number: '4.9/5', label: 'Average Rating' },
            { number: '98%', label: 'Recommend Us' },
            { number: '24/7', label: 'Support' }
          ].map((stat, index) => (
            <div key={index} className="p-4 lg:p-6">
              <div className="text-2xl lg:text-3xl font-black text-white mb-2">{stat.number}</div>
              <div className="text-gray-300 text-sm lg:text-base">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
