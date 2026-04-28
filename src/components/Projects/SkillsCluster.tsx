import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'

// A single floating Neural Node cluster
function NeuralCluster({ position, color, label, nodeCount = 40 }: { position: [number, number, number], color: string, label: string, nodeCount?: number }) {
  const groupRef = useRef<THREE.Group>(null!)
  const [hovered, setHovered] = useState(false)
  const meshRef = useRef<THREE.InstancedMesh>(null!)

  // Pre-calculate positions and rotations for the instanced neural nodes
  const nodes = useMemo(() => {
    const temp = []
    for (let i = 0; i < nodeCount; i++) {
        // Spherical distribution around the cluster core
        const r = 1.5 + Math.random() * 2
        const theta = Math.random() * 2 * Math.PI
        const phi = Math.acos(2 * Math.random() - 1)
        
        const x = r * Math.sin(phi) * Math.cos(theta)
        const y = r * Math.sin(phi) * Math.sin(theta)
        const z = r * Math.cos(phi)
        
        temp.push({ 
          x, y, z, 
          scale: 0.1 + Math.random() * 0.3,
          speed: Math.random() * 0.02
        })
    }
    return temp
  }, [nodeCount])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return

    // Base slow rotation of the entire cluster
    groupRef.current.rotation.y += delta * 0.1
    groupRef.current.rotation.x += delta * 0.05

    // Hover effect: scale up the massive core label and expand the nodes rapidly
    const targetScale = hovered ? 1.5 : 1.0
    groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08)

    nodes.forEach((node, i) => {
        // Spin individual nodes
        dummy.position.set(node.x, node.y, node.z)
        dummy.rotation.x += node.speed
        dummy.rotation.y += node.speed
        dummy.scale.setScalar(node.scale)
        dummy.updateMatrix()
        meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group position={position}>
      {/* Intense Core Light */}
      <pointLight color={color} intensity={hovered ? 3.0 : 1.0} distance={10} />
      
      {/* Invisible hit-box for raycasting */}
      <mesh 
        visible={false} 
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'crosshair' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
      >
        <sphereGeometry args={[3, 16, 16]} />
        <meshBasicMaterial />
      </mesh>

      <group ref={groupRef}>
        {/* Core Holographic Label using Safe DOM */}
        <Html center transform zIndexRange={[100, 0]}>
           <span className="label-mono" style={{ fontSize: '24px', color: '#ffffff', textShadow: `0 0 16px ${color}` }}>{label}</span>
        </Html>

        {/* Instanced Geometry Swarm */}
        <instancedMesh ref={meshRef} args={[null, null, nodeCount]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhysicalMaterial 
                color={color} 
                metalness={0.9} 
                roughness={0.1}
                transmission={0.9}
                thickness={0.5}
                emissive={color}
                emissiveIntensity={hovered ? 0.8 : 0.2}
            />
        </instancedMesh>
      </group>
    </group>
  )
}

export default function SkillsCluster() {
  return (
    <group position={[0, 2, -15]}> {/* Placed EXACTLY where the GSAP camera flies for Section 4 */}
        <NeuralCluster position={[-4, 0, 0]} color="#00ff88" label="[ DEV ]" />
        <NeuralCluster position={[4, 1, -2]} color="#ff44aa" label="[ DESIGN ]" />
        <NeuralCluster position={[0, -2, 2]} color="#4488ff" label="[ TOOLS ]" />
    </group>
  )
}
