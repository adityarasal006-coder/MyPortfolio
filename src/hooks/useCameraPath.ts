import { useMemo } from 'react'
import * as THREE from 'three'

export function useCameraPath() {
  const { curve, lookAtPoints } = useMemo(() => {
    // 10-point spline through 60m+ cinematic room
    const points = [
      new THREE.Vector3(0, 2.5, 30),     // Entry — looking into darkness
      new THREE.Vector3(-1, 2.8, 24),    // Hero zone — name visible
      new THREE.Vector3(-3, 3.2, 16),    // Drift left past name
      new THREE.Vector3(3, 2.5, 10),     // Approach desk (about)
      new THREE.Vector3(0, 3, 4),        // Arsenal / skills corridor
      new THREE.Vector3(-6, 3.2, -2),    // Gallery left wall
      new THREE.Vector3(6, 3.2, -8),     // Gallery right wall
      new THREE.Vector3(0, 3, -14),      // Transition zone
      new THREE.Vector3(-2, 2.8, -20),   // Poetry zone (darker, purple)
      new THREE.Vector3(0, 2.5, -28),    // Contact — face the neon sign
    ]

    const lookAts = [
      new THREE.Vector3(0, 2, 10),    // Into the room
      new THREE.Vector3(0, 2.5, 18),  // At the floating name
      new THREE.Vector3(2, 2, 8),     // Toward desk
      new THREE.Vector3(0, 2, 2),     // Desk
      new THREE.Vector3(0, 2.5, -4),  // Arsenal
      new THREE.Vector3(-4, 2, -6),   // Gallery left
      new THREE.Vector3(4, 2, -12),   // Gallery right
      new THREE.Vector3(0, 2, -18),   // Transition
      new THREE.Vector3(0, 2.5, -24), // Poem
      new THREE.Vector3(0, 3, -34),   // Neon sign
    ]

    const c = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5)
    return { curve: c, lookAtPoints: lookAts }
  }, [])

  const getPositionAt = (t: number): THREE.Vector3 => {
    return curve.getPointAt(Math.min(Math.max(t, 0), 1))
  }

  const getLookAtAt = (t: number): THREE.Vector3 => {
    const idx = t * (lookAtPoints.length - 1)
    const lower = Math.floor(idx)
    const upper = Math.min(lower + 1, lookAtPoints.length - 1)
    const frac = idx - lower
    return new THREE.Vector3().lerpVectors(lookAtPoints[lower], lookAtPoints[upper], frac)
  }

  return { curve, getPositionAt, getLookAtAt }
}
