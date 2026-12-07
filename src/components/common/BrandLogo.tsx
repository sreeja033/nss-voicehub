import React from 'react';

interface BrandLogoProps {
  className?: string;
  alt?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'w-8 h-8 rounded-full',
  alt = 'Pin & Fix Logo',
}) => {
  return (
    <img
      src="/icon.svg"
      alt={alt}
      className={className}
    />
  );
};
