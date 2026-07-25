'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Text } from '@react-three/drei'
import * as THREE from 'three'

const PILLARS = [
  { x: -1.7, height: 1.15, label: '2nd', amount: '₹1,500', delay: 0.4 },
  { x: 0, height: 1.7, label: '1st', amount: '₹2,000', delay: 0 },
  { x: 1.7, height: 0.8, label: '3rd', amount: '₹1,000', delay: 0.8 },
]

function Pillar({
  x,
  height,
  label,
  amount,
  delay,
}: {
  x: number
  height: number
  label: string
  amount: string
  delay: number
}) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ring.current) {
      ring.current.rotation.z = t * 0.6 + delay
      ring.current.position.y = height + 0.65 + Math.sin(t * 1.4 + delay) * 0.06
    }
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.3 + delay) * 0.08
    }
  })

  return (
    <group ref={group} position={[x, 0, 0]}>
      {/* Metallic pillar */}
      <mesh position={[0, height / 2, 0]} castShadow>
        <boxGeometry args={[1.1, height, 1.1]} />
        <meshStandardMaterial
          color="#1a2126"
          metalness={0.9}
          roughness={0.25}
          envMapIntensity={1.2}
        />
      </mesh>
      {/* Neon rim on top face */}
      <mesh position={[0, height + 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.1, 1.1]} />
        <meshBasicMaterial color="#67e2f2" transparent opacity={0.25} />
      </mesh>
      {/* Orbiting ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[0.42, 0.015, 12, 48]} />
        <meshBasicMaterial color="#67e2f2" transparent opacity={0.8} />
      </mesh>
      {/* Floating amount */}
      <Float speed={2} rotationIntensity={0.15} floatIntensity={0.35}>
        <Text
          font="/fonts/Geist-Bold.ttf"
          position={[0, height + 0.65, 0]}
          fontSize={0.3}
          color="#f2fbfd"
          anchorX="center"
          anchorY="middle"
        >
          {amount}
        </Text>
      </Float>
      {/* Place label on pillar face */}
      <Text
        font="/fonts/GeistMono-Regular.ttf"
        position={[0, height / 2, 0.56]}
        fontSize={0.22}
        color="#8fa3ab"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  )
}

function Scene() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    // Gentle pointer-driven orbit
    const targetY = state.pointer.x * 0.35
    const targetX = -state.pointer.y * 0.12
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04
  })

  return (
    <>
      <group ref={group} position={[0, -0.9, 0]}>
        {PILLARS.map((p) => (
          <Pillar key={p.label} {...p} />
        ))}
        <ContactShadows position={[0, 0, 0]} opacity={0.55} scale={9} blur={2.4} far={2} />
      </group>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} color="#dff6fb" />
      <pointLight position={[-4, 2, -2]} intensity={12} color="#2ec8de" />
      <Environment preset="night" />
      <fog attach="fog" args={['#0b0e11', 8, 16]} />
    </>
  )
}

export function PrizePodium() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      shadows
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 1.2, 5.6], fov: 42 }}
    >
      <Scene />
    </Canvas>
  )
}
