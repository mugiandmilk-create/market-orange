
import React from 'react';
import { Product } from '../types';

interface ProductSectionProps {
  product: Product;
  onAddToCart: () => void;
}

const ProductSection: React.FC<ProductSectionProps> = ({ product, onAddToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col items-center">
        <div className="relative group w-full max-w-4xl aspect-[4/3] rounded-3xl overflow-hidden bg-white shadow-2xl transition-transform duration-700 hover:scale-[1.02]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform transition-transform duration-[2s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-zinc-100">
             <span className="text-zinc-900 font-serif text-xl">${product.price.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-16 text-center space-y-6 max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-serif text-zinc-900">{product.name}</h2>
          <div className="flex justify-center items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 text-orange-500 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-zinc-500 leading-relaxed text-lg italic">
            "{product.description}"
          </p>

          <button
            onClick={onAddToCart}
            className="w-full max-w-sm bg-zinc-900 hover:bg-zinc-800 text-white py-5 rounded-full text-lg font-medium transition-all transform hover:-translate-y-1 active:scale-95 tracking-wide shadow-xl"
          >
            Add to Cart
          </button>
          
          <p className="text-xs text-zinc-400 uppercase tracking-widest mt-4">
            Limited Reserve • Global Shipping Available
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
