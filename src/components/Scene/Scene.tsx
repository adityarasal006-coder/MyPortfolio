import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import Room from '../Room/Room'
import Particles from '../Particles/Particles'
import EnergyField from '../Particles/EnergyField'
import MistSystem from '../Particles/MistSystem'
import CameraRig from './CameraRig'
import FloatingIdentity from '../Room/FloatingIdentity'

interface SceneProps {
  progress: number
}

export default function Scene({ progress }: SceneProps) {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{
          fov: 55,
          near: 0.1,
          far: 300,
          position: [0, 2.5, 30],
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
          outputColorSpace: THREE.SRGBColorSpace,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        dpr={[1, 1.5]}
        shadows="soft"
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true
          gl.shadowMap.type = THREE.PCFSoftShadowMap
          gl.setClearColor('#050509', 1)
        }}
      >
        {/* Deep cinematic fog — objects dissolve into darkness */}
        <fog attach="fog" args={['#050509', 8, 48]} />
        
        <CameraRig progress={progress} />
        <Room />
        <FloatingIdentity />
        <Particles />
        <EnergyField />
        <MistSystem />
      </Canvas>
    </div>
  )
}
