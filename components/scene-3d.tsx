"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei"
import type * as THREE from "three"

interface Scene3DProps {
  mousePosition: { x: number; y: number }
  scrollProgress: number
}

function LiquidSphere({
  mousePosition,
  scrollProgress,
}: { mousePosition: { x: number; y: number }; scrollProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<any>(null)
  const targetPos = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // Smooth mouse following with lerp
    const normalizedX = typeof window !== "undefined" ? (mousePosition.x / window.innerWidth) * 2 - 1 : 0
    const normalizedY = typeof window !== "undefined" ? -(mousePosition.y / window.innerHeight) * 2 + 1 : 0

    targetPos.current.x = normalizedX * 1.2
    targetPos.current.y = normalizedY * 0.8

    // Smooth interpolation (butter smooth)
    meshRef.current.position.x += (targetPos.current.x - meshRef.current.position.x) * delta * 2
    meshRef.current.position.y += (targetPos.current.y - meshRef.current.position.y) * delta * 2

    // Gentle rotation
    meshRef.current.rotation.x += delta * 0.1
    meshRef.current.rotation.y += delta * 0.15

    // Scale based on scroll
    const scale = 2 - scrollProgress * 0.5
    meshRef.current.scale.setScalar(scale)
    meshRef.current.position.z = -scrollProgress * 3

    // Subtle distortion animation
    if (materialRef.current) {
      materialRef.current.distort = 0.25 + Math.sin(state.clock.elapsedTime * 0.3) * 0.05
    }
  })

  return (
    <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          ref={materialRef}
          color="#e4e4e7"
          metalness={1}
          roughness={0.02}
          distort={0.25}
          speed={1.5}
          envMapIntensity={2.5}
        />
      </mesh>
    </Float>
  )
}

function RobotHead({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!groupRef.current) return

    // Smooth floating
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15 - 0.5
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.08

    // Position based on scroll with smooth lerp
    const targetX = 3.5 - scrollProgress * 1.5
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * delta * 2
  })

  return (
    <group ref={groupRef} position={[3.5, -0.5, -2]} scale={0.5}>
      <mesh>
        <boxGeometry args={[1.2, 1.4, 1]} />
        <meshStandardMaterial color="#18181b" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[0, 0.1, 0.51]}>
        <boxGeometry args={[1, 0.35, 0.08]} />
        <meshStandardMaterial color="#09090b" metalness={1} roughness={0} />
      </mesh>
      <mesh position={[-0.25, 0.1, 0.52]}>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0.25, 0.1, 0.52]}>
        <circleGeometry args={[0.1, 16]} />
        <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.35]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

function DataRings() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.05
  })

  return (
    <group ref={groupRef} position={[0, 0, -4]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, i * 0.3]}>
          <torusGeometry args={[3 + i * 1, 0.015, 8, 64]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#8b5cf6" : "#2dd4bf"}
            transparent
            opacity={0.12 - i * 0.03}
            emissive={i % 2 === 0 ? "#8b5cf6" : "#2dd4bf"}
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  )
}

function FloatingCrystals() {
  const crystalsData = useMemo(
    () =>
      [...Array(6)].map((_, i) => ({
        position: [(Math.random() - 0.5) * 16, (Math.random() - 0.5) * 12, -6 - Math.random() * 8] as [
          number,
          number,
          number,
        ],
        scale: 0.15 + Math.random() * 0.25,
        speed: 0.15 + Math.random() * 0.2,
        color: i % 2 === 0 ? "#8b5cf6" : "#2dd4bf",
      })),
    [],
  )

  return (
    <>
      {crystalsData.map((crystal, i) => (
        <Float key={i} speed={crystal.speed} rotationIntensity={0.3} floatIntensity={0.6}>
          <mesh position={crystal.position} scale={crystal.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
              color={crystal.color}
              transparent
              opacity={0.08}
              wireframe
              emissive={crystal.color}
              emissiveIntensity={0.15}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function DNAHelix({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null)

  const helixPoints = useMemo(() => {
    const points: { pos1: [number, number, number]; pos2: [number, number, number] }[] = []
    for (let i = 0; i < 20; i++) {
      const t = i * 0.35
      const radius = 0.4
      points.push({
        pos1: [Math.cos(t) * radius, t * 0.25 - 2.5, Math.sin(t) * radius],
        pos2: [Math.cos(t + Math.PI) * radius, t * 0.25 - 2.5, Math.sin(t + Math.PI) * radius],
      })
    }
    return points
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.1
    const targetX = -4 + scrollProgress * 2
    groupRef.current.position.x += (targetX - groupRef.current.position.x) * delta * 2
  })

  return (
    <group ref={groupRef} position={[-4, 0, -3]}>
      {helixPoints.map((point, i) => (
        <group key={i}>
          <mesh position={point.pos1}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={point.pos2}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function WireframeGlobe({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += delta * 0.08
    const targetX = 4 - scrollProgress * 1.5
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * delta * 2
  })

  return (
    <mesh ref={meshRef} position={[4, -1.5, -5]} scale={1.2}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#2dd4bf"
        wireframe
        transparent
        opacity={0.1}
        emissive="#2dd4bf"
        emissiveIntensity={0.15}
      />
    </mesh>
  )
}

export function Scene3D({ mousePosition, scrollProgress }: Scene3DProps) {
  return (
    <>
      <color attach="background" args={["#030303"]} />
      <fog attach="fog" args={["#030303", 8, 25]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#8b5cf6" />
      <pointLight position={[-10, -10, -10]} intensity={0.4} color="#2dd4bf" />

      <Environment preset="night" />

      <LiquidSphere mousePosition={mousePosition} scrollProgress={scrollProgress} />
      <RobotHead scrollProgress={scrollProgress} />
      <DataRings />
      <FloatingCrystals />
      <DNAHelix scrollProgress={scrollProgress} />
      <WireframeGlobe scrollProgress={scrollProgress} />
    </>
  )
}
