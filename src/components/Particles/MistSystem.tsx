import { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

const COUNT = 600

export default function MistSystem() {
  const ref = useRef<THREE.Points>(null)

  const { positions, sizes, speeds } = useMemo(() => {
    const p = new Float32Array(COUNT * 3)
    const s = new Float32Array(COUNT)
    const sp = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      // Ground level mist
      p[i * 3] = (Math.random() - 0.5) * 30
      p[i * 3 + 1] = Math.random() * 1.5 // Low to ground
      p[i * 3 + 2] = (Math.random() - 0.5) * 80

      s[i] = Math.random() * 0.2 + 0.08  // Larger = foggier
      sp[i] = Math.random() * 0.15 + 0.03
    }
    return { positions: p, sizes: s, speeds: sp }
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
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          uniform float uPR;
          attribute float aSize;
          attribute float aSpeed;
          varying float vAlpha;

          void main() {
            vec3 pos = position;
            // Very slow drift upward
            pos.y = mod(pos.y + uTime * aSpeed, 2.0);
            // Lateral drift
            pos.x += sin(uTime * 0.15 + position.z * 0.08) * 0.5;
            pos.z += cos(uTime * 0.12 + position.x * 0.06) * 0.3;

            vec4 mv = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = max(aSize * uPR * (300.0 / -mv.z), 1.0);

            float d = length(mv.xyz);
            // Mist fades at distance and at top
            vAlpha = clamp(1.0 - d / 30.0, 0.0, 0.12) * (1.0 - pos.y / 2.0);
          }
        `}
        fragmentShader={`
          varying float vAlpha;

          void main() {
            float d = length(gl_PointCoord - 0.5);
            if (d > 0.5) discard;
            float a = pow(1.0 - d * 2.0, 1.5) * vAlpha;
            gl_FragColor = vec4(0.7, 0.75, 0.85, a);
          }
        `}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
