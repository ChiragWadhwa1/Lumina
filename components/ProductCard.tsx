import React from 'react';
import { Product } from '../types';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out border border-gray-100 flex flex-col h-full overflow-hidden">
      
      {/* Badge */}
      {product.isNew && (
        <span className="absolute top-6 left-6 text-xs font-semibold text-orange-500 uppercase tracking-wide z-10">
          New
        </span>
      )}

      {/* Image Container */}
      <div className="relative h-80 w-full mb-8 flex items-center justify-center overflow-hidden rounded-2xl bg-white transition-colors">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain transform transition-transform duration-700 group-hover:scale-110"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button 
                onClick={() => onAddToCart(product)}
                className="bg-white text-black p-3 rounded-full shadow-lg transform translate-y-10 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-600 hover:text-white"
                aria-label="Add to cart"
            >
                <Plus size={24} />
            </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center text-center">
        <div className="flex space-x-2 mb-4">
            {product.colors.map((color, idx) => (
                <div 
                    key={idx} 
                    className="w-4 h-4 rounded-full shadow-sm border border-gray-200"
                    style={{ backgroundColor: color }}
                />
            ))}
        </div>
        
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-4 h-10 line-clamp-2">
          {product.tagline}
        </p>

        <div className="mt-auto pt-4 w-full flex items-center justify-between border-t border-gray-100">
           <span className="text-lg font-medium text-gray-900">
              From ${product.price}
           </span>
           <button 
            onClick={() => onAddToCart(product)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline"
           >
             Buy
           </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;