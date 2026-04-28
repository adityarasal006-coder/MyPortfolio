import { useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { FilmPass } from 'three/examples/jsm/postprocessing/FilmPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import * as THREE from 'three'

const ChromaticAberrationShader = {
  uniforms: {
    tDiffuse: { value: null },
    offset: { value: new THREE.Vector2(0.0025, 0.0025) }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 offset;
    varying vec2 vUv;

    void main() {
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `
}

export default function PostProcessing() {
  const { gl, scene, camera, size } = useThree()
  
  const composer = useMemo(() => {
    const comp = new EffectComposer(gl)
    
    // 1. RenderPass
    const renderPass = new RenderPass(scene, camera)
    comp.addPass(renderPass)

    // 2. UnrealBloomPass(resolution, strength:0.75, radius:0.4, threshold:0.12)
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(size.width, size.height),
      0.75, 0.4, 0.12
    )
    comp.addPass(bloomPass)

    // 3. FilmPass(noiseIntensity:0.25, scanlinesIntensity:0.04, scanlinesCount:648)
    const filmPass = new FilmPass(0.25, 0.04, 648, 0)
    comp.addPass(filmPass)

    // 4. Chromatic Aberration Shader
    const chromaticPass = new ShaderPass(ChromaticAberrationShader)
    comp.addPass(chromaticPass)

    return comp
  }, [gl, scene, camera, size])

  useEffect(() => {
    if (size.width > 0 && size.height > 0) {
      composer.setSize(size.width, size.height)
    }
  }, [composer, size])

  useFrame(() => {
    if (size.width > 0) {
      composer.render()
    }
  }, 1) // High priority render hijack

  return null
}
