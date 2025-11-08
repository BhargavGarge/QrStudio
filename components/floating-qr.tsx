"use client"

import { motion } from "framer-motion"

export const FloatingQR = () => {
  return (
    <motion.div
      className="w-full h-full flex items-center justify-center"
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      <div className="relative">
        <div className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-2xl opacity-20 blur-xl absolute inset-0" />
        <svg className="w-32 h-32 relative" viewBox="0 0 100 100" fill="none">
          <rect x="10" y="10" width="35" height="35" fill="currentColor" className="text-primary" />
          <rect x="55" y="10" width="35" height="35" fill="currentColor" className="text-accent" />
          <rect x="10" y="55" width="35" height="35" fill="currentColor" className="text-accent" />
          <rect x="55" y="55" width="15" height="15" fill="currentColor" className="text-primary" />
          <rect x="75" y="55" width="15" height="15" fill="currentColor" className="text-primary" />
          <rect x="55" y="75" width="15" height="15" fill="currentColor" className="text-accent" />
          <rect x="75" y="75" width="15" height="15" fill="currentColor" className="text-accent" />
        </svg>
      </div>
    </motion.div>
  )
}
