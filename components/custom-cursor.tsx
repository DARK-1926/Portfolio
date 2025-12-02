"use client"

import { useEffect, useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"

interface CustomCursorProps {
  mousePosition: { x: number; y: number }
  hoveredElement: HTMLElement | null
}

export function CustomCursor({ mousePosition, hoveredElement }: CustomCursorProps) {
  const dotX = useMotionValue(0)
  const dotY = useMotionValue(0)
  const [cursorText, setCursorText] = useState("")
  const [isClicking, setIsClicking] = useState(false)

  const ringX = useSpring(0, { stiffness: 100, damping: 30, mass: 0.5 })
  const ringY = useSpring(0, { stiffness: 100, damping: 30, mass: 0.5 })
  const ringScale = useSpring(1, { stiffness: 150, damping: 25 })

  const isHovering = hoveredElement !== null

  useEffect(() => {
    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    return () => {
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
    }
  }, [])

  useEffect(() => {
    dotX.set(mousePosition.x)
    dotY.set(mousePosition.y)

    if (hoveredElement) {
      const rect = hoveredElement.getBoundingClientRect()
      ringX.set(rect.left + rect.width / 2)
      ringY.set(rect.top + rect.height / 2)
      ringScale.set(Math.max(rect.width, rect.height) / 40 + 1.5)
      setCursorText(hoveredElement.dataset.cursorText || "")
    } else {
      ringX.set(mousePosition.x)
      ringY.set(mousePosition.y)
      ringScale.set(isClicking ? 0.8 : 1)
      setCursorText("")
    }
  }, [mousePosition, hoveredElement, isClicking, dotX, dotY, ringX, ringY, ringScale])

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="w-3 h-3 rounded-full bg-white"
          style={{
            boxShadow: "0 0 12px rgba(255,255,255,0.8), 0 0 24px rgba(124, 58, 237, 0.4)",
          }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 w-12 h-12 pointer-events-none z-[9999]"
        style={{
          x: ringX,
          y: ringY,
          scale: ringScale,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <div
          className="absolute inset-0 rounded-full transition-all duration-300"
          style={{
            border: isHovering ? "2px solid rgba(124, 58, 237, 0.8)" : "1.5px solid rgba(255, 255, 255, 0.4)",
            boxShadow: isHovering
              ? "0 0 20px rgba(124, 58, 237, 0.3), inset 0 0 10px rgba(124, 58, 237, 0.1)"
              : "0 0 10px rgba(255, 255, 255, 0.1)",
          }}
        />

        {/* Cursor text */}
        {cursorText && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex items-center justify-center text-[8px] font-mono text-violet-400 font-medium"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  )
}
