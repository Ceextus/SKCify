"use client";
import React from "react";

import { useSiteConfig } from "@/src/context/SiteConfigContext";

const Hero = () => {
  const { siteConfig, isLoaded } = useSiteConfig();
  
  if (!isLoaded) return null; // Or a skeleton

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Blur */}
      <div
        className='absolute inset-0 bg-cover bg-center transition-opacity duration-500'
        style={{ backgroundImage: `url("${siteConfig.hero.backgroundImage}")` }}
        aria-hidden="true"
      />

      {/* Dark Overlay - Protected for Readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative h-full w-[90%] lg:w-[80%] mx-auto flex items-center">
        <div className="max-w-2xl space-y-6 animate-fadeIn">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            {siteConfig.hero.title}
          </h1>

          <p className="text-white/90 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl">
             {siteConfig.hero.subtitle}
          </p>

          <div className="pt-2">
            <button
              className="px-8 py-3 bg-primary text-white rounded-full font-medium transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-lg active:scale-95 mt-4"
              
            >
               {siteConfig.hero.buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
