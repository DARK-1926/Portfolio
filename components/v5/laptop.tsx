"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { useInView, useScroll, type MotionValue } from "framer-motion"
import { ptr, usePhone, useReduce } from "./kit"

/** Low-poly sticker-bombed laptop. Built from boxes; stickers are the project screenshots as textures. */

const STICKERS: { img: string; x: number; z: number; r: number; w: number; h: number }[] = [
  { img: "/work/aetheris.jpg", x: -0.95, z: 0.62, r: 0.12, w: 0.8, h: 0.56 },
  { img: "/work/jobmatch.jpg", x: 0.55, z: 0.5, r: -0.1, w: 0.76, h: 0.52 },
  { img: "/work/kerala.jpg", x: -0.15, z: 1.25, r: 0.06, w: 0.72, h: 0.5 },
  { img: "/work/rtos.jpg", x: 1.0, z: 1.4, r: 0.16, w: 0.62, h: 0.44 },
  { img: "/work/seance.jpg", x: -1.05, z: 1.6, r: -0.14, w: 0.58, h: 0.42 },
]
const DOTS = [
  { c: "#E8452C", x: 0.1, z: 0.28, s: 0.2 },
  { c: "#F5CF57", x: 1.2, z: 0.85, s: 0.22 },
  { c: "#11392C", x: -1.3, z: 1.05, s: 0.18 },
  { c: "#F3EEE4", x: 0.45, z: 1.78, s: 0.17 },
]

const Scene = dynamic(
  () =>
    Promise.all([import("@react-three/fiber"), import("@react-three/drei")]).then(([fiber, drei]) => {
      const { Canvas, useFrame } = fiber
      const { useTexture } = drei

      function Model({ open, still }: { open: MotionValue<number>; still: boolean }) {
        const group = useRef<import("three").Group>(null)
        const lid = useRef<import("three").Group>(null)
        const tex = useTexture(STICKERS.map((s) => s.img))
        const ang = useRef(still ? 1.75 : 0.05)
        useFrame((_, dt) => {
          if (!group.current || !lid.current) return
          const k = 1 - Math.pow(0.001, dt) // frame-rate independent damping
          const target = still ? 1.75 : 0.05 + open.get() * 1.8
          ang.current += (target - ang.current) * k
          lid.current.rotation.x = -ang.current
          if (!still) {
            group.current.rotation.y += ((ptr.x.get() * 0.75) - group.current.rotation.y) * k
            group.current.rotation.x += ((ptr.y.get() * 0.12) - group.current.rotation.x) * k
          }
        })
        return (
          <group ref={group} position={[0, -0.55, 0]} rotation={[0, still ? 0.35 : 0, 0]}>
            {/* base */}
            <mesh position={[0, 0.05, 0]}>
              <boxGeometry args={[3.2, 0.1, 2.2]} />
              <meshStandardMaterial color="#c8c8cd" roughness={0.45} metalness={0.5} />
            </mesh>
            {/* keyboard well, keys, trackpad */}
            <mesh position={[0, 0.101, -0.2]}>
              <boxGeometry args={[2.8, 0.01, 1.2]} />
              <meshStandardMaterial color="#232327" roughness={0.8} />
            </mesh>
            {Array.from({ length: 4 }, (_, r) =>
              Array.from({ length: 10 }, (_, c) => (
                <mesh key={`${r}-${c}`} position={[-1.24 + c * 0.275, 0.12, -0.62 + r * 0.26]}>
                  <boxGeometry args={[0.22, 0.03, 0.2]} />
                  <meshStandardMaterial color="#3a3a40" roughness={0.7} />
                </mesh>
              )),
            )}
            <mesh position={[0, 0.103, 0.72]}>
              <boxGeometry args={[1.0, 0.008, 0.62]} />
              <meshStandardMaterial color="#b4b4ba" roughness={0.4} metalness={0.4} />
            </mesh>
            {/* lid, hinged at the back edge */}
            <group ref={lid} position={[0, 0.1, -1.1]}>
              <mesh position={[0, 0.035, 1.1]}>
                <boxGeometry args={[3.2, 0.07, 2.2]} />
                <meshStandardMaterial color="#d4d4d9" roughness={0.4} metalness={0.55} />
              </mesh>
              {/* screen (inner face) */}
              <mesh position={[0, -0.002, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
                <planeGeometry args={[3.0, 2.0]} />
                <meshBasicMaterial color="#0f2a22" />
              </mesh>
              {/* stickers on the outer face */}
              {STICKERS.map((s, i) => (
                <group key={s.img} position={[s.x, 0.074 + i * 0.0006, s.z]} rotation={[-Math.PI / 2, 0, Math.PI + s.r]}>
                  <mesh>
                    <planeGeometry args={[s.w + 0.08, s.h + 0.08]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.6} />
                  </mesh>
                  <mesh position={[0, 0, 0.002]}>
                    <planeGeometry args={[s.w, s.h]} />
                    <meshStandardMaterial map={tex[i]} roughness={0.55} />
                  </mesh>
                </group>
              ))}
              {DOTS.map((d, i) => (
                <group key={i} position={[d.x, 0.076 + i * 0.0006, d.z]} rotation={[-Math.PI / 2, 0, 0]}>
                  <mesh>
                    <circleGeometry args={[d.s + 0.04, 20]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.6} />
                  </mesh>
                  <mesh position={[0, 0, 0.002]}>
                    <circleGeometry args={[d.s, 20]} />
                    <meshStandardMaterial color={d.c} roughness={0.55} />
                  </mesh>
                </group>
              ))}
            </group>
          </group>
        )
      }

      return function LaptopScene({ open, still, live }: { open: MotionValue<number>; still: boolean; live: boolean }) {
        return (
          <Canvas
            dpr={[1, 1.5]}
            frameloop={still ? "demand" : live ? "always" : "never"}
            camera={{ position: [0, 3.0, -7.4], fov: 34 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
            onCreated={({ camera }) => camera.lookAt(0, 0.45, 0)}
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[-3, 5, -4]} intensity={2.1} />
            <directionalLight position={[3, 2, 3]} intensity={0.6} />
            <Model open={open} still={still} />
          </Canvas>
        )
      }
    }),
  { ssr: false },
)

export function Laptop3D() {
  const wrap = useRef<HTMLDivElement>(null)
  const phone = usePhone()
  const reduce = useReduce()
  const near = useInView(wrap, { margin: "600px 0px" })
  const live = useInView(wrap, { margin: "0px" })
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (near) setMounted(true)
  }, [near])
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 0.95", "center 0.5"] })
  const still = phone || reduce
  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none relative mx-auto mt-[clamp(3rem,7vw,6rem)] h-[clamp(300px,46vw,620px)] w-full max-w-[1100px]"
    >
      {mounted && <Scene open={scrollYProgress} still={still} live={live} />}
    </div>
  )
}
