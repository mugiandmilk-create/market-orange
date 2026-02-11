
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-zinc-900 leading-tight">
            Cultivated for the <br />
            <span className="italic text-orange-500">Future Generations</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-600 leading-relaxed font-light">
            Founded in the dawn of the new century, MARKET2100 was born from a singular obsession: to find the perfect intersection of nature's purity and human craftsmanship. 
          </p>
          <p className="text-lg md:text-xl text-zinc-600 leading-relaxed font-light">
            Every orange is hand-selected from our high-altitude groves, where the air is thinnest and the sunlight is most potent. We don't just sell fruit; we deliver a timeless sensory experience that spans across decades of agricultural mastery.
          </p>
        </div>

        <div className="flex justify-center items-center space-x-12 pt-8">
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-serif text-zinc-900">100%</p>
            <p className="text-xs text-zinc-400 uppercase tracking-[0.2em] mt-2">Organic</p>
          </div>
          <div className="w-px h-16 bg-zinc-200"></div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-serif text-zinc-900">Single</p>
            <p className="text-xs text-zinc-400 uppercase tracking-[0.2em] mt-2">Origin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
