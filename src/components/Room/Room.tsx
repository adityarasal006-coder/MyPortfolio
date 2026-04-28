import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import { personalInfo } from '../../data/projects'
import Projects3D from '../Projects/Projects3D'
import SkillsCluster from '../Projects/SkillsCluster'

export default function Room() {
  const neonMeshes = useRef<THREE.Mesh[]>([])
  const pointLights = useRef<THREE.PointLight[]>([])
  const pointsRef = useRef<THREE.Points>(null!)

  // The massive 12,000 count particle system setup per prompt
  const particleCount = 12000
  const { positions, colors } = useMemo(() => {
    const p = new Float32Array(particleCount * 3)
    const c = new Float32Array(particleCount * 3)
    for(let i=0; i<particleCount; i++) {
      p[i*3] = (Math.random() - 0.5) * 50
      p[i*3+1] = Math.random() * 9
      p[i*3+2] = (Math.random() - 0.5) * 100
      
      const rand = Math.random()
      const color = new THREE.Color()
      if (rand < 0.6) color.setHex(0xffffff)
      else if (rand < 0.85) color.setHex(0x00ff88)
      else color.setHex(0x4488ff)
      
      c[i*3] = color.r
      c[i*3+1] = color.g
      c[i*3+2] = color.b
    }
    return { positions: p, colors: c }
  }, [])

  // Handle the neon flicker logic in useFrame
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    neonMeshes.current.forEach((mesh, index) => {
      if (!mesh || !pointLights.current[index]) return
      
      const base = 3
      // The exact procedural noise function from the master prompt
      const noise = Math.sin(t*17.3)*0.3 + Math.sin(t*5.7)*0.5 + Math.random()*0.2
      const intensity = Math.max(0.5, base + noise)
      
      ;(mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = intensity
      pointLights.current[index].intensity = intensity * 0.8
    })
    
    // 2. Animate the heavy 12,000 particle ecosystem
    if (pointsRef.current) {
      // Extremely slow, cinematic drift
      pointsRef.current.rotation.y = t * 0.05
      pointsRef.current.rotation.x = Math.sin(t * 0.1) * 0.05
    }
  })

  return (
    <group>
      {/* 50x25x9m Bounding Room Structure */}
      {/* Floor */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[25, 120]} />
        <meshStandardMaterial color="#111118" roughness={0.05} metalness={0.9} envMapIntensity={1.5} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI/2, 0, 0]} position={[0, 9, 0]}>
        <planeGeometry args={[25, 120]} />
        <meshStandardMaterial color="#050510" roughness={0.9} />
      </mesh>

      {/* Walls */}
      <mesh position={[-12.5, 4.5, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
        <planeGeometry args={[120, 9]} />
        <meshStandardMaterial color="#0d0d18" roughness={0.85} />
      </mesh>
      <mesh position={[12.5, 4.5, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
        <planeGeometry args={[120, 9]} />
        <meshStandardMaterial color="#0d0d18" roughness={0.85} />
      </mesh>

      {/* Master Lighting Rig */}
      <ambientLight color="#080820" intensity={0.3} />
      
      {/* 2x Spotlights for dramatic shadows */}
      <spotLight position={[5, 8, 40]} color="#4488ff" intensity={1.5} castShadow />
      <spotLight position={[-5, 8, -40]} color="#4488ff" intensity={1.5} castShadow />

      {/* 6x PointLights inside neon tubes spanning the room */}
      {[-40, -20, 0, 10, 25, 40].map((zPos, index) => (
        <group position={[Math.random() > 0.5 ? 12 : -12, 4.5, zPos]} key={index}>
          <mesh ref={(el) => (neonMeshes.current[index] = el!)}>
            <cylinderGeometry args={[0.1, 0.1, 4]} />
            <meshStandardMaterial color="#fff" emissive="#00ff88" emissiveIntensity={3} />
          </mesh>
          <pointLight 
            ref={(el) => (pointLights.current[index] = el!)}
            color="#00ff88" 
            intensity={2.5} 
            distance={10} 
          />
        </group>
      ))}



      {/* Section 3: MASSIVE INTERACTIVE GALLERY SCREENS (Z=0 Wall) */}
      <Projects3D />

      {/* Section 4: NEURAL SKILLS CLUSTERS (Z=-15 Zone) */}
      <SkillsCluster />

      {/* Extreme 12,000 Particle System - Fully Dynamic Float */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute 
             attach="attributes-position" 
             count={particleCount} 
             array={positions} 
             itemSize={3} 
          />
          <bufferAttribute 
             attach="attributes-color" 
             count={particleCount} 
             array={colors} 
             itemSize={3} 
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.03} 
          vertexColors 
          sizeAttenuation={true} 
          transparent
          opacity={0.8}
        />
      </points>

    </group>
  )
}
