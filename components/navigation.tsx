"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface NavigationProps {
  setHoveredElement: (el: HTMLElement | null) => void
  activeSection: number
}

const navItems = [
  { label: "Home", href: "#", index: 0 },
  { label: "Projects", href: "#work", index: 1 },
  { label: "Skills", href: "#skills", index: 2 },
  { label: "Experience", href: "#experience", index: 3 },
  { label: "About", href: "#about", index: 4 },
  { label: "Contact", href: "#contact", index: 5 },
]

export function Navigation({ setHoveredElement, activeSection }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Main Navigation Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full backdrop-blur-md border transition-all duration-500 ${
          isScrolled ? "bg-white/10 border-white/20" : "bg-white/5 border-white/10"
        }`}
        onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
        onMouseLeave={() => setHoveredElement(null)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="flex items-center gap-3">
          <motion.div animate={{ rotate: isOpen ? 45 : 0 }} className="w-4 h-4 relative">
            <span className="absolute inset-x-0 top-1/2 h-0.5 bg-white transform -translate-y-1" />
            <span className="absolute inset-x-0 top-1/2 h-0.5 bg-white transform translate-y-1" />
          </motion.div>
          <span className="text-white text-xs tracking-[0.2em] uppercase font-mono">{isOpen ? "Close" : "Menu"}</span>
        </div>
      </motion.button>

      {/* Full Screen Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#030303]/95 backdrop-blur-xl flex items-center justify-center"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#7c3aed]/10 blur-3xl" />
              <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#14b8a6]/10 blur-3xl" />
            </div>

            <nav className="relative z-10">
              <ul className="space-y-6 text-center">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-4xl md:text-6xl font-bold transition-all duration-300 hover:text-[#7c3aed] ${
                        activeSection === item.index ? "text-[#7c3aed]" : "text-white"
                      }`}
                      onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                      onMouseLeave={() => setHoveredElement(null)}
                    >
                      <span className="text-xs font-mono text-muted-foreground mr-4">0{i + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* Corner info */}
            <div className="absolute bottom-8 left-8 text-xs font-mono text-muted-foreground">
              <p>MOHIT KUMAR</p>
              <p>PORTFOLIO 2025</p>
            </div>
            <div className="absolute bottom-8 right-8 text-xs font-mono text-muted-foreground text-right">
              <p>DHARWAD, INDIA</p>
              <p>AVAILABLE FOR WORK</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick nav dots - visible when scrolled */}
      <AnimatePresence>
        {isScrolled && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-3"
          >
            {navItems.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex items-center gap-2 justify-end"
                onMouseEnter={(e) => setHoveredElement(e.currentTarget)}
                onMouseLeave={() => setHoveredElement(null)}
              >
                <span className="text-[8px] font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.label.toUpperCase()}
                </span>
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeSection === item.index ? "bg-[#7c3aed] scale-125" : "bg-white/20 group-hover:bg-white/50"
                  }`}
                />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
