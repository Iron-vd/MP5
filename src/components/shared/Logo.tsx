import React from 'react';
// @ts-ignore
import logoPng from '../../assets/images/logo.png';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'horizontal' | 'monogram';
  height?: number;
}

export default function Logo({ className = '', variant = 'full', height }: LogoProps) {
  // Compute smart height values depending on the layout context
  const getLogoHeight = () => {
    if (height) return height;
    switch (variant) {
      case 'full':
        return 165;
      case 'horizontal':
        return 44;
      case 'monogram':
        return 40;
      default:
        return 50;
    }
  };

  const logoHeight = getLogoHeight();

  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={logoPng}
        alt="Crowmark Compliance Group / PM5 Consulting under Mr PHILIPPE MUMBA PM5"
        height={logoHeight}
        style={{ height: logoHeight, width: 'auto' }}
        className="max-w-full object-contain block transition-all duration-300"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

