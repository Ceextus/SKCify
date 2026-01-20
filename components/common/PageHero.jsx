'use client';

import React from 'react';
import { useSiteConfig } from '@/src/context/SiteConfigContext';

const PageHero = ({ title, subtitle, useMenuHeroSettings = false }) => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  // Use menuHero settings if flag is true, otherwise use passed props
  const displayTitle = useMenuHeroSettings ? siteConfig.menuHero?.title : title;
  const displaySubtitle = useMenuHeroSettings ? siteConfig.menuHero?.subtitle : subtitle;
  const backgroundImage = siteConfig.hero?.backgroundImage || '/Background.png';

  return (
    <div className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center bg-base overflow-hidden transition-colors duration-500">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 blur-sm"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
        aria-hidden="true"
      />
      
      {/* Overlay - Protected for Readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 animate-fadeIn">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
          {displayTitle}
        </h1>
        {displaySubtitle && (
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto">
            {displaySubtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default PageHero;
