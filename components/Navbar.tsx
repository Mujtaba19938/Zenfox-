import React from 'react';
import { Search, User, ShoppingBag, Menu } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="w-full py-6 px-6 md:px-12 flex items-center justify-between bg-transparent relative z-50">
      <div className="text-xl font-bold tracking-widest text-zenfox-dark font-sans">
        ZENFOX
      </div>

      <div className="hidden md:flex space-x-12">
        {NAV_LINKS.map((link) => (
          <a 
            key={link.label} 
            href={link.href} 
            className="text-xs font-medium tracking-wider text-gray-600 hover:text-black transition-colors"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center space-x-6">
        <button aria-label="Search" className="text-gray-700 hover:text-black">
          <Search size={18} strokeWidth={2} />
        </button>
        <button aria-label="Account" className="hidden sm:block text-gray-700 hover:text-black">
          <User size={18} strokeWidth={2} />
        </button>
        <button aria-label="Cart" className="text-gray-700 hover:text-black relative">
          <ShoppingBag size={18} strokeWidth={2} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <button className="md:hidden text-gray-700">
            <Menu size={20} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;