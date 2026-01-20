"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteConfig } from "@/src/context/SiteConfigContext";
import { Fugaz_One } from "next/font/google";

const fugaz = Fugaz_One({
  subsets: ["latin"],
  weight: "400",
});

const SplashScreen = ({ onComplete }) => {
  const { siteConfig, isLoaded } = useSiteConfig();
  
  useEffect(() => {
    // Timer to trigger the exit animation
    const timer = setTimeout(() => {
      onComplete();
    }, 3500); // Display for ~3.5 seconds

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isLoaded) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-base flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="relative flex flex-col items-center">
        {/* Animated Background Glow */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"
        />

        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{
            duration: 1.2,
            type: "spring",
            stiffness: 100,
            damping: 20,
          }}
          className="mb-8 relative"
        >
          {siteConfig.brand?.logo ? (
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary/30 p-2 shadow-2xl shadow-primary/20 bg-black/40 backdrop-blur-sm flex items-center justify-center">
               <img 
                 src={siteConfig.brand.logo} 
                 alt="Logo" 
                 className="w-full h-full object-contain drop-shadow-lg"
               />
            </div>
          ) : (
             <div className="w-32 h-32 bg-primary rounded-full flex items-center justify-center">
                <span className={`text-4xl text-white ${fugaz.className}`}>
                   {siteConfig.brand?.name?.charAt(0) || "M"}
                </span>
             </div>
          )}
        </motion.div>

        {/* Brand Name Animation */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider text-center px-4 ${fugaz.className}`}
        >
          <span className="text-primary">
            {siteConfig.brand?.name?.split(" ")[0]}
          </span>
          {" "}
          <span className="text-white">
            {siteConfig.brand?.name?.split(" ").slice(1).join(" ")}
          </span>
        </motion.h1>

        {/* Slogan/Loading Text Animation */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-text-muted text-lg md:text-xl tracking-widest uppercase font-light"
        >
          {siteConfig.hero?.title || "Welcome..."}
        </motion.p>
        
        {/* Loading Bar */}
        <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "200px" }}
            transition={{ delay: 0.2, duration: 2.5, ease: "easeInOut" }}
            className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mt-8 rounded-full"
        />
      </div>
    </motion.div>
  );
};

export default SplashScreen;
