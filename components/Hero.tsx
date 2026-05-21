import React from 'react';
import { Play } from 'lucide-react';
import { HERO_PRODUCT } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col md:flex-row px-6 md:px-12 pb-12 pt-4 overflow-hidden bg-gradient-to-r from-[#FEFEFA] to-[#F4F9F1]">
      
      {/* Left Content */}
      <div className="w-full md:w-1/2 z-10 flex flex-col justify-center pt-10 md:pt-0">
        {/* Updated Font Weight and Font Family applied via class 'font-serif' which now maps to Didot */}
        <h1 className="font-serif text-6xl md:text-8xl lg:text-[7.5rem] leading-[0.85] text-zenfox-dark tracking-tight">
          <span className="block font-bold">SCENT FOR</span>
          {/* Removed font-light to match the Bold request */}
          <span className="block font-bold ml-0 md:ml-12 mt-2">DAILY LIFE</span>
        </h1>
        
        <div className="mt-10 max-w-md ml-1 md:ml-2">
          <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-xs">
            {HERO_PRODUCT.description}
          </p>
          
          <button className="border border-zenfox-dark px-10 py-3 rounded-full text-xs font-bold tracking-widest hover:bg-zenfox-dark hover:text-white transition-all uppercase bg-transparent text-zenfox-dark">
            Shop Now
          </button>
        </div>

        {/* Floating Circle Image & Rating (Bottom Left) */}
        {/* Increased gap from 6 to 12 */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-12 mt-16 md:ml-2">
           {/* Circle Image */}
           <div className="relative group cursor-pointer">
              {/* Changed from circle (w-28 h-28) to oval (w-20 h-28) */}
              <div className="w-20 h-28 md:w-24 md:h-36 rounded-full overflow-hidden border-4 border-white shadow-2xl relative bg-gradient-to-br from-green-900 to-black">
                 <img 
                   src="https://images.unsplash.com/photo-1615160863953-e96b3424d557?q=80&w=300&auto=format&fit=crop" 
                   alt="Dark Perfume" 
                   className="w-full h-full object-cover opacity-90 mix-blend-overlay group-hover:scale-110 transition-transform duration-500"
                 />
                 <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-8 h-8 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                       <Play size={12} fill="white" className="text-white ml-0.5" />
                   </div>
                 </div>
              </div>
              
              {/* Floating Badge - Removed animate-bounce */}
              <div className="absolute top-0 -right-12 bg-white/90 backdrop-blur-sm text-[8px] font-medium px-3 py-3 rounded-full shadow-lg w-16 h-16 flex items-center justify-center text-center leading-none border border-gray-100 delay-700 duration-[3000ms]">
                 Our Unique Product 100% Organic
              </div>
           </div>
           
           {/* Rating */}
           <div className="mt-4 md:mt-0">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-serif text-zenfox-dark">4,9/5</span>
                <div className="flex -space-x-2">
                   <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-8 h-8 rounded-full border-2 border-white shadow-sm" />
                   <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-8 h-8 rounded-full border-2 border-white shadow-sm" />
                   <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="User" className="w-8 h-8 rounded-full border-2 border-white shadow-sm" />
                </div>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 max-w-[180px] leading-relaxed">
                We Understand that the way you sit can significantly impact your daily life.
              </p>
           </div>
        </div>
      </div>

      {/* Right Content (Composition Image) */}
      <div className="w-full md:w-1/2 relative mt-8 md:mt-0 min-h-[50vh] flex items-center justify-center">
        
        {/* Main Bottle */}
        <div className="relative z-10 w-[240px] md:w-[320px] aspect-[1/1.5] group perspective-1000">
             {/* Simple Glass Bottle Simulation with Image */}
             <div className="w-full h-full relative transition-transform duration-700 group-hover:rotate-y-12">
                {/* 
                    Updated to dark bottle placeholder to match Prada request.
                    Using a black bottle on white background + mix-blend-multiply to simulate the cut-out look.
                */}
                <img 
                    src="https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?q=80&w=800&auto=format&fit=crop" 
                    alt="Luxury Perfume" 
                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl"
                />
                
                {/* Reflection/Gloss */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none rounded-md"></div>
             </div>

             {/* Reflection at bottom */}
             <div className="absolute -bottom-[50px] left-0 right-0 h-[100px] blur-sm transform scale-y-[-0.5] opacity-20 overflow-hidden">
                <img 
                    src="https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?q=80&w=800&auto=format&fit=crop" 
                    alt="Reflection" 
                    className="w-full h-full object-contain mix-blend-multiply"
                />
             </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;