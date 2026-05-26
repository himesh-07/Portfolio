import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GeometricPreloader = ({ isLoading }) => {
  // Animation variants for the floating and glowing effect
  const shapeVariants = {
    animate: (i) => ({
      y: [0, -15, 0],
      opacity: [0.3, 1, 0.3],
      filter: [
        "blur(0px) drop-shadow(0px 0px 0px rgba(255,255,255,0))",
        "blur(1px) drop-shadow(0px 0px 25px rgba(255,255,255,0.6))",
        "blur(0px) drop-shadow(0px 0px 0px rgba(255,255,255,0))"
      ],
      transition: {
        duration: 3, // Slower duration for extra smoothness
        repeat: Infinity,
        delay: i * 0.4,
        ease: "easeInOut"
      }
    })
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
         exit={{ 
  opacity: 0,
  transition: { 
    duration: 2,
    ease: "easeInOut"
  } 
        }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black"
        >
         


          <motion.p
  initial={{ opacity: 0 }}
  animate={{ opacity: [0, 1, 0] }}
  transition={{ duration: 2 }}
  className="
    text-white
    font-mono
    uppercase
    tracking-[0.5em]
    text-2xl md:text-4xl
    text-center
    flex
    items-center
    justify-center
  "
>
  Created by Himesh Thakur ❤️
</motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GeometricPreloader;