"use client";
import Image from "next/image";
import React, { useState } from "react";
import { Search, ShoppingCart, Menu, X } from "lucide-react";

import { useSiteConfig } from "@/src/context/SiteConfigContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { siteConfig, isLoaded } = useSiteConfig();

  const navItems = isLoaded && siteConfig.navItems ? siteConfig.navItems : [
    { name: "Welcome", link: "/" },
    { name: "Our Menu", link: "/menu" },
    { name: "Franchise", link: "/franchise" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <div className="bg-base/95 backdrop-blur-xl text-text-base fixed w-full z-50 transition-all duration-500 border-b border-white/5 top-0 left-0">
      <div className="w-[90%] lg:w-[80%] mx-auto flex justify-between items-center py-4">
        {/* Desktop Navigation */}
        <ul className="hidden lg:flex gap-6">
          {navItems.map((item) => (
            <li key={item.name} className="relative group">
              <a
                href={item.link}
                className="text-sm font-medium transition-all duration-300 hover:text-primary"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden z-50 transition-transform duration-300 hover:scale-110"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Logo */}
        {isLoaded && (
            <div className="w-16 md:w-18 transition-transform duration-300 hover:scale-105">
                <img src={siteConfig.brand.logo} alt="Logo" className="w-full h-auto object-contain" />
            </div>
        )}

        {/* Right Side Actions */}
        <div className="flex justify-center items-center gap-3 md:gap-4">
          <span className="transition-all duration-300 hover:scale-110 hover:text-primary cursor-pointer">
            <Search size={28} className="md:w-8 md:h-8" />
          </span>
          <span className="transition-all duration-300 hover:scale-110 hover:text-primary cursor-pointer">
            <ShoppingCart size={28} className="md:w-8 md:h-8" />
          </span>
          <button className="hidden md:block px-4 py-2 md:px-5 md:py-3 bg-primary text-white rounded-full font-medium transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-lg active:scale-95">
            Become a Member
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
          className={`lg:hidden fixed top-0 left-0 w-full mt-24 h-[50dvh] rounded-b-4xl bg-primary z-40 transition-all duration-500 ease-in-out ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navItems.map((item, index) => (
            <a
              key={item.name}
              href={item.link}
              className={`text-2xl font-medium transition-all duration-500 hover:text-primary hover:scale-110 ${
                isMenuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{
                transitionDelay: isMenuOpen ? `${index * 100}ms` : "0ms",
              }}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <button
            className="px-8 py-3 bg-white text-primary rounded-full font-medium transition-all duration-300 hover:opacity-90 hover:scale-105 hover:shadow-lg active:scale-95 mt-4"
            onClick={() => setIsMenuOpen(false)}
          >
            Become a Member
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
