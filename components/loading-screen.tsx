"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + Math.random() * 20, 100))
    }, 150)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-[#030303] z-[10000] flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center"
      >
        <div className="relative w-32 h-32">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-violet-500 border-r-teal-400"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="absolute inset-3 rounded-full border border-white/10"
          />

          {/* Percentage */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xl font-mono text-white">{Math.floor(progress)}%</span>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-xs tracking-[0.25em] text-zinc-500 font-mono"
        >
          LOADING
        </motion.p>

        {/* Progress bar */}
        <div className="mt-5 w-40 h-px bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-teal-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>

        {/* Branding */}
        <div className="mt-10 text-center">
          <p className="text-xs text-zinc-600 font-mono">MOHIT KUMAR</p>
        </div>
      </motion.div>
    </div>
  )
}
