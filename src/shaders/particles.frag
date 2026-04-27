// Soft radial gradient particles with color and alpha

varying float vAlpha;
varying vec3 vColor;

void main() {
  // Radial gradient — soft circle
  float dist = length(gl_PointCoord - vec2(0.5));
  float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
  alpha *= vAlpha;
  
  if (alpha < 0.01) discard;
  
  gl_FragColor = vec4(vColor, alpha);
}
