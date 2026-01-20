"use client"
import React, { useState } from "react";
import Link from "next/link";
import MenuTabs from "../menu/MenuTabs";
import MenuGrid from "../menu/MenuGrid";
import { useSiteConfig } from '@/src/context/SiteConfigContext';

const MenuSection = () => {
  const { siteConfig, isLoaded } = useSiteConfig();
  const [activeCategory, setActiveCategory] = useState("All");

  if (!isLoaded) return null;

  const { title, buttonText } = siteConfig.menuSection;

  return (
    <div className="bg-base py-12 px-4 md:px-8 lg:px-16 text-base transition-colors duration-500">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
          {title}
        </h1>
      </div>

      {/* Tabs */}
      <MenuTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      {/* Menu Grid */}
      <MenuGrid activeCategory={activeCategory} />

      {/* View More Button */}
      <div className="flex justify-center mt-12">
        <Link href={'/menu'} className="bg-white text-black px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 active:scale-95">
          {buttonText}
        </Link>
      </div>
    </div>
  );
};

export default MenuSection;
