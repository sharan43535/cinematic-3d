'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/* ------------------------------------------------------------------ */
/* Aurora / nebula shader plane                                        */
/* ------------------------------------------------------------------ */

const auroraVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const auroraFragment = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  varying vec2 vUv;

  // Cheap hash-based value noise + fbm
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.1 + vec2(3.7, 1.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.045;

    // Drift the field with scroll + mouse for a living background
    vec2 p = uv * 3.0 + vec2(t, -t * 0.6) + uMouse * 0.25;
    p.y += uScroll * 2.2;

    float n1 = fbm(p);
    float n2 = fbm(p * 1.8 + n1 + vec2(-t * 1.4, t));

    // Aurora ribbons concentrated near the top, fading downward
    float ribbon = smoothstep(0.35, 0.85, n2) * smoothstep(1.0, 0.25, uv.y + uScroll * 0.15);

    vec3 cyan = vec3(0.30, 0.85, 0.90);
    vec3 blue = vec3(0.15, 0.35, 0.75);
    vec3 col = mix(blue, cyan, n1) * ribbon;

    // Vignette so edges melt into black
    float vig = smoothstep(1.15, 0.35, length(uv - 0.5));
    col *= vig;

    gl_FragColor = vec4(col, ribbon * 0.35 * vig);
  }
`

function AuroraPlane() {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const { viewport } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  )

  useFrame((state) => {
    if (!mat.current) return
    mat.current.uniforms.uTime.value = state.clock.elapsedTime
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    mat.current.uniforms.uScroll.value = window.scrollY / max
    mat.current.uniforms.uMouse.value.lerp(
      new THREE.Vector2(state.pointer.x, state.pointer.y),
      0.05,
    )
  })

  return (
    <mesh position={[0, 0, -6]} scale={[viewport.width * 2.2, viewport.height * 2.2, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={mat}
        vertexShader={auroraVertex}
        fragmentShader={auroraFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* Starfield with scroll-parallax and mouse drift                      */
/* ------------------------------------------------------------------ */

function Starfield({ count = 1400 }: { count?: number }) {
  const points = useRef<THREE.Points>(null)

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 14
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = -Math.abs(r * Math.cos(phi)) - 1
      sizes[i] = Math.random()
    }
    return { positions, sizes }
  }, [count])

  useFrame((state) => {
    if (!points.current) return
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    const scroll = window.scrollY / max
    points.current.rotation.z = state.clock.elapsedTime * 0.008 + scroll * 0.6
    points.current.rotation.x = scroll * 0.35 + state.pointer.y * 0.03
    points.current.rotation.y = state.pointer.x * 0.04
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        color="#cfe9f2"
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/* Slow-floating dust motes closer to camera                           */
/* ------------------------------------------------------------------ */

function Dust({ count = 160 }: { count?: number }) {
  const points = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10
      arr[i * 3 + 2] = -1 - Math.random() * 4
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!points.current) return
    points.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.15
    points.current.position.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.3
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        color="#7fd4e6"
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ------------------------------------------------------------------ */
/* Fixed, site-wide 3D background — a single WebGL context             */
/* ------------------------------------------------------------------ */

export function Cosmos() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 5], fov: 60 }}
      >
        <AuroraPlane />
        <Starfield />
        <Dust />
      </Canvas>
    </div>
  )
}
