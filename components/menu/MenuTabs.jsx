'use client';

import React from "react";
import { Pizza, CircleDot, IceCream, Wine, Grid } from "lucide-react";
import { useSiteConfig } from "@/src/context/SiteConfigContext";

// Icon mapping for categories
const iconMap = {
  'All': Grid,
  'Pizza': Pizza,
  'Burgers': CircleDot,
  'Desserts': IceCream,
  'Drinks': Wine,
};

const MenuTabs = ({ activeCategory = 'All', onCategoryChange }) => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  const categories = siteConfig.menuCategories || ['All'];

  return (
    <div className="flex gap-4 md:gap-12 lg:gap-24 items-center justify-center py-3 px-4 overflow-x-auto">
      {categories.map((category) => {
        const Icon = iconMap[category] || Grid;
        const isActive = activeCategory === category;
        return (
          <button
            className={`flex flex-col items-center gap-2 min-w-fit group transition-all duration-300 ease-in-out pb-2 border-b-2 ${
              isActive ? "border-primary" : "border-b-transparent hover:border-primary"
            } active:scale-95`}
            key={category}
            onClick={() => onCategoryChange && onCategoryChange(category)}
          >
            <Icon 
              className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${
                isActive ? "text-primary" : "text-white group-hover:text-primary"
              }`} 
            />
            <span 
              className={`text-sm md:text-base font-medium transition-colors duration-300 whitespace-nowrap ${
                isActive ? "text-primary" : "text-white group-hover:text-primary"
              }`}
            >
              {category}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default MenuTabs;
