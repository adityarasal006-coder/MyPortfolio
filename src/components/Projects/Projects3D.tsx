import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import { projects } from '../../data/projects'

interface ProjectCardProps {
  position: [number, number, number]
  index: number
  color: string
}

function ProjectCard({ position, index, color }: ProjectCardProps) {
  const meshRef = useRef<THREE.Mesh>(null!)
  const textRef = useRef<any>(null!)
  const lightRef = useRef<THREE.PointLight>(null!)
  const [hovered, setHovered] = useState(false)

  // Math perfectly lerps local transform + light intensity without fighting heavy DOM
  useFrame((state, delta) => {
    if (!meshRef.current || !lightRef.current) return

    const targetScale = hovered ? 1.08 : 1.0
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.1)
    
    // The violent Bloom Spike requested in the prompt
    const targetIntensity = hovered ? 3.0 : 0.8
    lightRef.current.intensity = THREE.MathUtils.lerp(lightRef.current.intensity, targetIntensity, 0.1)

    // Make the card dynamically pitch/yaw slightly based on normalized cursor position
    if (hovered) {
      const mx = (state.pointer.x * Math.PI) * 0.1
      const my = (state.pointer.y * Math.PI) * 0.1
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mx, 0.1)
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -my, 0.1)
    } else {
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, 0.1)
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1)
    }
  })

  // Get project data to render dynamically
  const proj = projects[index] || projects[0]

  return (
    <group position={position}>
      {/* Dynamic Backlight bursting against the back wall */}
      <pointLight 
        ref={lightRef}
        color={color} 
        intensity={0.8} 
        distance={8} 
        position={[0, 0, -1]} 
      />
      
      {/* The Glass Screen Mesh */}
      <mesh 
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={(e) => { setHovered(false); document.body.style.cursor = 'auto' }}
      >
        <planeGeometry args={[4.5, 2.8]} />
        <meshStandardMaterial 
          color="#050508" 
          metalness={0.9} 
          roughness={0.1}
          emissive={color}
          emissiveIntensity={hovered ? 0.4 : 0.1}
          envMapIntensity={2.0}
        />
        
        {/* Holographic Text layered using Safe DOM */}
        <Html position={[-1.8, 0, 0.1]} center transform zIndexRange={[100, 0]}>
           <div style={{ pointerEvents: 'none', width: '250px' }}>
             <span className="label-mono" style={{ color: '#fff', fontSize: '18px' }}>{`{ 0${index+1} }`}</span><br/>
             <span className="section-title" style={{ color: color, fontSize: '32px', margin: '8px 0', display: 'block' }}>{proj.title.toUpperCase()}</span>
             <span className="label-mono" style={{ color: '#888899', fontSize: '12px' }}>&gt; {proj.stack.join(' | ').toUpperCase()}</span>
           </div>
        </Html>
      </mesh>
    </group>
  )
}

export default function Projects3D() {
  const layoutX = [-14, -8, -2, 4, 10, 16] // Spacing equal intervals perfectly across the massive loft
  const colors = ["#00ff88", "#4488ff", "#ff44aa", "#ff8844", "#00ff88", "#4488ff"]
  
  return (
    <group position={[0, 2.5, 0]}>
      {layoutX.map((x, i) => (
        <ProjectCard key={i} index={i} position={[x, 0, 0]} color={colors[i]} />
      ))}
    </group>
  )
}
