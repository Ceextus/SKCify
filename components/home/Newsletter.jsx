"use client";
import React from 'react';
import { useSiteConfig } from '@/src/context/SiteConfigContext';

const Newsletter = () => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  const { title, placeholder, buttonText, backgroundImage } = siteConfig.newsletter;

  return (
    <section className="relative w-full py-32 bg-fixed bg-cover bg-center overflow-hidden transition-all duration-500"
      style={{ backgroundImage: `url("${backgroundImage}")` }}
    >
      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-12 tracking-tight drop-shadow-lg">
          {title}
        </h2>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full max-w-2xl bg-white/10 backdrop-blur-md p-4 md:p-2 rounded-3xl md:rounded-full border border-white/20 shadow-2xl">
          <input 
            type="email" 
            placeholder={placeholder}
            className="w-full flex-1 bg-transparent py-4 px-8 rounded-full focus:outline-none text-white placeholder-white/60"
          />
          <button className="w-full md:w-auto px-10 py-4 bg-primary text-white rounded-full font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-primary/30 cursor-pointer">
            {buttonText}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
