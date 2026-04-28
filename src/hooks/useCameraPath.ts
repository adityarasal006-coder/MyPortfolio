import { useMemo } from 'react'
import * as THREE from 'three'

// The exact path detailed in the Master Prompt Room
export function useCameraPath() {
  return useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 2, 48),    // 0: Hero
      new THREE.Vector3(-4, 2.5, 22), // 1: About approach
      new THREE.Vector3(-10, 2.5, 8), // 2: Projects Start
      new THREE.Vector3(0, 2.5, 8),   // 3: Projects Mid
      new THREE.Vector3(10, 2.5, 8),  // 4: Projects End
      new THREE.Vector3(8, 3, -5),    // 5: Skills
      new THREE.Vector3(0, 2.5, -45), // 6: Contact Approach
      new THREE.Vector3(0, 2.5, -55)  // 7: Contact Rest
    ])
    
    // Smooth the curve
    curve.tension = 0.5;
    curve.closed = false;
    
    return curve
  }, [])
}
