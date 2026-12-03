import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  dark?: boolean;
  showWordmark?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  dark = false,
  showWordmark = true,
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Orange Sunburst Emblem from CampusConnect design */}
      <div
        className={`${iconSizes[size]} rounded-full bg-gradient-to-br from-[#FB923C] via-[#F97316] to-[#EA580C] shadow-sm flex items-center justify-center shrink-0 overflow-hidden relative`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="w-full h-full">
          <circle cx="20" cy="20" r="20" fill="url(#sunburstGrad)" />
          <defs>
            <linearGradient id="sunburstGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          {/* Dark Navy Radiating Sunburst Rays */}
          <path
            d="M14 27 L8 11 L12 10 L17 25 Z M18 26 L16 7 L20 7 L21 25 Z M22 26 L25 8 L29 10 L25 26 Z M25 28 L33 15 L36 18 L27 30 Z M26 31 L37 25 L38 29 L27 33 Z"
            fill="#0F172A"
          />
          <circle cx="19" cy="29" r="3.5" fill="#0F172A" />
        </svg>
      </div>

      {showWordmark && (
        <span
          className={`${textSizes[size]} font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-[#0F172A]'
          }`}
        >
          CampusPulse
        </span>
      )}
    </div>
  );
};
