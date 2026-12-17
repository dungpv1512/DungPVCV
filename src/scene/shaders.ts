/**
 * GLSL for the particle morph and the star field.
 * Written in GLSL ES 1.0 style; three.js translates it for WebGL2.
 * Spec: openspec/specs/particle-scene (morphing, scatter, pointer, ripple).
 */

export const SHAPE_SLOTS = 7;

/* 3D simplex noise — Ashima Arts / Stefan Gustavson (MIT). https://github.com/ashima/webgl-noise */
const SIMPLEX_NOISE = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

/** `position` holds shape 0; `aShape1…aShape6` hold the others. */
const shapeAttribute = (i: number) => (i === 0 ? 'position' : `aShape${i}`);

const blendShapes = Array.from(
  { length: SHAPE_SLOTS },
  (_, i) => `
  w = max(0.0, 1.0 - abs(uMorph - ${i}.0));
  if (w > 0.0) p += orient(${shapeAttribute(i)}, uSpin[${i}], uTilt[${i}]) * w;`,
).join('');

export const particleVertexShader = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform float uScatter;
uniform float uSize;
uniform float uFlow;
uniform float uRadius;
uniform vec2 uSpin[${SHAPE_SLOTS}];
uniform vec2 uTilt[${SHAPE_SLOTS}];
uniform vec3 uMouse;
uniform float uMouseStrength;
uniform vec3 uPulseOrigin;
uniform float uPulseAge;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;

${Array.from({ length: SHAPE_SLOTS - 1 }, (_, i) => `attribute vec3 aShape${i + 1};`).join('\n')}
attribute vec4 aRandom;

varying vec3 vColor;
varying float vAlpha;

${SIMPLEX_NOISE}

// Spin around Y (cos, sin), then tilt around X (cos, sin).
vec3 orient(vec3 p, vec2 spin, vec2 tilt) {
  p = vec3(p.x * spin.x + p.z * spin.y, p.y, -p.x * spin.y + p.z * spin.x);
  return vec3(p.x, p.y * tilt.x - p.z * tilt.y, p.y * tilt.y + p.z * tilt.x);
}

void main() {
  vec3 p = vec3(0.0);
  float w;
  ${blendShapes}

  // Scatter mid-transition (uniform branch: costs nothing at rest).
  if (uScatter > 0.001) {
    vec3 q = p * 0.7 + aRandom.xyz * 4.0;
    float t = uTime * 0.15;
    vec3 n = vec3(
      snoise(q + vec3(0.0, 0.0, t)),
      snoise(q + vec3(17.3, t, 3.1)),
      snoise(q + vec3(5.7, 11.1, t))
    );
    p += n * uScatter * (0.55 + aRandom.z * 0.9);
  }

  // Idle flow: tiny per-particle orbit.
  float phase = aRandom.y * 6.2831853;
  p += vec3(
    sin(uTime * (0.6 + aRandom.z) + phase),
    cos(uTime * (0.5 + aRandom.x) + phase * 1.3),
    sin(uTime * (0.4 + aRandom.w) + phase * 0.7)
  ) * uFlow;

  // Pointer repel (cylinder along the local z axis).
  vec2 d = p.xy - uMouse.xy;
  float dist = length(d);
  float force = (1.0 - smoothstep(0.0, 0.85, dist)) * uMouseStrength;
  p.xy += (dist > 0.0001 ? d / dist : vec2(0.0)) * force * 0.38;
  p.z += force * 0.3 * (aRandom.x - 0.5);

  // Click shockwave.
  if (uPulseAge < 3.0) {
    vec3 pd = p - uPulseOrigin;
    float pl = length(pd);
    float wave = exp(-pow((pl - uPulseAge * 2.4) * 3.2, 2.0)) * exp(-uPulseAge * 1.4);
    p += (pl > 0.0001 ? pd / pl : vec3(0.0)) * wave * 0.42;
  }

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.45 + aRandom.x * 1.1) * (1.0 + uScatter * 0.3) / -mv.z;

  float radial = clamp(length(p) / uRadius, 0.0, 1.0);
  vec3 color = mix(uColorA, uColorB, smoothstep(0.08, 1.0, radial + (aRandom.w - 0.5) * 0.35));
  color = mix(color, uColorC, step(0.94, aRandom.w) * 0.85);
  vColor = color;
  vAlpha = 0.72 + 0.28 * sin(uTime * (0.8 + aRandom.z * 2.2) + phase);
}
`;

export const particleFragmentShader = /* glsl */ `
uniform float uIntensity;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  // Bright core + long soft tail: additive blending turns dense areas into glow.
  float strength = clamp(0.05 / max(d, 0.0001) - 0.1, 0.0, 1.0);
  if (strength < 0.01) discard;
  gl_FragColor = vec4(vColor, strength * vAlpha * uIntensity);
}
`;

export const starVertexShader = /* glsl */ `
uniform float uTime;
uniform float uPixelRatio;
attribute float aSeed;
varying float vAlpha;

void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = (1.0 + aSeed * 2.2) * uPixelRatio;
  vAlpha = 0.3 + 0.7 * (0.5 + 0.5 * sin(uTime * (0.4 + aSeed * 1.6) + aSeed * 40.0));
}
`;

export const starFragmentShader = /* glsl */ `
uniform float uOpacity;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  if (d > 0.5) discard;
  gl_FragColor = vec4(vec3(0.86, 0.88, 1.0), smoothstep(0.5, 0.0, d) * vAlpha * uOpacity);
}
`;
