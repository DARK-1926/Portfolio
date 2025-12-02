"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { Canvas } from "@react-three/fiber"
import { CustomCursor } from "@/components/custom-cursor"
import { Scene3D } from "@/components/scene-3d"
import { HeroSection } from "@/components/hero-section"
import { WorkSection } from "@/components/work-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ExperienceSection } from "@/components/experience-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"
import { LoadingScreen } from "@/components/loading-screen"
import { HolographicOverlay } from "@/components/holographic-overlay"

export default function Portfolio() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hoveredElement, setHoveredElement] = useState<HTMLElement | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY
          const docHeight = document.documentElement.scrollHeight - window.innerHeight
          const progress = Math.min(scrollTop / docHeight, 1)
          setScrollProgress(progress)

          const sections = document.querySelectorAll("section")
          sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect()
            if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
              setActiveSection(index)
            }
          })
          ticking = false
        })
        ticking = true
      }
    }

    let mouseTicking = false
    const handleMouseMove = (e: MouseEvent) => {
      if (!mouseTicking) {
        requestAnimationFrame(() => {
          setMousePosition({ x: e.clientX, y: e.clientY })
          mouseTicking = false
        })
        mouseTicking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const handleHover = useCallback((el: HTMLElement | null) => {
    setHoveredElement(el)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div ref={containerRef} className="relative bg-[#030303] min-h-screen">
      {/* Film Grain Overlay */}
      <div className="film-grain" />

      {/* Holographic UI Overlay */}
      <HolographicOverlay scrollProgress={scrollProgress} activeSection={activeSection} />

      {/* Custom Cursor */}
      <CustomCursor mousePosition={mousePosition} hoveredElement={hoveredElement} />

      <div className="fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
          }}
          dpr={1}
          performance={{ min: 0.5 }}
        >
          <Scene3D mousePosition={mousePosition} scrollProgress={scrollProgress} />
        </Canvas>
      </div>

      {/* Content Sections */}
      <div className="relative z-10">
        <HeroSection setHoveredElement={handleHover} />
        <WorkSection setHoveredElement={handleHover} />
        <SkillsSection setHoveredElement={handleHover} />
        <ExperienceSection setHoveredElement={handleHover} />
        <AboutSection setHoveredElement={handleHover} />
        <ContactSection setHoveredElement={handleHover} />
      </div>

      {/* Navigation */}
      <Navigation setHoveredElement={handleHover} activeSection={activeSection} />
    </div>
  )
}
