'use client';

import React from "react";
import MenuCard from "./MenuCard";
import { useSiteConfig } from "@/src/context/SiteConfigContext";

const MenuGrid = ({ activeCategory = 'All' }) => {
  const { siteConfig, isLoaded } = useSiteConfig();

  if (!isLoaded) return null;

  const menuItems = siteConfig.menuItems || [];
  
  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  if (filteredItems.length === 0) {
    return (
      <div className="w-full text-center py-20 mt-12">
        <p className="text-gray-400 text-xl font-medium">
          No items found in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-7xl mx-auto px-4">
      {filteredItems.map((item) => (
        <MenuCard
          key={item.id}
          image={item.image}
          title={item.title}
          description={item.description}
          price={item.price}
        />
      ))}
    </div>
  );
};

export default MenuGrid;
