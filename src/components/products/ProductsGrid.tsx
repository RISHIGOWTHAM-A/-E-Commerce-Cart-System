import React, { useState } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '../../types';

const ProductsGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');

  // Complete products data with 20+ products
  const allProducts: Product[] = [
    {
      id: 'auramax-solo',
      name: 'AuraMax Solo',
      price: 299,
      originalPrice: 399,
      image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
      color: 'Midnight Black',
      description: 'Premium wireless headphones with exceptional sound quality and comfort for daily use',
      features: ['Active Noise Cancellation', '40h Battery Life', 'Hi-Res Audio', 'Wireless Charging', 'Voice Assistant'],
      category: 'flagship',
      rating: 4.8,
      inStock: true,
      badge: 'bestseller' as const,
      specs: {
        battery: '40h',
        connectivity: 'Bluetooth 5.3',
        weight: '245g',
        drivers: '40mm Titanium'
      }
    },
    {
      id: 'auramax-pro',
      name: 'AuraMax Pro',
      price: 499,
      originalPrice: 699,
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      color: 'Arctic White',
      description: 'Professional-grade headphones for audiophiles and content creators with studio-quality sound',
      features: ['Advanced ANC', '60h Battery', 'Hi-Res Wireless', 'Multi-Device', 'Gold Plated', '3D Audio'],
      category: 'professional',
      rating: 4.9,
      inStock: true,
      badge: 'new' as const,
      specs: {
        battery: '60h',
        connectivity: 'Bluetooth 5.3 + LDAC',
        weight: '265g',
        drivers: '50mm Beryllium'
      }
    },
    {
      id: 'auramax-duo',
      name: 'AuraMax Duo',
      price: 549,
      originalPrice: 749,
      image: "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
      color: 'Space Gray',
      description: 'Perfect pair for couples with synchronized audio experience and shared controls',
      features: ['Dual Sync', 'Share Audio', '40h Battery', 'Case Charging', 'Family Mode'],
      category: 'bundle',
      rating: 4.7,
      inStock: true,
      specs: {
        battery: '40h each',
        connectivity: 'Bluetooth 5.3',
        weight: '245g each',
        drivers: '40mm Titanium'
      }
    },
    {
      id: 'auramax-lite',
      name: 'AuraMax Lite',
      price: 199,
      originalPrice: 299,
      image: "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg",
      color: 'Ocean Blue',
      description: 'Lightweight and affordable without compromising on quality and performance',
      features: ['Hybrid ANC', '30h Battery', 'Fast Charge', 'Comfort Fit', 'Foldable Design'],
      category: 'standard',
      rating: 4.5,
      inStock: true,
      badge: 'sale' as const,
      specs: {
        battery: '30h',
        connectivity: 'Bluetooth 5.2',
        weight: '225g',
        drivers: '40mm Dynamic'
      }
    },
    {
      id: 'auramax-gaming',
      name: 'AuraMax Gaming',
      price: 399,
      originalPrice: 549,
      image: "https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg",
      color: 'Gamer Red',
      description: 'Immersive gaming experience with low latency and RGB lighting for professional gamers',
      features: ['7.1 Surround', 'RGB Lighting', 'Game Mode', 'Detachable Mic', 'Low Latency'],
      category: 'gaming',
      rating: 4.6,
      inStock: false,
      specs: {
        battery: '25h',
        connectivity: '2.4GHz + Bluetooth',
        weight: '285g',
        drivers: '50mm Neodymium'
      }
    },
    {
      id: 'auramax-travel',
      name: 'AuraMax Travel',
      price: 349,
      originalPrice: 449,
      image: "https://images.pexels.com/photos/3560842/pexels-photo-3560842.jpeg",
      color: 'Jet Black',
      description: 'Compact and foldable design perfect for travelers with airline-approved case',
      features: ['Foldable', 'Travel Case', '35h Battery', 'Airplane Adapter', 'Quick Charge'],
      category: 'travel',
      rating: 4.4,
      inStock: true,
      specs: {
        battery: '35h',
        connectivity: 'Bluetooth 5.3',
        weight: '195g',
        drivers: '30mm Titanium'
      }
    },
    {
      id: 'auramax-sport',
      name: 'AuraMax Sport',
      price: 279,
      originalPrice: 379,
      image: "https://images.pexels.com/photos/7005495/pexels-photo-7005495.jpeg",
      color: 'Sport Green',
      description: 'Sweat-resistant and secure fit for active lifestyles with enhanced bass',
      features: ['IPX5 Waterproof', 'Secure Fit', '25h Battery', 'Voice Assistant', 'EQ Modes'],
      category: 'sports',
      rating: 4.3,
      inStock: true,
      specs: {
        battery: '25h',
        connectivity: 'Bluetooth 5.2',
        weight: '185g',
        drivers: '30mm Dynamic'
      }
    },
    {
      id: 'auramax-anc',
      name: 'AuraMax ANC',
      price: 379,
      originalPrice: 499,
      image: "https://images.pexels.com/photos/3560842/pexels-photo-3560842.jpeg",
      color: 'Silver',
      description: 'Industry-leading active noise cancellation technology for complete immersion',
      features: ['Ultra ANC', 'Transparency Mode', '45h Battery', 'Smart Pause', 'Ambient Sound'],
      category: 'flagship',
      rating: 4.7,
      inStock: true,
      badge: 'new' as const,
      specs: {
        battery: '45h',
        connectivity: 'Bluetooth 5.3',
        weight: '255g',
        drivers: '40mm Composite'
      }
    },
    {
      id: 'auramax-studio',
      name: 'AuraMax Studio',
      price: 599,
      originalPrice: 799,
      image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
      color: 'Matte Black',
      description: 'Professional studio monitors with flat frequency response for accurate mixing',
      features: ['Studio Quality', 'Flat Response', '50h Battery', 'Wired/Wireless', 'Monitor Mode'],
      category: 'professional',
      rating: 4.9,
      inStock: true,
      badge: 'limited' as const,
      specs: {
        battery: '50h',
        connectivity: 'Bluetooth 5.3 + 3.5mm',
        weight: '275g',
        drivers: '45mm Studio'
      }
    },
    {
      id: 'auramax-bass',
      name: 'AuraMax Bass',
      price: 329,
      originalPrice: 429,
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      color: 'Deep Blue',
      description: 'Enhanced bass response for electronic music lovers and bass enthusiasts',
      features: ['Bass Boost', '40h Battery', 'Wireless Charging', 'EQ Presets', 'Deep Bass'],
      category: 'music',
      rating: 4.6,
      inStock: true,
      specs: {
        battery: '40h',
        connectivity: 'Bluetooth 5.3',
        weight: '250g',
        drivers: '40mm Bass'
      }
    },
    {
      id: 'auramax-kids',
      name: 'AuraMax Kids',
      price: 149,
      originalPrice: 199,
      image: "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
      color: 'Rainbow',
      description: 'Safe and durable headphones for children with volume limiting protection',
      features: ['Volume Limit', '20h Battery', 'Colorful Design', 'Comfort Fit', 'Parental Controls'],
      category: 'kids',
      rating: 4.5,
      inStock: true,
      badge: 'new' as const,
      specs: {
        battery: '20h',
        connectivity: 'Bluetooth 5.2',
        weight: '165g',
        drivers: '30mm Safe'
      }
    },
    {
      id: 'auramax-work',
      name: 'AuraMax Work',
      price: 319,
      originalPrice: 419,
      image: "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg",
      color: 'Business Gray',
      description: 'Optimized for conference calls and remote work with crystal clear microphones',
      features: ['8 Mics', '35h Battery', 'Noise Cancelling Mic', 'Teams Certified', 'Mute Button'],
      category: 'professional',
      rating: 4.4,
      inStock: true,
      specs: {
        battery: '35h',
        connectivity: 'Bluetooth 5.3',
        weight: '240g',
        drivers: '40mm Clear'
      }
    },
    {
      id: 'auramax-ultra',
      name: 'AuraMax Ultra',
      price: 699,
      originalPrice: 899,
      image: "https://images.pexels.com/photos/3784221/pexels-photo-3784221.jpeg",
      color: 'Titanium',
      description: 'The ultimate audio experience with every premium feature included',
      features: ['8K Audio', '100h Battery', 'Spatial Audio', 'Premium Materials', 'Lifetime Updates'],
      category: 'flagship',
      rating: 5.0,
      inStock: true,
      badge: 'limited' as const,
      specs: {
        battery: '100h',
        connectivity: 'Bluetooth 5.4 + WiFi',
        weight: '290g',
        drivers: '55mm Diamond'
      }
    },
    {
      id: 'auramax-mini',
      name: 'AuraMax Mini',
      price: 179,
      originalPrice: 249,
      image: "https://images.pexels.com/photos/3560842/pexels-photo-3560842.jpeg",
      color: 'Coral Pink',
      description: 'Compact and stylish headphones perfect for on-the-go listening',
      features: ['Compact Design', '25h Battery', 'Fast Pair', 'Color Options', 'Portable Case'],
      category: 'travel',
      rating: 4.2,
      inStock: true,
      badge: 'sale' as const,
      specs: {
        battery: '25h',
        connectivity: 'Bluetooth 5.2',
        weight: '175g',
        drivers: '35mm Compact'
      }
    },
    {
      id: 'auramax-beats',
      name: 'AuraMax Beats',
      price: 269,
      originalPrice: 369,
      image: "https://images.pexels.com/photos/7005495/pexels-photo-7005495.jpeg",
      color: 'Urban Camo',
      description: 'Street-style headphones with enhanced style and urban appeal',
      features: ['Street Style', '30h Battery', 'Bass Focused', 'Fashion Colors', 'Quick Connect'],
      category: 'lifestyle',
      rating: 4.3,
      inStock: true,
      specs: {
        battery: '30h',
        connectivity: 'Bluetooth 5.3',
        weight: '230g',
        drivers: '40mm Urban'
      }
    },
    {
      id: 'auramax-classic',
      name: 'AuraMax Classic',
      price: 229,
      originalPrice: 299,
      image: "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg",
      color: 'Walnut Brown',
      description: 'Vintage inspired design with modern technology and warm sound signature',
      features: ['Vintage Design', '35h Battery', 'Warm Sound', 'Wood Accents', 'Retro Style'],
      category: 'lifestyle',
      rating: 4.4,
      inStock: true,
      specs: {
        battery: '35h',
        connectivity: 'Bluetooth 5.2 + AUX',
        weight: '260g',
        drivers: '40mm Classic'
      }
    },
    {
      id: 'auramax-360',
      name: 'AuraMax 360',
      price: 459,
      originalPrice: 599,
      image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg",
      color: 'Space Silver',
      description: 'Immersive 360-degree audio experience for movies and spatial content',
      features: ['360 Audio', '45h Battery', 'Spatial Processing', 'Movie Mode', 'Dolby Atmos'],
      category: 'entertainment',
      rating: 4.7,
      inStock: true,
      badge: 'new' as const,
      specs: {
        battery: '45h',
        connectivity: 'Bluetooth 5.3',
        weight: '270g',
        drivers: '40mm Spatial'
      }
    },
    {
      id: 'auramax-fitness',
      name: 'AuraMax Fitness',
      price: 289,
      originalPrice: 389,
      image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg",
      color: 'Energy Orange',
      description: 'Designed for workouts with heart rate monitoring and fitness tracking',
      features: ['HR Monitor', '20h Battery', 'Fitness Tracking', 'Sweatproof', 'Workout Modes'],
      category: 'sports',
      rating: 4.5,
      inStock: true,
      specs: {
        battery: '20h',
        connectivity: 'Bluetooth 5.3',
        weight: '195g',
        drivers: '35mm Fitness'
      }
    },
    {
      id: 'auramax-sleep',
      name: 'AuraMax Sleep',
      price: 199,
      originalPrice: 279,
      image: "https://images.pexels.com/photos/577769/pexels-photo-577769.jpeg",
      color: 'Midnight Blue',
      description: 'Comfortable sleep headphones with white noise and meditation features',
      features: ['Sleep Tracking', '15h Battery', 'White Noise', 'Meditation', 'Side Sleeping'],
      category: 'wellness',
      rating: 4.6,
      inStock: true,
      badge: 'new' as const,
      specs: {
        battery: '15h',
        connectivity: 'Bluetooth 5.2',
        weight: '150g',
        drivers: '25mm Sleep'
      }
    },
    {
      id: 'auramax-budget',
      name: 'AuraMax Budget',
      price: 99,
      originalPrice: 149,
      image: "https://images.pexels.com/photos/205926/pexels-photo-205926.jpeg",
      color: 'Essential Black',
      description: 'Essential features at an unbeatable price for everyday listening',
      features: ['Basic ANC', '20h Battery', 'Comfort Fit', 'Voice Calls', 'Simple Controls'],
      category: 'budget',
      rating: 4.1,
      inStock: true,
      badge: 'sale' as const,
      specs: {
        battery: '20h',
        connectivity: 'Bluetooth 5.1',
        weight: '210g',
        drivers: '35mm Basic'
      }
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products', count: allProducts.length },
    { id: 'flagship', name: 'Flagship', count: allProducts.filter(p => p.category === 'flagship').length },
    { id: 'professional', name: 'Professional', count: allProducts.filter(p => p.category === 'professional').length },
    { id: 'gaming', name: 'Gaming', count: allProducts.filter(p => p.category === 'gaming').length },
    { id: 'travel', name: 'Travel', count: allProducts.filter(p => p.category === 'travel').length },
    { id: 'sports', name: 'Sports', count: allProducts.filter(p => p.category === 'sports').length },
    { id: 'music', name: 'Music', count: allProducts.filter(p => p.category === 'music').length },
    { id: 'lifestyle', name: 'Lifestyle', count: allProducts.filter(p => p.category === 'lifestyle').length },
    { id: 'kids', name: 'Kids', count: allProducts.filter(p => p.category === 'kids').length },
    { id: 'wellness', name: 'Wellness', count: allProducts.filter(p => p.category === 'wellness').length },
    { id: 'budget', name: 'Budget', count: allProducts.filter(p => p.category === 'budget').length },
    { id: 'bundle', name: 'Bundles', count: allProducts.filter(p => p.category === 'bundle').length },
  ];

  const filteredProducts = allProducts
    .filter(product => 
      (selectedCategory === 'all' || product.category === selectedCategory) &&
      (product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
       product.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase())))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Enhanced Header with Search */}
      <div className="text-center mb-12">
        <h2 className="text-4xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Discover Your Sound
        </h2>
        <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8 px-4">
          Explore our extensive collection of premium headphones, each designed for specific lifestyles and audio preferences. 
          From professional studio monitoring to everyday commuting, find your perfect audio companion.
        </p>
        
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8 px-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products, features, or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
            />
            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12 px-4">
        {[
          { number: '20+', label: 'Premium Products' },
          { number: '4.8★', label: 'Average Rating' },
          { number: '10+', label: 'Categories' },
          { number: '24/7', label: 'Expert Support' }
        ].map((stat, index) => (
          <div key={index} className="text-center p-4 lg:p-6 bg-white rounded-2xl shadow-lg">
            <div className="text-xl lg:text-2xl font-black text-gray-900 mb-2">{stat.number}</div>
            <div className="text-gray-600 text-xs lg:text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 px-4">
        <div className="flex-1 w-full">
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {categories.slice(0, 6).map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-2 text-sm lg:px-4 lg:py-2 lg:text-base rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full lg:w-auto justify-center lg:justify-start">
          <span className="text-white font-medium text-sm lg:text-base">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-2xl border bg-white text-black border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm lg:text-base"
          >
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Results Info */}
      <div className="mb-6 flex justify-between items-center px-4">
        <p className="text-gray-600 text-sm lg:text-base">
          Showing {filteredProducts.length} of {allProducts.length} products
          {searchTerm && ` for "${searchTerm}"`}
        </p>
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="text-purple-600 hover:text-purple-700 font-medium text-sm lg:text-base"
          >
            Clear search
          </button>
        )}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 px-4">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16 px-4">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-black mb-2">No products found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
            className="bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
          >
            Show All Products
          </button>
        </div>
      )}

      {/* Special Offers Banner */}
      <div className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-6 lg:p-8 text-white text-center mx-4">
        <h3 className="text-xl lg:text-2xl font-black mb-2">🎉 Special Launch Offer!</h3>
        <p className="text-base lg:text-lg mb-4 opacity-90">
          Get 20% off your first order with code: <span className="font-bold">WELCOME20</span>
        </p>
        <p className="text-xs lg:text-sm opacity-75">
          Free worldwide shipping • 30-day money-back guarantee • 2-year warranty
        </p>
      </div>
    </div>
  );
};

export default ProductsGrid;










