import { useMemo, useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'

// --- The Apex Paradigm: The Event Horizon & Demon Tear ---
const ApexShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVelocity: { value: 0 },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uResolution: { value: new THREE.Vector2(1, 1) }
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
    uniform float uTime;
    uniform float uVelocity;
    uniform vec2 uPointer;
    uniform vec2 uResolution;
    varying vec2 vUv;

    // --- Highly Optimized 2D Simplex Noise ---
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx);
        vec2 i1; i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
        m = m*m; m = m*m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5; vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox; m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g; g.x  = a0.x  * x0.x  + h.x  * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = vUv;
      float aspect = uResolution.x / uResolution.y;
      
      // 1. Unprecedented Mechanics: The Localized Gravity Well (Event Horizon)
      // Correcting UVs for aspect ratio so the gravity circle isn't stretched
      vec2 aspectUv = vec2(uv.x * aspect, uv.y);
      vec2 aspectPointer = vec2(uPointer.x * aspect, uPointer.y);
      
      float distToPointer = distance(aspectUv, aspectPointer);
      
      // The Black Hole Math: space bends violently near the cursor, and falls off sharply
      float gravityStrength = 0.15;
      float gravityRadius = 0.3;
      float gravityPull = smoothstep(gravityRadius, 0.0, distToPointer) * gravityStrength;
      
      // Suck pixels toward the pointer, then apply a slight spin/swirl
      vec2 gravityDir = normalize(aspectUv - aspectPointer);
      vec2 spinVector = vec2(-gravityDir.y, gravityDir.x) * (gravityPull * 0.5);
      vec2 finalUv = uv - (gravityDir * gravityPull) + spinVector;

      // 2. The Demon Tear Shader (Scroll Velocity)
      // Space burns up procedurally when scrolling fast
      float vNorm = clamp(uVelocity, 0.0, 1.0);
      float tearNoise = snoise(finalUv * 6.0 + uTime * 2.0) * vNorm;
      
      // Create violent horizontal rips instead of gentle ripples
      finalUv.x += tearNoise * 0.15 * smoothstep(0.0, 0.5, abs(sin(uv.y * 50.0 + uTime)));

      // 3. Volumetric Chromatic Aberration
      // Extremely high at the edge of the gravity well and heavily influenced by tearing
      float shiftStrength = (gravityPull * 0.6) + (vNorm * 0.06) + 0.002;
      vec2 offset = vec2(shiftStrength, 0.0);
      
      float cr = texture2D(tDiffuse, finalUv + offset).r;
      float cg = texture2D(tDiffuse, finalUv).g;
      float cb = texture2D(tDiffuse, finalUv - offset).b;

      vec3 color = vec3(cr, cg, cb);

      // Deep Space / Demon Overlay based on velocity
      // The faster you scroll, the more the void bleeds raw crimson from the rip
      color += vec3(0.8, 0.0, 0.1) * (abs(tearNoise) * 0.5);

      // Organic Cinematic grain
      float grain = fract(sin(dot(uv.xy + uTime, vec2(12.9898,78.233))) * 43758.5453123);
      color += (grain - 0.5) * 0.04;

      // Darken edges mathematically for cinematic claustrophobia
      float vignette = distance(uv, vec2(0.5));
      color *= smoothstep(0.8, 0.2, vignette * 1.2);

      gl_FragColor = vec4(color, 1.0);
    }
  `
}

interface PostProcessingProps {
  velocity: number
}

export default function CustomPostProcessing({ velocity }: PostProcessingProps) {
  const { gl, scene, camera, size } = useThree()
  
  // Create an internal state ref to smoothly damp pointer targeting
  const pointerState = useRef(new THREE.Vector2(0.5, 0.5))
  
  const composer = useMemo(() => {
    const comp = new EffectComposer(gl)
    const renderPass = new RenderPass(scene, camera)
    comp.addPass(renderPass)

    const cinematicPass = new ShaderPass(ApexShader)
    comp.addPass(cinematicPass)
    
    return { comp, cinematicPass }
  }, [gl, scene, camera])

  useEffect(() => {
    composer.comp.setSize(size.width, size.height)
    composer.cinematicPass.uniforms.uResolution.value.set(size.width, size.height)
  }, [composer, size])

  // Overwrite render loop perfectly with the Apex logic
  useFrame((state) => {
    // Inject Time
    composer.cinematicPass.uniforms.uTime.value = state.clock.elapsedTime
    
    // Inject and Smooth Native React-Three-Fiber Pointer Coordinates
    // pointer is -1 to 1. We map it to 0 to 1 for shader texture space
    const targetX = (state.pointer.x + 1) / 2
    const targetY = (state.pointer.y + 1) / 2
    pointerState.current.lerp(new THREE.Vector2(targetX, targetY), 0.15)
    composer.cinematicPass.uniforms.uPointer.value.copy(pointerState.current)

    // Smooth damp the physical scroll velocity
    const targetVelocity = Math.min(Math.abs(velocity) / 25, 1.2)
    composer.cinematicPass.uniforms.uVelocity.value = THREE.MathUtils.lerp(
      composer.cinematicPass.uniforms.uVelocity.value,
      targetVelocity,
      0.1
    )
    
    composer.comp.render()
  }, 1)

  return null
}
