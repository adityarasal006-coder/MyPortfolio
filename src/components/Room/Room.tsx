import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

export default function Room() {
  const neonRefs = useRef<THREE.Mesh[]>([])
  const lightRefs = useRef<THREE.PointLight[]>([])
  const keyLightRef = useRef<THREE.DirectionalLight>(null)

  const neonTubes = useMemo(() => [
    { pos: [-10, 9.2, 22], color: '#00ff88', len: 6, rot: [0, 0, 0], offset: 0 },
    { pos: [10, 9.2, 22], color: '#00ff88', len: 6, rot: [0, 0, 0], offset: 1.1 },
    { pos: [-10, 9.2, 10], color: '#00ff88', len: 6, rot: [0, 0, 0], offset: 2.3 },
    { pos: [10, 9.2, 10], color: '#4488ff', len: 6, rot: [0, 0, 0], offset: 0.7 },
    { pos: [-10, 9.2, -2], color: '#4488ff', len: 6, rot: [0, 0, 0], offset: 3.0 },
    { pos: [10, 9.2, -2], color: '#4488ff', len: 6, rot: [0, 0, 0], offset: 1.6 },
    { pos: [0, 9.2, -10], color: '#ff2a2a', len: 8, rot: [0, 0, Math.PI/2], offset: 0.3 },
    { pos: [0, 9.2, -22], color: '#ff44aa', len: 10, rot: [0, 0, Math.PI/2], offset: 1.8 },
    // Wall-mounted neon accents
    { pos: [-13.8, 5.5, 24], color: '#00ff88', len: 3, rot: [0, Math.PI/2, 0], offset: 0.5 },
    { pos: [13.8, 4.5, 2], color: '#4488ff', len: 5, rot: [0, -Math.PI/2, 0], offset: 2.5 },
    { pos: [-13.8, 4.5, -15], color: '#ffcc66', len: 4, rot: [0, Math.PI/2, 0], offset: 1.3 },
    { pos: [0, 6, -33], color: '#ff2a2a', len: 12, rot: [0, 0, 0], offset: 0.9 },
  ] as { pos: number[], color: string, len: number, rot: number[], offset: number }[], [])

  // Neon flicker — cinematic alive lighting
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()

    neonRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const tube = neonTubes[i]
      const noise = Math.sin(t * 23.4 + tube.offset) * 0.15 +
                    Math.sin(t * 7.1 + tube.offset * 2.3) * 0.25 +
                    Math.sin(t * 2.3 + tube.offset * 4.1) * 0.1 +
                    Math.random() * 0.03
      const intensity = Math.max(0.3, 3.0 + noise)
      const mat = mesh.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = intensity
      const light = lightRefs.current[i]
      if (light) light.intensity = intensity * 0.5
    })

    // Key light flicker (subtle — like flame)
    if (keyLightRef.current) {
      keyLightRef.current.intensity = 0.8 + Math.sin(t * 1.5) * 0.05 + Math.sin(t * 4.2) * 0.03
    }
  })

  return (
    <group>
      {/* ═══ KEY LIGHT — dramatic directional (sunset angle) ═══ */}
      <directionalLight
        ref={keyLightRef}
        position={[15, 12, 20]}
        intensity={0.8}
        color="#ffcc66"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={80}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-10}
        shadow-bias={-0.001}
      />

      {/* ═══ RIM LIGHTS — edge silhouette glow ═══ */}
      <pointLight position={[-14, 3, -25]} color="#4488ff" intensity={1.5} distance={20} decay={2} />
      <pointLight position={[14, 3, -20]} color="#ff2a2a" intensity={1.2} distance={18} decay={2} />
      <pointLight position={[0, 8, -30]} color="#ff44aa" intensity={1.0} distance={25} decay={2} />

      {/* ═══ AMBIENT — barely there ═══ */}
      <ambientLight color="#060612" intensity={0.15} />

      {/* ═══ FLOOR — wet reflective concrete ═══ */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 90]} />
        <meshStandardMaterial
          color="#0a0a14"
          roughness={0.03}
          metalness={0.98}
          envMapIntensity={2.5}
        />
      </mesh>

      {/* ═══ CEILING ═══ */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]}>
        <planeGeometry args={[60, 90]} />
        <meshStandardMaterial color="#050509" roughness={0.95} />
      </mesh>

      {/* ═══ WALLS ═══ */}
      {/* Left */}
      <mesh position={[-14, 5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[90, 10]} />
        <meshStandardMaterial color="#0a0a16" roughness={0.9} />
      </mesh>
      {/* Right */}
      <mesh position={[14, 5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[90, 10]} />
        <meshStandardMaterial color="#0a0a16" roughness={0.9} />
      </mesh>
      {/* Back */}
      <mesh position={[0, 5, -35]}>
        <planeGeometry args={[60, 10]} />
        <meshStandardMaterial color="#080812" roughness={0.85} />
      </mesh>
      {/* Front */}
      <mesh position={[0, 5, 42]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[60, 10]} />
        <meshStandardMaterial color="#080812" roughness={0.85} />
      </mesh>

      {/* ═══ PILLARS — industrial concrete ═══ */}
      {[
        [-13, 5, 30], [13, 5, 30],
        [-13, 5, 15], [13, 5, 15],
        [-13, 5, 0], [13, 5, 0],
        [-13, 5, -15], [13, 5, -15],
        [-13, 5, -30], [13, 5, -30],
      ].map((pos, i) => (
        <mesh key={`p-${i}`} position={pos as [number, number, number]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 10, 0.6]} />
          <meshStandardMaterial color="#12121e" metalness={0.85} roughness={0.15} />
        </mesh>
      ))}

      {/* ═══ FLOOR GRID — holographic faint lines ═══ */}
      {Array.from({ length: 29 }, (_, i) => (
        <mesh key={`gx-${i}`} position={[-14 + i, 0.003, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.002, 90]} />
          <meshBasicMaterial color="#00ff88" transparent opacity={0.06} />
        </mesh>
      ))}
      {Array.from({ length: 91 }, (_, i) => (
        <mesh key={`gz-${i}`} position={[0, 0.003, -45 + i]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <planeGeometry args={[0.002, 28]} />
          <meshBasicMaterial color="#00ff88" transparent opacity={0.04} />
        </mesh>
      ))}

      {/* ═══ NEON TUBES ═══ */}
      {neonTubes.map((tube, i) => (
        <group key={`n-${i}`} position={tube.pos as [number, number, number]} rotation={tube.rot as [number, number, number]}>
          <mesh ref={(el) => { if (el) neonRefs.current[i] = el }} castShadow>
            <boxGeometry args={[tube.len, 0.04, 0.04]} />
            <meshStandardMaterial
              color={tube.color}
              emissive={tube.color}
              emissiveIntensity={3.0}
              toneMapped={false}
            />
          </mesh>
          <pointLight
            ref={(el) => { if (el) lightRefs.current[i] = el }}
            color={tube.color}
            intensity={1.5}
            distance={16}
            decay={2}
          />
        </group>
      ))}

      {/* ═══ DESK AREA (z≈10) — Aditya's workspace ═══ */}
      <group position={[6, 0, 10]}>
        {/* Desk */}
        <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.07, 1.3]} />
          <meshStandardMaterial color="#14141e" roughness={0.2} metalness={0.8} />
        </mesh>
        {/* Legs */}
        {[[-1.4, 0.52, -0.55], [1.4, 0.52, -0.55], [-1.4, 0.52, 0.55], [1.4, 0.52, 0.55]].map((p, i) => (
          <mesh key={`dl-${i}`} position={p as [number, number, number]}>
            <boxGeometry args={[0.05, 1.04, 0.05]} />
            <meshStandardMaterial color="#0d0d18" />
          </mesh>
        ))}
        {/* Monitor — glowing screen */}
        <mesh position={[0, 1.95, -0.4]} castShadow>
          <boxGeometry args={[2, 1.2, 0.04]} />
          <meshStandardMaterial
            color="#010108"
            emissive="#4488ff"
            emissiveIntensity={0.5}
            toneMapped={false}
          />
        </mesh>
        {/* Monitor stand */}
        <mesh position={[0, 1.35, -0.4]}>
          <boxGeometry args={[0.08, 0.6, 0.08]} />
          <meshStandardMaterial color="#14141e" />
        </mesh>
        {/* Monitor glow light */}
        <pointLight position={[0, 2, -0.2]} color="#4488ff" intensity={0.6} distance={4} decay={2} />

        {/* Coffee cup with warm glow */}
        <mesh position={[1.2, 1.15, 0.2]} castShadow>
          <cylinderGeometry args={[0.075, 0.06, 0.16, 8]} />
          <meshStandardMaterial color="#3d2b1a" roughness={0.6} />
        </mesh>
        <pointLight position={[1.2, 1.4, 0.2]} color="#ffcc66" intensity={0.3} distance={2} decay={2} />

        {/* Books stack */}
        {[0, 0.06, 0.12].map((y, i) => (
          <mesh key={`bk-${i}`} position={[-1.1, 1.12 + y, 0.25]} castShadow>
            <boxGeometry args={[0.38, 0.05, 0.24]} />
            <meshStandardMaterial color={['#1a2a1a', '#1a1a3a', '#2a1a2a'][i]} />
          </mesh>
        ))}

        {/* Desk ambient warmth */}
        <pointLight position={[0, 2.5, 0.5]} color="#ffcc66" intensity={0.5} distance={5} decay={2} />
      </group>

      {/* ═══ GUITAR (poetry zone z≈-20) ═══ */}
      <group position={[-6, 0, -20]} rotation={[0, 0.25, 0]}>
        {/* Neck */}
        <mesh position={[0, 2.2, 0]} rotation={[0, 0, -0.15]} castShadow>
          <boxGeometry args={[0.06, 2.4, 0.035]} />
          <meshStandardMaterial color="#4a2a10" roughness={0.6} />
        </mesh>
        {/* Body */}
        <mesh position={[-0.18, 0.9, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.3, 0.08, 16]} />
          <meshStandardMaterial color="#8b4513" roughness={0.55} metalness={0.1} />
        </mesh>
        {/* Sound hole */}
        <mesh position={[-0.18, 0.9, 0.045]}>
          <cylinderGeometry args={[0.12, 0.12, 0.01, 12]} />
          <meshStandardMaterial color="#1a0a02" />
        </mesh>
        {/* Guitar spotlight */}
        <spotLight position={[-1, 5, 0]} angle={0.4} penumbra={0.9} intensity={0.6} color="#cc44ff" target-position={[-6, 1, -20]} />
      </group>

      {/* ═══ GALLERY FRAMES (project screens) ═══ */}
      {[
        { pos: [-13.5, 3.8, 7], rot: [0, Math.PI/2, 0], c: '#00ff88' },
        { pos: [-13.5, 3.8, 1], rot: [0, Math.PI/2, 0], c: '#4488ff' },
        { pos: [-13.5, 3.8, -5], rot: [0, Math.PI/2, 0], c: '#ff44aa' },
        { pos: [13.5, 3.8, 5], rot: [0, -Math.PI/2, 0], c: '#ffcc66' },
        { pos: [13.5, 3.8, -1], rot: [0, -Math.PI/2, 0], c: '#00ff88' },
        { pos: [13.5, 3.8, -7], rot: [0, -Math.PI/2, 0], c: '#4488ff' },
      ].map((f, i) => (
        <group key={`gf-${i}`} position={f.pos as [number, number, number]} rotation={f.rot as [number, number, number]}>
          {/* Screen */}
          <mesh>
            <planeGeometry args={[4.5, 2.8]} />
            <meshStandardMaterial color="#060610" emissive={f.c} emissiveIntensity={0.08} />
          </mesh>
          {/* Frame glow border */}
          <mesh position={[0, 0, -0.015]}>
            <planeGeometry args={[4.7, 3.0]} />
            <meshStandardMaterial color={f.c} emissive={f.c} emissiveIntensity={0.15} toneMapped={false} />
          </mesh>
          {/* Screen light bleed */}
          <rectAreaLight width={4} height={2.5} intensity={0.3} color={f.c} position={[0, 0, 0.1]} />
        </group>
      ))}

      {/* ═══ DRAMATIC SPOTLIGHTS ═══ */}
      <spotLight position={[0, 9.5, 24]} angle={0.45} penumbra={0.85} intensity={1.2} color="#ffcc66" castShadow />
      <spotLight position={[-8, 9.5, 0]} angle={0.5} penumbra={0.8} intensity={0.8} color="#4488ff" />
      <spotLight position={[8, 9.5, -10]} angle={0.5} penumbra={0.8} intensity={0.8} color="#ff2a2a" />
      <spotLight position={[0, 9.5, -25]} angle={0.6} penumbra={0.9} intensity={1.0} color="#cc44ff" />
    </group>
  )
}
