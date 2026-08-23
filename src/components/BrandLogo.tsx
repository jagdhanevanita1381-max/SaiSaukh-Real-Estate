import React, { useState } from 'react';
import { useData } from '../context/DataContext';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textColor?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  textColor = 'text-white',
}) => {
  const { contactInfo } = useData();
  const [imgError, setImgError] = useState(false);

  // Size mappings
  const dimensionClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 sm:w-11 sm:h-11 text-base',
    lg: 'w-12 h-12 sm:w-14 sm:h-14 text-xl',
    xl: 'w-16 h-16 text-2xl',
  }[size];

  const textSizeClasses = {
    sm: { title: 'text-base', sub: 'text-[9px]' },
    md: { title: 'text-lg sm:text-xl', sub: 'text-[10px] sm:text-[11px]' },
    lg: { title: 'text-xl sm:text-2xl', sub: 'text-xs' },
    xl: { title: 'text-2xl sm:text-3xl', sub: 'text-sm' },
  }[size];

  const hasCustomLogo = contactInfo.logoUrl && !imgError && contactInfo.logoUrl.trim() !== '';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Graphic Container */}
      <div 
        className={`relative ${dimensionClasses} rounded-xl bg-gradient-to-br from-[#10243E] via-[#06152E] to-[#03101F] border border-[#C9A227]/50 flex items-center justify-center shadow-lg shadow-[#03101F]/60 overflow-hidden shrink-0 group-hover:border-[#F4C430] transition-all duration-300`}
      >
        {hasCustomLogo ? (
          <img
            src={contactInfo.logoUrl}
            alt="Sai Sukh Land Developers Logo"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain p-1"
          />
        ) : (
          /* Exact Geometric Gold Logo Crest from the reference image */
          <div className="relative w-full h-full flex items-center justify-center p-1 bg-gradient-to-b from-[#F59E0B]/20 via-[#C9A227]/10 to-transparent">
            <svg 
              viewBox="0 0 40 40" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Outer Golden Diamond/Square Border */}
              <rect 
                x="6" 
                y="6" 
                width="28" 
                height="28" 
                rx="4" 
                transform="rotate(45 20 20)" 
                stroke="#F59E0B" 
                strokeWidth="1.75" 
                strokeOpacity="0.9"
              />

              {/* Inner Luxury Monogram Geometric 'S' */}
              <path 
                d="M24 14H17C15.3431 14 14 15.3431 14 17C14 18.6569 15.3431 20 17 20H23C24.6569 20 26 21.3431 26 23C26 24.6569 24.6569 26 23 26H16" 
                stroke="#F59E0B" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
              <line x1="20" y1="11" x2="20" y2="14" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
              <line x1="20" y1="26" x2="20" y2="29" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {/* Subtle Luxury Corner Accents */}
        <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 border-t border-r border-[#F4C430]/70"></div>
        <div className="absolute bottom-0.5 left-0.5 w-1.5 h-1.5 border-b border-l border-[#F4C430]/70"></div>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col text-left">
          <span className={`${textSizeClasses.title} font-black tracking-tight leading-none ${textColor} font-serif-luxury`}>
            SAI SUKH
          </span>
          <span className={`${textSizeClasses.sub} text-[#C9A227] tracking-[0.22em] uppercase font-bold mt-0.5`}>
            Land Developers
          </span>
        </div>
      )}
    </div>
  );
};
