import type React from "react"
import type { Metadata, Viewport } from "next"
import { Caveat, Archivo, Inter_Tight, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Archivo is a variable font with a width axis (62-125); the kinetic headings drive "wdth" from scroll velocity.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" })
const inter = Inter_Tight({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const hand = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jb", display: "swap" })

export const metadata: Metadata = {
  title: "Mohit Kumar · Backend + LLM engineer",
  description: "Mohit Kumar: B.Tech CSE at IIIT Dharwad and BS Data Science at IIT Madras. Python backends, retrieval and LLM features.",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = { themeColor: "#E8452C" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${inter.variable} ${mono.variable} ${hand.variable}`}>
      <body className="font-sans antialiased">
        {/* die-cut sticker outline: dilate the alpha, paint it white, put the artwork on top, add a soft shadow */}
        <svg aria-hidden="true" focusable="false" width="0" height="0" className="pointer-events-none absolute">
          <defs>
            <filter id="die-cut" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
              <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="grow" />
              <feGaussianBlur in="grow" stdDeviation="0.6" result="soft" />
              <feFlood floodColor="#ffffff" result="white" />
              <feComposite in="white" in2="soft" operator="in" result="edge" />
              <feGaussianBlur in="grow" stdDeviation="9" result="blur" />
              <feOffset in="blur" dx="0" dy="12" result="drop" />
              <feFlood floodColor="#000000" floodOpacity="0.28" result="blk" />
              <feComposite in="blk" in2="drop" operator="in" result="shadow" />
              <feMerge>
                <feMergeNode in="shadow" />
                <feMergeNode in="edge" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="duo-tomato" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0.33 0.5 0.17 0 0  0.33 0.5 0.17 0 0  0.33 0.5 0.17 0 0  0 0 0 1 0" />
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0.28 0.91 1" />
                <feFuncG type="table" tableValues="0.04 0.27 0.78" />
                <feFuncB type="table" tableValues="0.02 0.17 0.66" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
