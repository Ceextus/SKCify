'use client';

import React from 'react';
import { motion } from 'framer-motion';

const Loading = () => {
  return (
    <div className="fixed inset-0 bg-[#111111] z-50 flex flex-col items-center justify-center">
      <div className="relative">
        {/* Spinner Circles */}
        <motion.div
           animate={{ rotate: 360 }}
           transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
           className="w-20 h-20 rounded-full border-4 border-t-primary border-r-transparent border-b-gray-800 border-l-gray-800"
        />
        <motion.div
           animate={{ rotate: -360 }}
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
           className="absolute inset-2 w-16 h-16 rounded-full border-4 border-t-transparent border-r-white border-b-transparent border-l-transparent m-auto"
        />
      </div>
      
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="text-white mt-6 font-medium tracking-widest text-lg"
      >
        LOADING...
      </motion.h2>
    </div>
  );
};

export default Loading;
