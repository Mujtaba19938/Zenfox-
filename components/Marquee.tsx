import React from 'react';

const Marquee: React.FC = () => {
  const text = "SCENT OF ELEGANCE × SIGNATURE SCENT × AROMA INSPIRATION × ";
  
  return (
    <div className="w-full bg-white py-6 border-y border-gray-100 overflow-hidden">
      <div className="whitespace-nowrap flex animate-marquee">
        {/* Tripled to ensure smooth looping on wide screens */}
        <span className="text-4xl md:text-5xl font-light font-serif tracking-wide mx-4 text-zenfox-dark opacity-80 uppercase">
          {text}
        </span>
        <span className="text-4xl md:text-5xl font-light font-serif tracking-wide mx-4 text-zenfox-dark opacity-80 uppercase">
          {text}
        </span>
        <span className="text-4xl md:text-5xl font-light font-serif tracking-wide mx-4 text-zenfox-dark opacity-80 uppercase">
          {text}
        </span>
        <span className="text-4xl md:text-5xl font-light font-serif tracking-wide mx-4 text-zenfox-dark opacity-80 uppercase">
          {text}
        </span>
      </div>
    </div>
  );
};

export default Marquee;