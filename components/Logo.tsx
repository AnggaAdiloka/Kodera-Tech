import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10", showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* 
        Geometric Fragmented "K" 
        Represents Code Blocks / Building Structure
        Color: Neon Lime (#CCFF00)
      */}
      <div className="relative h-full aspect-square flex items-center justify-center">
        <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
           {/* Vertical Block */}
           <rect x="4" y="4" width="10" height="32" rx="2" fill="#CCFF00" />
           
           {/* Top Diagonal Block - Fragmented */}
           <path d="M18 18L32 4H36V8L22 22L18 18Z" fill="#CCFF00" />
           
           {/* Bottom Diagonal Block - Fragmented */}
           <path d="M22 24L36 38V34L24 22L22 24Z" fill="#CCFF00" />
        </svg>
      </div>
      
      {showText && (
        <div className="flex flex-col justify-center">
          <span className="font-display font-extrabold text-2xl tracking-tighter leading-none text-white">
            KODERA
          </span>
          <span className="text-[0.6rem] font-sans font-medium tracking-widest text-gray-400 mt-1 uppercase">
            Tech & Creative
          </span>
        </div>
      )}
    </div>
  );
};