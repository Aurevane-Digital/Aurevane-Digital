import React from 'react';
import { CTA_BANNER_IMAGE } from '../data/images';
import { EditorialImage } from './EditorialImage';

interface CtaBannerBackgroundProps {
  roundedClass?: string;
}

export const CtaBannerBackground: React.FC<CtaBannerBackgroundProps> = ({
  roundedClass = 'rounded-none',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none ${roundedClass}`}
    >
      <EditorialImage
        image={CTA_BANNER_IMAGE}
        fill
        variant="dark"
        roundedClass={roundedClass}
        imgClassName="opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#141210]/92 via-[#141210]/82 to-[#141210]/92" />
    </div>
  );
};
