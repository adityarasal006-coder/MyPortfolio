import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useCameraPath } from '../../hooks/useCameraPath'

interface CameraRigProps {
  progress: number
}

export default function CameraRig({ progress }: CameraRigProps) {
  const { getPositionAt, getLookAtAt } = useCameraPath()
  const targetPos = useRef(new THREE.Vector3(0, 2.5, 30))
  const targetLookAt = useRef(new THREE.Vector3(0, 1.8, 0))
  const currentPos = useRef(new THREE.Vector3(0, 2.5, 30))
  const currentLookAt = useRef(new THREE.Vector3(0, 1.8, 0))
  const mouseTarget = useRef({ x: 0, y: 0 })
  const mouseCurrent = useRef({ x: 0, y: 0 })
  const breathPhase = useRef(0)
  const { gl } = useThree()

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseTarget.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [gl])

  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime()
    
    // Get spline targets
    const desiredPos = getPositionAt(progress)
    const desiredLookAt = getLookAtAt(progress)

    // Smooth lerp with WEIGHT (the lag = cinematic feel)
    targetPos.current.lerp(desiredPos, 0.04)
    targetLookAt.current.lerp(desiredLookAt, 0.03)

    // Mouse drift (smooth follow)
    mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.02
    mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.02

    // Breathing animation — subtle up/down sway
    breathPhase.current = Math.sin(t * 0.4) * 0.08

    // Compose final camera position
    currentPos.current.x += (targetPos.current.x + mouseCurrent.current.x * 0.6 - currentPos.current.x) * 0.035
    currentPos.current.y += (targetPos.current.y + mouseCurrent.current.y * 0.25 + breathPhase.current - currentPos.current.y) * 0.035
    currentPos.current.z += (targetPos.current.z - currentPos.current.z) * 0.04

    // Floor clamp
    if (currentPos.current.y < 1.2) currentPos.current.y = 1.2

    // Compose look-at with subtle mouse influence
    currentLookAt.current.x += (targetLookAt.current.x + mouseCurrent.current.x * 0.3 - currentLookAt.current.x) * 0.025
    currentLookAt.current.y += (targetLookAt.current.y - currentLookAt.current.y) * 0.03
    currentLookAt.current.z += (targetLookAt.current.z - currentLookAt.current.z) * 0.03

    camera.position.copy(currentPos.current)
    camera.lookAt(currentLookAt.current)
  })

  return null
}
