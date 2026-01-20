'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen w-full bg-[#111111] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/10 blur-[100px] rounded-full" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <motion.div
           initial={{ rotate: -10 }}
           animate={{ rotate: 10 }}
           transition={{ 
             duration: 2, 
             repeat: Infinity, 
             repeatType: "reverse", 
             ease: "easeInOut" 
           }}
           className="mb-8 inline-block"
        >
          <div className="text-9xl font-bold text-primary drop-shadow-2xl opacity-90">
            404
          </div>
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Oops! Page Not Found
        </h1>
        
        <p className="text-gray-400 text-lg mb-8 max-w-md mx-auto">
          It look like the delicious treat you were looking for isn&apos;t on the menu anymore (or never was!).
        </p>

        <Link href="/">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-semibold transition-colors hover:bg-gray-200"
          >
            <Home size={20} />
            Back to Home
          </motion.div>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
