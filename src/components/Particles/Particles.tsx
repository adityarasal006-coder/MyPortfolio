import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function Particles() {
  const count = 3000
  const mesh = useRef<THREE.InstancedMesh>(null!)
  const { viewport } = useThree()

  // Track base positions and random velocities
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * viewport.width * 1.5
      const y = (Math.random() - 0.5) * viewport.height * 1.5
      const z = (Math.random() - 0.5) * 10
      const factor = 1 + Math.random() * 2 // Speed multiplier
      const speed = 0.005 + Math.random() / 200
      temp.push({ t: Math.random() * 100, factor, speed, x, y, z })
    }
    return temp
  }, [count, viewport])

  useFrame((state) => {
    // Map pointer to actual 3D viewport space
    const targetX = (state.pointer.x * viewport.width) / 2
    const targetY = (state.pointer.y * viewport.height) / 2

    particles.forEach((particle, i) => {
      let { t, factor, speed, x, y, z } = particle
      
      // Update individual time
      t = particle.t += speed / 2
      const a = Math.cos(t) + Math.sin(t * 1) / 10
      const b = Math.sin(t) + Math.cos(t * 2) / 10
      const s = Math.cos(t)

      // Base idle floating
      let posX = x + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10
      let posY = y + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10
      let posZ = z + Math.sin(t / 10) * factor

      // The Swarm Logic: Particles pull slightly toward the magnetic gravity well of the mouse
      const dx = targetX - posX
      const dy = targetY - posY
      const dist = Math.sqrt(dx * dx + dy * dy)
      
      // If particles are within the gravity radius, they accelerate into a chaotic swarm
      if (dist < 4.0) {
        posX += dx * 0.05 * factor
        posY += dy * 0.05 * factor
        posZ += Math.sin(t * 20) * 0.5 // Jitter violently when trapped in gravity
      }

      dummy.position.set(posX, posY, posZ)
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()

      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[0.04, 0]} />
      <meshBasicMaterial color="#ff1a1a" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  )
}
