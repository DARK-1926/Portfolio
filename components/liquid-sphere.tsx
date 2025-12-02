"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import type * as THREE from "three"
import { MeshDistortMaterial } from "@react-three/drei"

interface LiquidSphereProps {
  mousePosition: { x: number; y: number }
  scrollProgress: number
}

export function LiquidSphere({ mousePosition, scrollProgress }: LiquidSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const targetRotation = useRef({ x: 0, y: 0 })
  const targetPosition = useRef({ x: 0, y: 0 })

  // Calculate normalized mouse position
  const normalizedMouse = useMemo(() => {
    return {
      x: (mousePosition.x / window.innerWidth) * 2 - 1,
      y: -(mousePosition.y / window.innerHeight) * 2 + 1,
    }
  }, [mousePosition])

  useFrame((state, delta) => {
    if (!meshRef.current) return

    // Smooth mouse following with magnetic effect
    targetPosition.current.x = normalizedMouse.x * 0.5
    targetPosition.current.y = normalizedMouse.y * 0.3

    meshRef.current.position.x += (targetPosition.current.x - meshRef.current.position.x) * 0.05
    meshRef.current.position.y += (targetPosition.current.y - meshRef.current.position.y) * 0.05

    // Rotation based on mouse
    targetRotation.current.x = normalizedMouse.y * 0.3
    targetRotation.current.y = normalizedMouse.x * 0.3

    meshRef.current.rotation.x += (targetRotation.current.x - meshRef.current.rotation.x) * 0.05
    meshRef.current.rotation.y += (targetRotation.current.y - meshRef.current.rotation.y) * 0.05

    // Scale transformation based on scroll
    const baseScale = 1.5
    const scrollScale = 1 - scrollProgress * 0.7
    const morphedScale = baseScale * Math.max(0.3, scrollScale)

    // Morph into disk shape as you scroll
    const scaleX = morphedScale * (1 + scrollProgress * 0.5)
    const scaleY = morphedScale * (1 - scrollProgress * 0.6)
    const scaleZ = morphedScale * (1 + scrollProgress * 0.5)

    meshRef.current.scale.x += (scaleX - meshRef.current.scale.x) * 0.03
    meshRef.current.scale.y += (scaleY - meshRef.current.scale.y) * 0.03
    meshRef.current.scale.z += (scaleZ - meshRef.current.scale.z) * 0.03

    // Move sphere down and back as user scrolls
    meshRef.current.position.z = -scrollProgress * 3

    // Subtle idle animation
    meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <sphereGeometry args={[1, 128, 128]} />
      <MeshDistortMaterial
        color="#c0c0c0"
        metalness={1}
        roughness={0.1}
        distort={0.4 + normalizedMouse.x * 0.1}
        speed={2}
        envMapIntensity={2}
      >
        <cubeTextureLoader
          args={[
            [
              "/dark-starry-space-nebula-purple.jpg",
              "/dark-starry-space-nebula-teal.jpg",
              "/dark-starry-space-top-view.jpg",
              "/dark-starry-space-bottom-view.jpg",
              "/dark-starry-space-front-nebula.jpg",
              "/dark-starry-space-back-nebula.jpg",
            ],
          ]}
          attach="envMap"
        />
      </MeshDistortMaterial>
    </mesh>
  )
}
