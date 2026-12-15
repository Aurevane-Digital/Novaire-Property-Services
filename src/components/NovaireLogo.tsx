import { useState } from 'react';
import { IMAGES } from '../data/novaireData';

interface NovaireLogoProps {
  variant?: 'compact' | 'hero';
  className?: string;
}

export function NovaireLogo({ variant = 'compact', className = '' }: NovaireLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <span
        className={`inline-flex flex-col items-center justify-center font-headline font-bold uppercase text-white tracking-wider leading-tight select-none ${
          variant === 'hero' ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-lg md:text-xl'
        } ${className}`}
      >
        <span>Novaire Property Services</span>
      </span>
    );
  }

  return (
    <img
      src={IMAGES.logoWhite}
      alt="Novaire Property Services"
      loading="eager"
      decoding="async"
      fetchPriority="high"
      onError={() => setHasError(true)}
      className={`object-contain ${className}`}
    />
  );
}
