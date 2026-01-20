"use client";

import Image from "next/image";
import React from "react";
import { Check, Award, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteConfig } from '@/src/context/SiteConfigContext';

const WhyChooseUs = () => {
  const { siteConfig, isLoaded } = useSiteConfig();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  if (!isLoaded) return null;

  const { title, subtitle, items, contentParagraph1, contentParagraph2, checkItems: configCheckItems, image } = siteConfig.whyChooseUs;

  const icons = [
    <Award key="award" className="w-6 h-6" />,
    <Clock key="clock" className="w-6 h-6" />,
    <Users key="users" className="w-6 h-6" />
  ];

  return (
    <div className="bg-bg-muted py-16 md:py-24 text-base overflow-hidden transition-colors duration-500">
      {/* Header Section */}
      <motion.div
        className="w-[90%] md:w-[70%] lg:w-[50%] mx-auto text-center mb-12 md:mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={itemVariants}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
          {title}
        </h2>
        <p className="text-text-muted text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="w-[90%] lg:w-[80%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            className="space-y-6 order-2 lg:order-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
          >
            <div className="space-y-4">
              <p className="text-text-muted text-base md:text-lg leading-relaxed">
                {contentParagraph1}
              </p>
              <p className="text-text-muted text-base md:text-lg leading-relaxed">
                {contentParagraph2}
              </p>
            </div>

            {/* Feature Cards */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {items.map((feature, index) => (
                <motion.div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 
                           transition-all duration-300 hover:bg-white/10 hover:border-white/20 
                           hover:shadow-xl cursor-pointer"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="text-white mb-3"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                  >
                    {icons[index % icons.length]}
                  </motion.div>
                  <h3 className="text-white font-semibold mb-2 text-sm md:text-base">
                    {feature.title}
                  </h3>
                  <p className="text-text-muted text-xs md:text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* Check List */}
            <motion.div
              className="space-y-3 pt-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {configCheckItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 group"
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    className="bg-white/10 p-1.5 rounded-full group-hover:bg-white/20 transition-colors duration-300"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="text-gray-300 text-sm md:text-base">
                    {item}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div
            className="order-1 lg:order-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
          >
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              
              <div className="relative">
                <Image
                  src={image || "/burger.png"}
                  alt="Delicious Food"
                  width={600}
                  height={600}
                  className="w-full h-auto object-contain drop-shadow-2xl hover:rotate-3 transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;