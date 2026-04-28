import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useCameraPath } from '../../hooks/useCameraPath'
import { useRef } from 'react'

export default function CameraRig({ scrollProgress }: { scrollProgress: number }) {
  const { camera } = useThree()
  const curve = useCameraPath()
  const lookAtTarget = useRef(new THREE.Vector3(0, 1.5, 0))

  useFrame(() => {
    // Determine exact position on spline
    const safeProgress = Math.max(0, Math.min(1, scrollProgress))
    const point = curve.getPointAt(safeProgress)
    
    // Smooth damp camera position to spline
    camera.position.lerp(point, 0.08)

    // Calculate dynamic lookAt targets based on GSAP scroll sections!
    const target = new THREE.Vector3()
    
    if (scrollProgress < 0.2) {
      // Hero (0-0.2)
      target.set(0, 1.5, 0)
    } else if (scrollProgress < 0.4) {
      // About (0.2-0.4)
      target.set(2, 2, 10)
    } else if (scrollProgress < 0.6) {
      // Projects (0.4-0.6)
      target.set(camera.position.x, 2.5, 0) // Always look perfectly straight at the wall
    } else if (scrollProgress < 0.8) {
      // Skills (0.6-0.8)
      target.set(0, 2, -15)
    } else {
      // Contact (0.8-1.0)
      target.set(0, 1, -60)
    }

    lookAtTarget.current.lerp(target, 0.05)
    camera.lookAt(lookAtTarget.current)
  })

  return null
}
