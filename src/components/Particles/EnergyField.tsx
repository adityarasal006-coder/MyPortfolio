import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

const COUNT = 400

export default function EnergyField() {
  const ref = useRef<THREE.Points>(null)

  const { positions, sizes, colors, phases } = useMemo(() => {
    const p = new Float32Array(COUNT * 3)
    const s = new Float32Array(COUNT)
    const c = new Float32Array(COUNT * 3)
    const ph = new Float32Array(COUNT)

    const cG = new THREE.Color('#00ff88')
    const cB = new THREE.Color('#4488ff')
    const cC = new THREE.Color('#00ddff')

    for (let i = 0; i < COUNT; i++) {
      // Spherical distribution
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 2.5 + Math.random() * 1.5
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) + 2.5
      p[i * 3 + 2] = r * Math.cos(phi) + 24

      s[i] = Math.random() * 0.04 + 0.015
      ph[i] = Math.random() * Math.PI * 2

      const rand = Math.random()
      const col = rand < 0.5 ? cG : rand < 0.8 ? cB : cC
      c[i * 3] = col.r
      c[i * 3 + 1] = col.g
      c[i * 3 + 2] = col.b
    }
    return { positions: p, sizes: s, colors: c, phases: ph }
  }, [])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPR: { value: Math.min(window.devicePixelRatio, 2) },
  }), [])

  useFrame(({ clock }) => {
    if (ref.current) {
      (ref.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime()
      // Slow orbit rotation
      ref.current.rotation.y = clock.getElapsedTime() * 0.08
    }
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={COUNT} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aColor" count={COUNT} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-aPhase" count={COUNT} array={phases} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          varying float vAlpha;
          varying vec3 vColor;
          uniform float uTime;
          uniform float uPR;
          attribute float aSize;
          attribute vec3 aColor;
          attribute float aPhase;

          void main() {
            vec3 pos = position;
            // Breathing scale
            float breath = 1.0 + sin(uTime * 0.8 + aPhase) * 0.15;
            pos *= breath;
            // Sine wobble per particle
            pos.y += sin(uTime * 1.2 + aPhase * 3.0) * 0.15;

            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = max(aSize * uPR * (200.0 / -mv.z), 0.5);

            float d = length(mv.xyz);
            vAlpha = clamp(1.0 - d / 25.0, 0.1, 0.8);
            vColor = aColor;
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          varying vec3 vColor;

          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float a = pow(1.0 - d * 2.0, 2.0) * vAlpha;
            gl_FragColor = vec4(vColor, a);
          }
        `}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
