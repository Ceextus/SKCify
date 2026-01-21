"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { db } from "@/src/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const SiteConfigContext = createContext();

const defaultConfig = {
  brand: {
    name: "MeezTreats",
    logo: "/logo.png",
  },
  hero: {
    title: "Welcome! We Made Delicious Food for You",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt assumenda, sint dolore beatae a vitae veritatis soluta aperiam quis.",
    buttonText: "Order Online",
    backgroundImage: "/Background.png",
  },
  menuHero: {
    title: "Our Menu",
    subtitle: "Explore our delicious range of dishes",
  },
  contact: {
    email: "",
    phone: "",
    address: "",
  },
  location: {
    title: "Our Restaurants. Where to Find Us?",
    subtitle:
      "Want to have a superb meal in an exceptional setting with family, friends or work colleagues, here are the addresses of our restaurants.",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12608.40679824647!2d175.275529!3d-37.7876807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d6d1872df2929e5%3A0xc6adcb5d48722a4!2sSeddon%20Park!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
    buttonText: "Find The Nearest Cheffest",
  },
  stats: {
    title: "We believe in making quality food",
    items: [
      { id: 1, value: "500+", label: "Dishes Served" },
      { id: 2, value: "120+", label: "Positive Reviews" },
      { id: 3, value: "50+", label: "Regular Customers" },
      { id: 4, value: "10+", label: "Years of Experience" },
    ],
  },
  menuSection: {
    title: "Our Best & Delicious Menu",
    buttonText: "View More",
  },
  whyChooseUs: {
    title: "Why We are the Best Food Maker",
    subtitle:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, nihil? Error, cumque.",
    image: "/burger.png",
    items: [
      {
        title: "Premium Quality",
        description:
          "We use only the finest ingredients to craft exceptional dishes",
      },
      {
        title: "Fast Service",
        description:
          "Quick preparation without compromising on taste or quality",
      },
      {
        title: "Expert Chefs",
        description: "Experienced culinary team dedicated to perfection",
      },
    ],
    contentParagraph1:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore placeat omnis est numquam, quas ipsa quae possimus nihil quod accusantium similique doloremque, doloribus repellat. Ipsam eveniet quae consequuntur, ut ea doloribus adipisci officia pariatur nam.",
    contentParagraph2:
      "Reprehenderit sapiente, vitae quibusdam! Facere doloribus maxime, rem perspiciatis doloremque dolorem tenetur pariatur adipisci aliquam, nemo sunt ipsa rerum praesentium.",
    checkItems: [
      "100% Fresh Ingredients",
      "Expertly Crafted Recipes",
      "Award-Winning Taste",
    ],
  },
  newsletter: {
    title: "For more Support",
    placeholder: "Enter Email",
    buttonText: "Subscribe Now",
    backgroundImage:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
  },
  testimonials: {
    title: "What Our Clients Are Saying",
    items: [
      {
        name: "Michal Gun",
        title: "Head of Sales at Tsbla",
        rating: 5,
        text: "There are many variationof passages of Lorem Ipsum ava but the majority if you are going to use a passage of Lorem Ipsum, you need tasure there isn't anything embarrassinhidden in believeable.",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      },
      {
        name: "Aleena White",
        title: "Accountant of Ozone",
        rating: 5,
        text: "There are many variationof passages of Lorem Ipsum ava but the majority if you are going to use a passage of Lorem Ipsum, you need tasure there isn't anything embarrassinhidden in believeable.",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      },
      {
        name: "Cries Lee",
        title: "CEO of Montes",
        rating: 5,
        text: "There are many variationof passages of Lorem Ipsum ava but the majority if you are going to use a passage of Lorem Ipsum, you need tasure there isn't anything embarrassinhidden in believeable.",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      },
    ],
  },
  navItems: [
    { name: "Welcome", link: "/" },
    { name: "Our Menu", link: "/menu" },
    { name: "Franchise", link: "/franchise" },
    { name: "Contact", link: "/contact" },
  ],
  footer: {
    productsTitle: "Our Products",
    productLinks: [
      { name: "Our menus", link: "/menu" },
      { name: "Our burgers", link: "/menu" },
      { name: "Our times sides", link: "/menu" },
      { name: "Our naandwiches", link: "/menu" },
    ],
    legalTitle: "Legal Information",
    legalLinks: [
      { name: "Legal Notice", link: "#" },
      { name: "Privacy Policy", link: "#" },
    ],
    contactTitle: "Contact Us",
    acceptTitle: "We Accept",
  },
  announcement: {
    isActive: false,
    title: "Special Offer!",
    description: "Check out our latest deals and offers.",
    image: "",
    buttonText: "See Menu",
    buttonLink: "/menu",
  },
  theme: {
    primaryColor: "#f97316",
    secondaryColor: "#111111",
    backgroundColor: "#000000",
    textColor: "#ffffff",
  },
  // Menu Management
  menuCategories: ["All", "Burgers", "Pizza", "Desserts", "Drinks"],
  menuItems: [
    {
      id: 1,
      image: "/food1.png",
      title: "Naan Burger",
      description:
        "Delicious naan burger with special sauce and fresh vegetables.",
      price: "1.85",
      category: "Burgers",
    },
    {
      id: 2,
      image: "/food2.png",
      title: "Butter Chicken Taco",
      description: "Fusion taco with butter chicken filling and tangy sauce.",
      price: "1.15",
      category: "Pizza",
    },
    {
      id: 3,
      image: "/food3.png",
      title: "Chicken Burger",
      description:
        "Classic chicken burger with crispy patty and fresh toppings.",
      price: "2.00",
      category: "Burgers",
    },
    {
      id: 4,
      image: "/food3.png",
      title: "Cheese Chicken Naan",
      description: "Cheese-loaded naan with seasoned chicken and herbs.",
      price: "2.50",
      category: "Burgers",
    },
    {
      id: 5,
      image: "/food2.png",
      title: "3 Layer Burger",
      description: "Triple-stacked burger with three juicy patties.",
      price: "4.99",
      category: "Burgers",
    },
    {
      id: 6,
      image: "/food2.png",
      title: "Sandwich",
      description: "Fresh sandwich with premium ingredients.",
      price: "2.80",
      category: "Burgers",
    },
  ],
};

// Deep merge helper
const deepMerge = (target, source) => {
  const result = { ...target };
  for (const key in source) {
    if (
      source[key] &&
      typeof source[key] === "object" &&
      !Array.isArray(source[key])
    ) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
};

// Firestore document reference
const CONFIG_DOC_ID = "siteConfig";
const CONFIG_COLLECTION = "settings";

export const SiteConfigProvider = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState(defaultConfig);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Load config from Firestore (with localStorage fallback)
  useEffect(() => {
    const loadConfig = async () => {
      try {
        // Try to load from Firestore first
        const docRef = doc(db, CONFIG_COLLECTION, CONFIG_DOC_ID);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const savedConfig = docSnap.data();
          // Merge with defaults to ensure all fields exist
          const merged = deepMerge(defaultConfig, savedConfig);
          if (savedConfig.menuCategories)
            merged.menuCategories = savedConfig.menuCategories;
          if (savedConfig.menuItems) merged.menuItems = savedConfig.menuItems;
          setSiteConfig(merged);
          console.log("Config loaded from Firestore");
        } else {
          // No config in Firestore, try localStorage as fallback
          const localConfig = localStorage.getItem("siteConfig");
          if (localConfig) {
            try {
              const parsed = JSON.parse(localConfig);
              const merged = deepMerge(defaultConfig, parsed);
              if (parsed.menuCategories) merged.menuCategories = parsed.menuCategories;
              if (parsed.menuItems) merged.menuItems = parsed.menuItems;
              setSiteConfig(merged);
              console.log("Config loaded from localStorage (Firestore empty)");
            } catch (e) {
              console.error("Failed to parse localStorage config", e);
            }
          }
        }
      } catch (error) {
        console.error("Failed to load config from Firestore:", error);
        // Fallback to localStorage if Firestore fails
        const localConfig = localStorage.getItem("siteConfig");
        if (localConfig) {
          try {
            const parsed = JSON.parse(localConfig);
            const merged = deepMerge(defaultConfig, parsed);
            if (parsed.menuCategories) merged.menuCategories = parsed.menuCategories;
            if (parsed.menuItems) merged.menuItems = parsed.menuItems;
            setSiteConfig(merged);
            console.log("Config loaded from localStorage (Firestore failed)");
          } catch (e) {
            console.error("Failed to parse localStorage config", e);
          }
        }
      }

      // Check auth state from localStorage (session-based)
      try {
        const auth = localStorage.getItem("admin_authenticated");
        if (auth === "true") {
          setIsAuthenticated(true);
        }
      } catch (e) {
        console.error("Failed to check auth state", e);
      }

      setIsLoaded(true);
    };

    loadConfig();
  }, []);

  // Save config to Firestore (with localStorage backup)
  const saveToFirestore = useCallback(async (config) => {
    setIsSaving(true);
    // Always save to localStorage as backup
    try {
      localStorage.setItem("siteConfig", JSON.stringify(config));
    } catch (e) {
      console.error("Failed to save to localStorage", e);
    }
    
    // Try to save to Firestore
    try {
      const docRef = doc(db, CONFIG_COLLECTION, CONFIG_DOC_ID);
      await setDoc(docRef, config);
      console.log("Config saved to Firestore");
    } catch (error) {
      console.error("Failed to save config to Firestore:", error);
      // Don't throw - localStorage backup is already saved
    } finally {
      setIsSaving(false);
    }
  }, []);

  const login = (password) => {
    // Simple client-side password check
    const correctPassword = siteConfig.adminPassword || "admin123";
    if (password === correctPassword) {
      setIsAuthenticated(true);
      localStorage.setItem("admin_authenticated", "true");
      return { success: true };
    }
    return { success: false, message: "Incorrect password" };
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("admin_authenticated");
  };

  // Apply theme colors as CSS variables
  useEffect(() => {
    if (isLoaded && siteConfig.theme) {
      const root = document.documentElement;
      root.style.setProperty("--primary-color", siteConfig.theme.primaryColor);
      root.style.setProperty(
        "--secondary-color",
        siteConfig.theme.secondaryColor,
      );
      root.style.setProperty(
        "--bg-color",
        siteConfig.theme.backgroundColor || "#000000",
      );
      root.style.setProperty(
        "--text-color",
        siteConfig.theme.textColor || "#ffffff",
      );

      // Calculate muted versions (using opacity for simplicity in CSS variables)
      root.style.setProperty(
        "--bg-muted",
        `${siteConfig.theme.backgroundColor}cc` || "#111111",
      ); // 80% opacity
      root.style.setProperty(
        "--text-muted",
        `${siteConfig.theme.textColor}99` || "#a1a1aa",
      ); // 60% opacity
    }
  }, [isLoaded, siteConfig.theme]);

  const updateConfig = async (newConfig) => {
    const updated = { ...siteConfig, ...newConfig };
    setSiteConfig(updated);
    await saveToFirestore(updated);
  };

  const updateSection = async (section, data) => {
    const updated = {
      ...siteConfig,
      [section]: Array.isArray(data)
        ? data
        : { ...siteConfig[section], ...data },
    };
    setSiteConfig(updated);
    await saveToFirestore(updated);
  };

  // Menu specific functions
  const addMenuItem = async (item) => {
    const newItem = { ...item, id: Date.now() };
    const updated = {
      ...siteConfig,
      menuItems: [...siteConfig.menuItems, newItem],
    };
    setSiteConfig(updated);
    await saveToFirestore(updated);
  };

  const updateMenuItem = async (id, data) => {
    const updated = {
      ...siteConfig,
      menuItems: siteConfig.menuItems.map((item) =>
        item.id === id ? { ...item, ...data } : item,
      ),
    };
    setSiteConfig(updated);
    await saveToFirestore(updated);
  };

  const deleteMenuItem = async (id) => {
    const updated = {
      ...siteConfig,
      menuItems: siteConfig.menuItems.filter((item) => item.id !== id),
    };
    setSiteConfig(updated);
    await saveToFirestore(updated);
  };

  const addCategory = async (category) => {
    if (!siteConfig.menuCategories.includes(category)) {
      const updated = {
        ...siteConfig,
        menuCategories: [...siteConfig.menuCategories, category],
      };
      setSiteConfig(updated);
      await saveToFirestore(updated);
    }
  };

  const deleteCategory = async (category) => {
    if (category !== "All") {
      const updated = {
        ...siteConfig,
        menuCategories: siteConfig.menuCategories.filter((c) => c !== category),
        menuItems: siteConfig.menuItems.filter(
          (item) => item.category !== category,
        ),
      };
      setSiteConfig(updated);
      await saveToFirestore(updated);
    }
  };

  // Reset config (clear Firestore and reload defaults)
  const resetConfig = async () => {
    setSiteConfig(defaultConfig);
    await saveToFirestore(defaultConfig);
  };

  return (
    <SiteConfigContext.Provider
      value={{
        siteConfig,
        updateConfig,
        updateSection,
        isLoaded,
        isAuthenticated,
        isSaving,
        login,
        logout,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        addCategory,
        deleteCategory,
        resetConfig,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
};

export const useSiteConfig = () => {
  const context = useContext(SiteConfigContext);
  if (!context) {
    throw new Error("useSiteConfig must be used within a SiteConfigProvider");
  }
  return context;
};
