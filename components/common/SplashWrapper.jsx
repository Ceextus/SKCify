"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import SplashScreen from "./SplashScreen";
import CookieConsent from "./CookieConsent";
import AnnouncementModal from "./AnnouncementModal";
import DynamicMetadata from "./DynamicMetadata";
import { useSiteConfig } from "@/src/context/SiteConfigContext";

const SplashWrapper = ({ children }) => {
  const [showSplash, setShowSplash] = useState(true);
  const [showAnnouncement, setShowAnnouncement] = useState(false);
  const { isLoaded, siteConfig } = useSiteConfig();
  const pathname = usePathname();

  useEffect(() => {
    // Only verify we are mounted
    if (typeof window !== "undefined") {
        // Optional: Check session storage if you want it only once per session
        // const hasSeenSplash = sessionStorage.getItem("hasSeenSplash");
        // if (hasSeenSplash) setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    // sessionStorage.setItem("hasSeenSplash", "true");
    
    // Check for announcement after splash
    if (siteConfig?.announcement?.isActive) {
        // Small delay for smooth transition
        setTimeout(() => setShowAnnouncement(true), 500);
    }
  };

  const handleCloseAnnouncement = () => {
      setShowAnnouncement(false);
  };

  const isHomePage = pathname === "/";
  const isMenuPage = pathname === "/menu";
  const shouldShowSplash = showSplash && (isHomePage || isMenuPage);

  return (
    <>
      <DynamicMetadata />
      <AnimatePresence mode="wait">
        {shouldShowSplash && (
          <SplashScreen key="splash" onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>
      
      {/* 
        We hide children while splash is visible on home page to create the blocking effect
      */}
      <div className={`transition-opacity duration-1000 ${shouldShowSplash ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
        {children}
      </div>

      {/* Cookie Consent Banner */}
      <CookieConsent />
      
      {/* Announcement Modal */}
      <AnnouncementModal isOpen={showAnnouncement} onClose={handleCloseAnnouncement} />
    </>
  );
};

export default SplashWrapper;
