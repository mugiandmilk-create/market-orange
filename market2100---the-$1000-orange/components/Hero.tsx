
import React from 'react';

interface HeroProps {
  price: number;
  onBuyNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ price, onBuyNow }) => {
  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col items-center text-center px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-50 rounded-full blur-[120px] -z-10 opacity-60"></div>

      <div className="max-w-4xl mx-auto space-y-8">
        <span className="inline-block text-orange-500 font-semibold tracking-[0.2em] uppercase text-xs mb-4">
          Established 2100
        </span>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-zinc-900 leading-tight">
          The Finest <br />
          <span className="text-orange-500 italic">Orange</span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-500 max-w-xl mx-auto font-light leading-relaxed">
          Sweet, juicy, and full of flavor from MARKET2100. <br className="hidden md:block" />
          A citrus legacy redefined for the modern epicurean.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button
            onClick={onBuyNow}
            className="group relative bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full text-lg font-medium transition-all duration-300 luxury-shadow hover:scale-105 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 tracking-wide">Buy Now for ${price.toLocaleString()}</span>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
          
          <a
            href="#shop"
            className="text-zinc-500 hover:text-zinc-900 font-medium text-lg transition-colors flex items-center group"
          >
            Discover More
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
