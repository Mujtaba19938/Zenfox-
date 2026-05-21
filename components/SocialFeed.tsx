import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const SocialFeed: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-6xl text-zenfox-dark uppercase">
          Follow on @Zenfox.
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
        {GALLERY_IMAGES.map((src, idx) => (
            <div key={idx} className={`relative group overflow-hidden ${idx === 1 ? 'md:mt-12' : ''} ${idx === 2 ? 'md:-mt-12' : ''}`}>
                <img 
                    src={src} 
                    alt="Social feed" 
                    className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
            </div>
        ))}
      </div>
    </section>
  );
};

export default SocialFeed;