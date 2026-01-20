'use client'
import React, { useState } from 'react'
import PageHero from '@/components/common/PageHero'
import MenuTabs from '@/components/menu/MenuTabs'
import MenuGrid from '@/components/menu/MenuGrid'

const Page = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="bg-base min-h-screen pb-20 transition-colors duration-500">
      <PageHero useMenuHeroSettings={true} />
      
      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-20">
        <div className="bg-bg-muted backdrop-blur-md rounded-2xl shadow-2xl p-2 md:p-3 border border-white/5">
           <MenuTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        </div>
      </div>
      
      <MenuGrid activeCategory={activeCategory} />
    </div>
  )
}

export default Page
