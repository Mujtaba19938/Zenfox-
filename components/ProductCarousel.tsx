import React from 'react';
import { Heart, ChevronRight } from 'lucide-react';
import { POPULAR_PRODUCTS } from '../constants';

const ProductCarousel: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-zenfox-bg">
      <div className="mb-12">
        <h2 className="font-serif text-4xl md:text-5xl text-zenfox-dark mb-4">MOST LOVE SCENTS</h2>
        <p className="text-gray-500 text-sm max-w-md">
          Discover the top-selling perfumes in our exclusive collection explore the most popular scents of the year form classic fragrances.
        </p>
      </div>

      <div className="relative group">
        {/* Custom Drag Indicator - visually placed over the list */}
        <div className="absolute top-1/2 right-10 z-20 hidden md:flex flex-col items-center justify-center w-20 h-20 bg-zenfox-dark rounded-full text-white cursor-pointer hover:scale-105 transition-transform -translate-y-1/2 shadow-xl pointer-events-none">
           <span className="text-[10px] font-bold tracking-widest mb-1">DRAG</span>
           <ChevronRight size={16} />
        </div>

        <div className="flex overflow-x-auto gap-6 pb-12 no-scrollbar snap-x snap-mandatory">
          {POPULAR_PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="min-w-[280px] md:min-w-[320px] snap-start flex-shrink-0 group/card cursor-pointer"
            >
              <div className="relative w-full aspect-[4/5] bg-[#97B28B] overflow-hidden shadow-lg mb-6 transition-all duration-300 group-hover/card:shadow-2xl">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover mix-blend-multiply opacity-90 group-hover/card:scale-105 transition-transform duration-700"
                />
                
                {/* Product Tag Box */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-sm px-6 py-8 shadow-sm text-center min-w-[140px]">
                        <h4 className="font-bold text-xs tracking-widest text-black mb-1 uppercase">{product.name.split(' ')[0]}</h4>
                        <p className="text-[10px] text-gray-500 tracking-wider uppercase">{product.tag || 'PERFUME'}</p>
                    </div>
                </div>

                <button className="absolute top-4 left-4 p-2 bg-transparent hover:bg-white/20 rounded-full transition-colors text-white hover:text-white border border-transparent hover:border-white/40">
                  <Heart size={20} />
                </button>
              </div>

              <div className="pr-4">
                <h3 className="font-bold text-sm tracking-wide text-zenfox-dark uppercase mb-1">{product.name}</h3>
                <p className="text-sm font-medium text-gray-600">${product.price.toFixed(2)}</p>
              </div>
            </div>
          ))}
          {/* Extra spacer for scroll */}
          <div className="min-w-[50px]"></div>
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;