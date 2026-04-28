import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Room from '../Room/Room'
import CameraRig from './CameraRig'
import PostProcessing from '../PostProcessing/PostProcessing'

interface SceneProps {
  scrollProgress: number
}

export default function Scene({ scrollProgress }: SceneProps) {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 2, 48], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={['#080810']} />
        
        <Suspense fallback={null}>
          <CameraRig scrollProgress={scrollProgress} />
          <Room />
          <PostProcessing />
        </Suspense>
      </Canvas>
    </div>
  )
}
