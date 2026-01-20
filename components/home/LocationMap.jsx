'use client';

import React from 'react';
import { useSiteConfig } from '@/src/context/SiteConfigContext';

const LocationMap = () => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  const { location } = siteConfig;

  return (
    <section className="w-full bg-base text-base py-20 px-4 md:px-16 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            {location?.title || "Our Restaurants. Where to Find Us?"}
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed max-w-md">
            {location?.subtitle || "Want to have a superb meal in an exceptional setting with family, friends or work colleagues, here are the addresses of our restaurants."}
          </p>
          <button className="mt-4 px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 hover:scale-105 transition-all duration-300 cursor-pointer">
            {location?.buttonText || "Find The Nearest Cheffest"}
          </button>
        </div>

        {/* Map Section */}
        <div className="w-full md:w-1/2 h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-2xl">
          <iframe 
            src={location?.mapUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12608.40679824647!2d175.275529!3d-37.7876807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d6d1872df2929e5%3A0xc6adcb5d48722a4!2sSeddon%20Park!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full rounded-xl"
            title="Location Map"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
