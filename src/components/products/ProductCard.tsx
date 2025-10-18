import React, { useState } from 'react';
import type { Product } from '../../types';
import { useCartStore } from '../../stores/cartStores';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCartStore();
  const [showDetails, setShowDetails] = useState(false);

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'new': return 'bg-blue-500 text-white';
      case 'bestseller': return 'bg-orange-500 text-white';
      case 'sale': return 'bg-red-500 text-white';
      case 'limited': return 'bg-purple-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden group">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.badge && (
          <div className={`absolute top-4 left-4 ${getBadgeColor(product.badge)} px-3 py-1 rounded-full text-sm font-bold`}>
            {product.badge.toUpperCase()}
          </div>
        )}
        {product.originalPrice > product.price && !product.badge && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            Save ${product.originalPrice - product.price}
          </div>
        )}
        <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-full text-sm font-bold">
          ⭐ {product.rating}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="bg-white text-black px-4 py-2 rounded-full font-bold">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-black text-gray-900">{product.name}</h3>
          <span className="bg-lime-100 text-lime-700 text-xs px-2 py-1 rounded-full">
            {product.category}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        {/* Price */}
        <div className="flex items-center mb-4">
          <span className="text-2xl font-black text-gray-900">${product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-gray-500 line-through ml-2 text-sm">${product.originalPrice}</span>
          )}
        </div>

        {/* Features */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1 mb-2">
            {product.features.slice(0, 3).map((feature, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Specs */}
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4">
          <div className="flex items-center">
            <span className="mr-1">⚡</span>
            {product.specs.battery}
          </div>
          <div className="flex items-center">
            <span className="mr-1">🔗</span>
            {product.specs.connectivity}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:border-black transition-colors"
          >
            {showDetails ? 'Less' : 'Details'}
          </button>
          <button
            onClick={() => addItem(product)}
            disabled={!product.inStock}
            className="flex-1 bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Add to Cart
          </button>
        </div>

        {/* Expanded Details */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="font-bold mb-2">Key Features:</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <span className="text-lime-500 mr-2">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="font-semibold">Weight:</span> {product.specs.weight}
              </div>
              <div>
                <span className="font-semibold">Drivers:</span> {product.specs.drivers}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;