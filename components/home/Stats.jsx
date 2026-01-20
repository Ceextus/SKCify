"use client";
import React from 'react'
import { useSiteConfig } from '@/src/context/SiteConfigContext'

const Stats = () => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  const { title, items } = siteConfig.stats;

  return (
    <div className='bg-bg-muted py-20 transition-colors duration-500'>
      <h1 className='text-text-base text-center text-3xl md:text-4xl lg:text-5xl font-bold py-12 px-4'>
        {title}
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-4 w-[85%] lg:w-[70%] mx-auto">
        {items.map((stat) => (
          <div key={stat.id} className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-3">
              {stat.value}
            </div>
            <div className="text-sm md:text-base font-medium text-text-muted uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Stats
