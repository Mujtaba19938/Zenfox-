import React from 'react';
import { ArrowRight } from 'lucide-react';

const PromoSection: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#F2F7EC]">
      <div className="flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Circular Image Mask */}
        <div className="w-full md:w-1/2 relative">
             <div className="aspect-square rounded-[50%] overflow-hidden relative border-4 border-white shadow-2xl">
                 {/* Split image effect simulation */}
                 <img 
                    src="https://picsum.photos/seed/forest/800/800" 
                    alt="Seasonal Promo" 
                    className="w-full h-full object-cover"
                 />
                 
                 {/* Floating product overlay */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 aspect-[3/4] bg-transparent shadow-2xl">
                    <img 
                        src="https://picsum.photos/seed/promo-perfume/300/400" 
                        alt="Featured" 
                        className="w-full h-full object-cover rounded-lg border border-white/30" 
                    />
                 </div>
             </div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2">
            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-zenfox-dark leading-none mb-6">
                GET 20% OF IN <br/>
                <span className="font-light italic">SEASONAL PRODUCT.</span>
            </h2>

            <h3 className="text-xl font-light text-gray-700 tracking-wide mb-6 uppercase">
                ZENFOX SCENTS (UNBOXED)
            </h3>

            <p className="font-medium text-gray-800 mb-6">
                Item #474373 (In Stock)
            </p>

            <p className="text-gray-500 text-sm leading-relaxed max-w-md mb-8">
                Discover the top-selling perfumes in our exclusive collection explore the most popular scents of the year form classic fragrances.
            </p>

            <button className="group flex items-center gap-2 text-sm font-bold tracking-widest uppercase border-b border-black pb-1 hover:text-green-800 hover:border-green-800 transition-colors">
                Buy Now
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
        </div>

      </div>
    </section>
  );
};

export default PromoSection;