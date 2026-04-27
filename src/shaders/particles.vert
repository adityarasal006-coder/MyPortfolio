// Custom vertex shader for floating particles
// Particles drift upward with lateral sine wobble

varying float vAlpha;
varying vec3 vColor;

uniform float uTime;
uniform float uPixelRatio;

attribute float aSize;
attribute float aSpeed;
attribute vec3 aColor;

void main() {
  vec3 pos = position;
  
  // Drift upward
  pos.y += mod(uTime * aSpeed * 0.3, 18.0);
  
  // Lateral sine wobble
  pos.x += sin(uTime * 0.5 + position.y * 0.3) * 0.8;
  pos.z += cos(uTime * 0.4 + position.x * 0.2) * 0.6;
  
  vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;
  
  gl_Position = projectedPosition;
  
  // Size attenuation
  float sizeAtten = (1.0 / -viewPosition.z);
  gl_PointSize = aSize * uPixelRatio * 100.0 * sizeAtten;
  gl_PointSize = max(gl_PointSize, 1.0);
  
  // Distance-based alpha fade
  float dist = length(viewPosition.xyz);
  vAlpha = smoothstep(30.0, 5.0, dist) * 0.6;
  vColor = aColor;
}
