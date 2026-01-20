"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Megaphone, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSiteConfig } from "@/src/context/SiteConfigContext";

const AnnouncementModal = ({ isOpen, onClose }) => {
  const { siteConfig } = useSiteConfig();
  const { announcement } = siteConfig;

  if (!isOpen || !announcement) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative bg-base w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <X size={20} />
            </button>

            {/* Image (Optional) */}
            {announcement.image && (
                <div className="h-48 md:h-56 w-full relative">
                    <img 
                        src={announcement.image} 
                        alt={announcement.title} 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-base to-transparent" />
                </div>
            )}

            {/* Content */}
            <div className={`p-8 ${!announcement.image ? 'pt-12 text-center' : ''}`}>
               {!announcement.image && (
                   <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                       <Megaphone size={32} />
                   </div>
               )}

              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                {announcement.title}
              </h2>
              <p className="text-text-muted mb-8 text-base md:text-lg leading-relaxed">
                {announcement.description}
              </p>

              {announcement.buttonText && (
                <Link
                  href={announcement.buttonLink || "/menu"}
                  onClick={onClose}
                  className="block w-full py-4 bg-primary text-white text-center font-bold rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                >
                  {announcement.buttonText} <ArrowRight size={20} />
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementModal;
