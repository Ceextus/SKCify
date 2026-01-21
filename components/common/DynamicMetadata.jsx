"use client";

import { useEffect } from "react";
import { useSiteConfig } from "@/src/context/SiteConfigContext";

const DynamicMetadata = () => {
  const { isLoaded, siteConfig } = useSiteConfig();

  useEffect(() => {
    if (isLoaded && siteConfig) {
      const { brand } = siteConfig;

      // Update Title
      if (brand?.name) {
        document.title = brand.name;
      }

      // Update Favicon
      if (brand?.logo) {
        const link = document.querySelector("link[rel~='icon']");
        if (!link) {
          const newLink = document.createElement("link");
          newLink.rel = "icon";
          newLink.href = brand.logo;
          document.head.appendChild(newLink);
        } else {
          link.href = brand.logo;
        }
      }
    }
  }, [isLoaded, siteConfig]);

  return null;
};

export default DynamicMetadata;
