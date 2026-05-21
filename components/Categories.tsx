import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SCENT_CATEGORIES } from '../constants';
import { ScentType } from '../types';

const Categories: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ScentType>(ScentType.FLORAL);

  return (
    <section className="py-20 px-6 overflow-hidden bg-[#F2F7EC]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 relative">
        
        {/* Left Image */}
        <div className="hidden md:block w-1/4 h-[400px] rounded-t-[100px] overflow-hidden bg-white shadow-xl relative self-start mt-20">
             <img 
               src="https://picsum.photos/seed/catleft/400/600" 
               alt="Decorative" 
               className="w-full h-full object-cover opacity-90"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 to-transparent"></div>
        </div>

        {/* Center List */}
        <div className="flex-1 flex flex-col items-center text-center z-10">
          <p className="text-xs font-bold tracking-widest text-gray-500 mb-12 uppercase">Shop by Scent Type</p>
          
          <div className="space-y-6 md:space-y-8 flex flex-col items-center">
            {SCENT_CATEGORIES.map((category) => (
              <div 
                key={category} 
                className="group relative cursor-pointer flex items-center gap-4"
                onMouseEnter={() => setActiveCategory(category)}
              >
                {activeCategory === category && (
                   <span className="hidden md:block transition-all duration-300 animate-in slide-in-from-right-4 fade-in">
                     <ArrowRight size={32} className="font-thin text-gray-400" strokeWidth={1} />
                   </span>
                )}
                
                <h3 className={`font-serif text-3xl md:text-5xl transition-colors duration-300 ${activeCategory === category ? 'text-zenfox-dark italic' : 'text-gray-400/60 hover:text-gray-600'}`}>
                  {category}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="hidden md:block w-1/4 h-[400px] rounded-t-[150px] overflow-hidden bg-zenfox-green shadow-xl relative self-end mb-20">
            <img 
               src="https://picsum.photos/seed/catright/400/600" 
               alt="Decorative" 
               className="w-full h-full object-cover opacity-80"
             />
             <div className="absolute bottom-10 left-0 right-0 text-center bg-white/80 mx-6 py-4 backdrop-blur-sm shadow-lg">
                <span className="font-bold text-xs block mb-1">TAMBURINS</span>
                <span className="text-[10px] text-gray-600">LALE</span>
             </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;