"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface HolographicOverlayProps {
  scrollProgress: number
  activeSection: number
}

export function HolographicOverlay({ scrollProgress, activeSection }: HolographicOverlayProps) {
  const [time, setTime] = useState("00:00:00")
  const sectionNames = ["HOME", "PROJECTS", "SKILLS", "EXPERIENCE", "ABOUT", "CONTACT"]

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      setTime(now.toLocaleTimeString("en-US", { hour12: false }))
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {/* Top Left - System Info */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.5 }}
        className="absolute top-6 left-6 text-[10px] font-mono text-muted-foreground/40 space-y-1"
      >
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6] animate-pulse" />
          <span>SYS.ONLINE</span>
        </div>
        <p>TIME: {time}</p>
        <p>SECTION: {sectionNames[activeSection]}</p>
        <p>SCROLL: {Math.round(scrollProgress * 100)}%</p>
      </motion.div>

      {/* Left Side - Progress Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden md:block"
      >
        <div className="h-40 w-px bg-white/10 relative">
          <motion.div
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-violet-500 to-teal-400"
            style={{ height: `${scrollProgress * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </motion.div>

      {/* Right Side - Section Indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2.5"
      >
        {sectionNames.map((name, i) => (
          <div key={name} className="flex items-center gap-2 justify-end">
            <span
              className={`text-[9px] font-mono transition-colors duration-500 ${
                activeSection === i ? "text-violet-400" : "text-zinc-700"
              }`}
            >
              {name}
            </span>
            <div
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                activeSection === i ? "bg-violet-500 scale-110" : "bg-white/15"
              }`}
            />
          </div>
        ))}
      </motion.div>

      {/* Bottom Left - Coordinates */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4.4 }}
        className="absolute bottom-6 left-6 text-[10px] font-mono text-muted-foreground/40"
      >
        <p>LOC: DHARWAD, IN</p>
        <p>LAT: 15.4589° N</p>
        <p>LONG: 75.0078° E</p>
      </motion.div>

      {/* Corner Brackets */}
      <div className="absolute top-4 left-4 w-6 h-6 border-l border-t border-white/[0.06]" />
      <div className="absolute top-4 right-4 w-6 h-6 border-r border-t border-white/[0.06]" />
      <div className="absolute bottom-4 left-4 w-6 h-6 border-l border-b border-white/[0.06]" />
      <div className="absolute bottom-4 right-4 w-6 h-6 border-r border-b border-white/[0.06]" />
    </div>
  )
}
