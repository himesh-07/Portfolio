'use client'

import React from 'react'
import { motion } from 'framer-motion'

/**
 * AnimatedButton Component
 */
export default function AnimatedButton({ 
  children, 
  className = "", 
  onClick,
  ...props 
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      
      // We use a template literal to combine default styles with your custom ones
      className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${className}`}
      
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  )
}