
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSection from './components/ProductSection';
import About from './components/About';
import Footer from './components/Footer';
import SommelierChat from './components/SommelierChat';
import { Product } from './types';

const App: React.FC = () => {
  const [cartCount, setCartCount] = useState(0);

  const product: Product = {
    id: 'm2100-orange-01',
    name: 'MARKET2100 Orange',
    price: 1000,
    description: 'A masterpiece of nature, harvested from the volcanic soils of the 2100 Reserve.',
    image: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&q=80&w=1200'
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
    // Simple visual feedback
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-8 right-8 bg-orange-500 text-white px-6 py-3 rounded-full shadow-lg z-50 transform transition-all duration-500 translate-y-0 opacity-100';
    toast.innerText = 'Added to Cart';
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translate-y-4';
      setTimeout(() => document.body.removeChild(toast), 500);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-orange-100 selection:text-orange-900">
      <Header cartCount={cartCount} />
      
      <main className="flex-grow">
        <section id="home">
          <Hero price={product.price} onBuyNow={handleAddToCart} />
        </section>
        
        <section id="shop" className="py-24 bg-zinc-50">
          <ProductSection product={product} onAddToCart={handleAddToCart} />
        </section>

        <section id="sommelier" className="py-24 border-y border-zinc-100">
          <SommelierChat />
        </section>

        <section id="about">
          <About />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
