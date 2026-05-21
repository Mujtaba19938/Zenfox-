import React from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { PREMIUM_PRODUCTS } from '../constants';

const PremiumGrid: React.FC = () => {
  return (
    <section className="py-20 px-6 md:px-12 bg-white">
      
      <div className="text-center mb-16">
         <h2 className="font-serif text-4xl md:text-5xl text-zenfox-dark mb-4 uppercase">Scent for Daily Life</h2>
         <p className="text-gray-500 text-xs md:text-sm max-w-lg mx-auto">
            Discover the top-selling perfumes in our exclusive collection explore the most popular scents of the year form classic fragrances.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {PREMIUM_PRODUCTS.map((product, idx) => (
            <div key={product.id} className="group">
                <div className={`relative w-full aspect-square mb-4 overflow-hidden ${idx === 1 ? 'bg-[#004D40]' : 'bg-[#A7C6B6]/50'}`}>
                    {/* Shadow overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent pointer-events-none"></div>
                    
                    <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover p-8 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Dark Card Specific Text Color adjustment */}
                    {idx === 1 && (
                        <div className="absolute inset-0 flex items-end p-6">
                            {/* Overlay specific to the dark card if needed */}
                        </div>
                    )}
                </div>

                <div className="flex justify-between items-end border-b border-gray-200 pb-4 group-hover:border-black transition-colors">
                    <div>
                        <h4 className="font-bold text-sm tracking-wider uppercase mb-2">{product.name}</h4>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star 
                                    key={star} 
                                    size={12} 
                                    className={star <= (product.rating || 0) ? "fill-yellow-500 text-yellow-500" : "fill-gray-300 text-gray-300"} 
                                />
                            ))}
                        </div>
                    </div>
                    <span className="font-bold text-sm">${product.price.toFixed(2)}</span>
                </div>
            </div>
        ))}
      </div>

      {/* Progress / Navigation Controls */}
      <div className="flex items-center justify-between mt-8">
         <div className="w-full h-[2px] bg-gray-200 max-w-xs md:max-w-md relative">
            <div className="absolute left-0 top-0 h-full w-1/2 bg-black">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-black rounded-full"></div>
            </div>
         </div>

         <div className="flex gap-4">
            <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                <ChevronLeft size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-zenfox-dark text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
                <ChevronRight size={18} />
            </button>
         </div>
      </div>

    </section>
  );
};

export default PremiumGrid;