import React from 'react';
import { Facebook, Instagram, Linkedin, Disc as DiscIcon, Camera } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-black text-white py-20 px-6 md:px-12 overflow-hidden mt-10">
      
      {/* Background Giant Text */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none select-none flex justify-center overflow-hidden">
        <h1 className="font-bold text-[18vw] leading-[0.7] text-white opacity-5 font-sans tracking-tighter">
          ZENFOX
        </h1>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/20 pb-16 mb-16">
        
        {/* Brand Column */}
        <div>
           <div className="text-2xl font-bold tracking-widest text-green-500 mb-6 font-sans">
                ZENFOX
           </div>
           <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                simply dummy text of the printing and Lorem Ipsum has been the industry's
           </p>
           <div className="flex gap-4 mt-6">
                <button className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <DiscIcon size={14} />
                </button>
                <button className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <Camera size={14} />
                </button>
                <button className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                    <Linkedin size={14} />
                </button>
           </div>
        </div>

        {/* Address */}
        <div>
            <h4 className="font-serif text-lg mb-6">ADDRESS</h4>
            <p className="text-gray-400 text-sm mb-2">1212, South Tarfh Avenue.</p>
            <p className="text-gray-400 text-sm">Toronto, Canada.</p>
        </div>

        {/* Email */}
        <div>
            <h4 className="font-serif text-lg mb-6">EMAIL</h4>
            <p className="text-gray-400 text-sm mb-2">Sahwonuiux@gmail.com</p>
            <p className="text-gray-400 text-sm">Support@476.com</p>
        </div>

        {/* Follow Us */}
        <div>
            <h4 className="font-serif text-lg mb-6">FOLLOW US</h4>
            <ul className="space-y-3 text-sm text-gray-400">
                <li className="hover:text-white cursor-pointer transition-colors">Facebook</li>
                <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
                <li className="hover:text-white cursor-pointer transition-colors">Linkedin.</li>
            </ul>
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>All Copyrights Reserved @Zenfox2025</p>
        <div className="flex gap-8 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Terms & Conditions</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Cookie Policy</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;