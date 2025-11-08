"use client"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export const BackgroundBeams = ({ className }: { className?: string }) => {
  const beams = [
    { top: "20%", left: "10%", delay: 0, duration: 7 },
    { top: "40%", left: "25%", delay: 0.2, duration: 6 },
    { top: "60%", left: "15%", delay: 0.4, duration: 8 },
    { top: "30%", right: "20%", delay: 0.6, duration: 7 },
    { top: "50%", right: "10%", delay: 0.8, duration: 6 },
    { top: "70%", right: "30%", delay: 1, duration: 8 },
  ]

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {beams.map((beam, idx) => (
        <motion.div
          key={idx}
          className="absolute w-px h-32 bg-gradient-to-b from-transparent via-primary/40 to-transparent"
          style={{
            top: beam.top,
            left: beam.left,
            right: beam.right,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: beam.duration,
            repeat: Number.POSITIVE_INFINITY,
            delay: beam.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}
