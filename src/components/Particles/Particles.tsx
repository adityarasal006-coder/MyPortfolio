import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

const COUNT = 14000

export default function Particles() {
  const ref = useRef<THREE.Points>(null)

  const { positions, sizes, speeds, colors } = useMemo(() => {
    const p = new Float32Array(COUNT * 3)
    const s = new Float32Array(COUNT)
    const sp = new Float32Array(COUNT)
    const c = new Float32Array(COUNT * 3)

    const cGreen = new THREE.Color('#00ff88')
    const cBlue = new THREE.Color('#4488ff')
    const cCyan = new THREE.Color('#00ddff')
    const cWhite = new THREE.Color('#eeeeff')
    const cGold = new THREE.Color('#ffcc66')

    for (let i = 0; i < COUNT; i++) {
      p[i * 3] = (Math.random() - 0.5) * 32
      p[i * 3 + 1] = Math.random() * 10
      p[i * 3 + 2] = (Math.random() - 0.5) * 85

      s[i] = Math.random() * 0.06 + 0.008
      sp[i] = Math.random() * 0.4 + 0.08

      const r = Math.random()
      let col: THREE.Color
      if (r < 0.5) col = cWhite
      else if (r < 0.72) col = cGreen
      else if (r < 0.86) col = cBlue
      else if (r < 0.94) col = cCyan
      else col = cGold

      c[i * 3] = col.r
      c[i * 3 + 1] = col.g
      c[i * 3 + 2] = col.b
    }
    return { positions: p, sizes: s, speeds: sp, colors: c }
  }, [])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPR: { value: Math.min(window.devicePixelRatio, 2) },
  }), [])

  useFrame(({ clock }) => {
    if (ref.current) {
      (ref.current.material as THREE.ShaderMaterial).uniforms.uTime.value = clock.getElapsedTime()
    }
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aSize" count={COUNT} array={sizes} itemSize={1} />
        <bufferAttribute attach="attributes-aSpeed" count={COUNT} array={speeds} itemSize={1} />
        <bufferAttribute attach="attributes-aColor" count={COUNT} array={colors} itemSize={3} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          varying float vAlpha;
          varying vec3 vColor;
          uniform float uTime;
          uniform float uPR;
          attribute float aSize;
          attribute float aSpeed;
          attribute vec3 aColor;

          void main() {
            vec3 pos = position;
            // Gentle upward drift + micro turbulence
            pos.y = mod(pos.y + uTime * aSpeed * 0.08, 10.0);
            pos.x += sin(uTime * 0.25 + position.z * 0.15 + position.y * 0.5) * 0.12;
            pos.z += cos(uTime * 0.2 + position.x * 0.12) * 0.08;

            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = max(aSize * uPR * (220.0 / -mv.z), 0.5);

            float d = length(mv.xyz);
            vAlpha = clamp(1.0 - d / 40.0, 0.03, 0.55);
            vColor = aColor;
          }
        `}
        fragmentShader={`
          varying float vAlpha;
          varying vec3 vColor;

          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float a = (1.0 - d * 2.0);
            a = a * a * vAlpha; // quadratic falloff = softer glow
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
