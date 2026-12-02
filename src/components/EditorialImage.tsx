import React, { useEffect, useState } from 'react';
import { SiteImage } from '../data/images';

interface EditorialImageProps {
  image: SiteImage;
  aspectClass?: string;
  roundedClass?: string;
  variant?: 'light' | 'dark';
  priority?: boolean;
  fill?: boolean;
  hoverZoom?: boolean;
  imgClassName?: string;
  className?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  image,
  aspectClass = 'aspect-[4/3]',
  roundedClass = 'rounded-sm',
  variant = 'light',
  priority = false,
  fill = false,
  hoverZoom = false,
  imgClassName = '',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [image.src]);

  const fallbackGradient =
    variant === 'dark'
      ? 'bg-gradient-to-br from-[#2A241F] via-[#1C1815] to-[#141210]'
      : 'bg-gradient-to-br from-[#EFE7DA] via-[#E3D8C8] to-[#D4C6B3]';

  const revealAttr = priority ? 'hero-photo' : fill ? 'bg-photo' : 'photo';

  return (
    <div
      data-reveal={revealAttr}
      className={`relative overflow-hidden ${roundedClass} ${fallbackGradient} ${
        fill ? 'w-full h-full' : aspectClass
      } ${className}`}
    >
      {!hasError && (
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          data-reveal-photo-img
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${
            hoverZoom
              ? 'transition-transform duration-500 ease-out group-hover:scale-[1.04]'
              : ''
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};
