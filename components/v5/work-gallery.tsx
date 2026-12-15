"use client";

import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useReducedMotion, type MotionValue } from "framer-motion";

export interface WorkGalleryItem { title: string; image: string; index: number }

export interface WorkGalleryProps { items: WorkGalleryItem[]; progress: MotionValue<number>; onOpen: (i: number) => void }

const PLANE_W = 3.76;
const PLANE_H = 2.35; // 16:10 aspect
const SPACING = 5.8;
const ARC_RADIUS = 60;

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uVelocity;
  uniform float uHover;
  uniform float uTime;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float ny = uv.y - 0.5;
    // Gentle bow along travel + parabolic edge lag driven by scroll velocity
    pos.z += sin(uv.x * 3.14159265) * uVelocity * 0.22;
    pos.x -= uVelocity * (ny * ny) * 0.14;
    pos.y += sin(uv.x * 3.14159265 + uTime * 1.4) * abs(uVelocity) * 0.025;
    pos.z += uHover * 0.14;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uVelocity;
  uniform float uHover;

  void main() {
    vec2 centered = vUv - 0.5;
    // sticker outline: rounded rectangle in height units (plane is 1.6 : 1)
    vec2 p = centered * vec2(1.6, 1.0);
    vec2 q = abs(p) - vec2(0.8, 0.5) + 0.075;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.075;
    float alpha = 1.0 - smoothstep(-0.0025, 0.0025, d);
    float ring = smoothstep(-0.034, -0.0315, d);

    vec2 zoomedUv = centered / (1.0 + uHover * 0.06) * 0.93 + 0.5;
    // Velocity-proportional chromatic split, stronger near outer edges
    float edge = length(centered) * 0.6 + 0.4;
    vec2 shift = vec2(uVelocity * 0.0085 * edge, uVelocity * 0.0015 * edge);
    float r = texture2D(uTexture, clamp(zoomedUv + shift, 0.001, 0.999)).r;
    float g = texture2D(uTexture, clamp(zoomedUv, 0.001, 0.999)).g;
    float b = texture2D(uTexture, clamp(zoomedUv - shift, 0.001, 0.999)).b;
    vec3 color = vec3(r, g, b);

    // white die-cut border; turns butter (#F5CF57) on hover
    vec3 border = mix(vec3(1.0), vec3(0.96, 0.81, 0.34), uHover);
    color = mix(color, border, ring);

    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

const SHADOW_FRAGMENT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * vec2(1.92, 1.34);
    vec2 q = abs(p) - vec2(0.8, 0.5) + 0.075;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.075;
    gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - smoothstep(-0.02, 0.15, d)) * 0.4);
  }
`;

const SHADOW_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function itemTheta(positionIdx: number, count: number): number {
  const center = (count - 1) * 0.5;
  return (positionIdx - center) * (SPACING / ARC_RADIUS);
}

interface PlaneProps {
  item: WorkGalleryItem;
  positionIdx: number;
  count: number;
  velocityRef: MutableRefObject<number>;
  reduced: boolean;
  onHover: (index: number | null) => void;
  onOpen: (index: number) => void;
}

function GalleryPlane({ item, positionIdx, count, velocityRef, reduced, onHover, onOpen }: PlaneProps) {
  const texture = useTexture(item.image);
  const { gl } = useThree();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const hoveredRef = useRef(false);
  const hoverSmooth = useRef(0);

  useEffect(() => {
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy());
    texture.needsUpdate = true;
  }, [texture, gl]);

  const uniforms = useMemo(
    () => ({ uTexture: { value: texture }, uVelocity: { value: 0 }, uHover: { value: 0 }, uTime: { value: 0 } }),
    [texture]
  );

  const { pos, rotY } = useMemo(() => {
    const theta = itemTheta(positionIdx, count);
    return {
      pos: [ARC_RADIUS * Math.sin(theta), 0.14, -ARC_RADIUS + ARC_RADIUS * Math.cos(theta)] as [number, number, number],
      rotY: theta,
    };
  }, [positionIdx, count]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetHover = hoveredRef.current ? 1 : 0;
    hoverSmooth.current = reduced ? targetHover : THREE.MathUtils.damp(hoverSmooth.current, targetHover, 9, dt);

    const mat = matRef.current;
    if (!mat) return;
    mat.uniforms.uVelocity.value = reduced ? 0 : velocityRef.current;
    mat.uniforms.uHover.value = hoverSmooth.current;
    mat.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime;
  });

  return (
    <group position={pos} rotation={[0, rotY, positionIdx % 2 ? 0.022 : -0.018]}>
      <mesh position={[0.1, -0.14, -0.04]} renderOrder={0}>
        <planeGeometry args={[PLANE_W * 1.2, PLANE_H * 1.34]} />
        <shaderMaterial vertexShader={SHADOW_VERTEX} fragmentShader={SHADOW_FRAGMENT} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh renderOrder={1}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoveredRef.current = true;
          onHover(item.index);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          hoveredRef.current = false;
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onOpen(item.index);
        }}
      >
        <planeGeometry args={[PLANE_W, PLANE_H, 32, 20]} />
        <shaderMaterial ref={matRef} uniforms={uniforms} vertexShader={VERTEX_SHADER} fragmentShader={FRAGMENT_SHADER} toneMapped={false} transparent />
      </mesh>
    </group>
  );
}

function GalleryScene({ items, progress, onOpen }: WorkGalleryProps) {
  const reduced = Boolean(useReducedMotion());
  const { size } = useThree();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const prevProgressRef = useRef<number | null>(null);
  const smoothProgressRef = useRef(0);
  const velocityRef = useRef(0);

  useEffect(() => {
    document.body.style.cursor = hoveredIdx !== null ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hoveredIdx]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const raw = THREE.MathUtils.clamp(progress.get(), 0, 1);
    if (prevProgressRef.current === null) {
      prevProgressRef.current = raw;
      smoothProgressRef.current = raw;
    }

    const instantVel = dt > 0.0001 ? (raw - prevProgressRef.current) / dt : 0;
    prevProgressRef.current = raw;

    if (reduced) {
      smoothProgressRef.current = raw;
      velocityRef.current = 0;
    } else {
      smoothProgressRef.current = THREE.MathUtils.damp(smoothProgressRef.current, raw, 8, dt);
      const clampedVel = THREE.MathUtils.clamp(instantVel * 0.75, -2.8, 2.8);
      velocityRef.current = THREE.MathUtils.damp(velocityRef.current, clampedVel, 10, dt);
    }

    const count = items.length;
    const aspect = size.width / Math.max(1, size.height);
    const camDist = aspect < 1 ? Math.min(13.5, 4.4 / (2 * Math.tan(THREE.MathUtils.degToRad(20)) * aspect)) : 5.3;

    if (count === 0) {
      camera.position.set(0, 0, camDist);
      camera.lookAt(0, 0, 0);
      return;
    }

    const theta = itemTheta(smoothProgressRef.current * Math.max(0, count - 1), count);
    const px = reduced ? 0 : pointerRef.current.x * 0.16;
    const py = reduced ? 0 : -pointerRef.current.y * 0.09;
    const tx = ARC_RADIUS * Math.sin(theta);
    const tz = -ARC_RADIUS + ARC_RADIUS * Math.cos(theta);

    camera.position.set(
      (ARC_RADIUS + camDist) * Math.sin(theta) + px * Math.cos(theta),
      py,
      -ARC_RADIUS + (ARC_RADIUS + camDist) * Math.cos(theta) - px * Math.sin(theta)
    );
    camera.lookAt(tx, 0, tz);
  });

  return (
    <Suspense fallback={null}>
      {items.map((item, idx) => (
        <GalleryPlane
          key={`${item.index}-${item.image}`}
          item={item}
          positionIdx={idx}
          count={items.length}
          velocityRef={velocityRef}
          reduced={reduced}
          onHover={setHoveredIdx}
          onOpen={onOpen}
        />
      ))}
    </Suspense>
  );
}

export default function WorkGallery({ items, progress, onOpen }: WorkGalleryProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="relative h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5.3], fov: 40, near: 0.1, far: 100 }}
        style={{ width: "100%", height: "100%" }}
      >
        <GalleryScene items={items} progress={progress} onOpen={onOpen} />
      </Canvas>
    </div>
  );
}
