import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Text, Float } from '@react-three/drei'

export default function FloatingIdentity() {
  const codeRef = useRef<THREE.Mesh>(null)
  const nameRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    // Code panel gentle sway
    if (codeRef.current) {
      codeRef.current.rotation.y = Math.sin(t * 0.3) * 0.05
      codeRef.current.position.y = 3.5 + Math.sin(t * 0.5) * 0.1
    }
  })

  return (
    <group>
      {/* ═══ FLOATING NAME — hero zone ═══ */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
        <group ref={nameRef} position={[0, 3, 24]}>
          <Text
            fontSize={2.2}
            font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff2"
            color="#e8e8f0"
            anchorX="center"
            anchorY="middle"
            position={[0, 0.8, 0]}
            letterSpacing={0.15}
          >
            ADITYA
            <meshStandardMaterial
              color="#e8e8f0"
              metalness={0.6}
              roughness={0.3}
            />
          </Text>
          <Text
            fontSize={2.2}
            font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff2"
            color="#00ff88"
            anchorX="center"
            anchorY="middle"
            position={[0, -1.2, 0]}
            letterSpacing={0.15}
          >
            RASAL.
            <meshStandardMaterial
              color="#00ff88"
              emissive="#00ff88"
              emissiveIntensity={1.5}
              toneMapped={false}
              metalness={0.4}
              roughness={0.2}
            />
          </Text>
          {/* Name glow light */}
          <pointLight position={[0, 0, 1]} color="#00ff88" intensity={1.0} distance={8} decay={2} />
        </group>
      </Float>

      {/* ═══ FLOATING CODE PANEL — about/desk zone ═══ */}
      <mesh ref={codeRef} position={[3, 3.5, 12]} rotation={[0, -0.3, 0]}>
        <planeGeometry args={[2.5, 1.8]} />
        <meshStandardMaterial
          color="#0a0a18"
          emissive="#00ff88"
          emissiveIntensity={0.08}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Code text on panel */}
      <Text
        position={[3, 3.8, 12.02]}
        rotation={[0, -0.3, 0]}
        fontSize={0.09}
        color="#00ff88"
        anchorX="left"
        anchorY="top"
        maxWidth={2.2}
        lineHeight={1.8}
        font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPVmUsaaDhw.woff2"
      >
{`const aditya = {
  role: "creative.developer",
  stack: ["HTML", "CSS", "C++",
          "Java", "Blender"],
  fuel: "espresso ☕",
  mood: "building_worlds",
  status: "ALWAYS_LEARNING"
};`}
      </Text>
      <pointLight position={[3, 3.5, 12.5]} color="#00ff88" intensity={0.4} distance={4} decay={2} />

      {/* ═══ FLOATING POEM — poetry zone ═══ */}
      <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.2}>
        <group position={[0, 3, -20]}>
          <Text
            fontSize={0.35}
            color="#cc44ff"
            anchorX="center"
            anchorY="middle"
            position={[0, 0.5, 0]}
            font="https://fonts.gstatic.com/s/notosansdevanagari/v26/TuGOUVpzXI5FBtUq5a8bjKYTZjtRU6Sgv3NaV_SNmI0b6w.woff2"
          >
            कोड और कविता
            <meshStandardMaterial
              color="#cc44ff"
              emissive="#cc44ff"
              emissiveIntensity={2}
              toneMapped={false}
            />
          </Text>
          <pointLight position={[0, 0.5, 0.5]} color="#cc44ff" intensity={0.8} distance={6} decay={2} />
        </group>
      </Float>

      {/* ═══ CONTACT ZONE NEON SIGN ═══ */}
      <Float speed={0.6} rotationIntensity={0.02} floatIntensity={0.15}>
        <group position={[0, 4, -30]}>
          <Text
            fontSize={0.8}
            font="https://fonts.gstatic.com/s/outfit/v11/QGYyz_MVcBeNP4NjuGObqx1XmO1I4TC0C4G-EiAou6Y.woff2"
            color="#ff2a2a"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.1}
          >
            LET'S BUILD.
            <meshStandardMaterial
              color="#ff2a2a"
              emissive="#ff2a2a"
              emissiveIntensity={2.5}
              toneMapped={false}
            />
          </Text>
          <pointLight position={[0, 0, 1]} color="#ff2a2a" intensity={1.5} distance={10} decay={2} />
        </group>
      </Float>
    </group>
  )
}
