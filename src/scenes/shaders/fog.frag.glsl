uniform float uTime;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return s;
}

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 q = p / uRes.y * 2.6;
  float t = uTime * 0.03;
  float n = fbm(q + vec2(t, t * 0.35) + 0.8 * noise(q * 0.6 - vec2(t * 0.6, 0.0))); // 6 noise octaves per pixel in total

  float cone = beamCone(p);
  float y = p.y / uRes.y;
  float dens = 0.06 + 0.94 * smoothstep(0.4, 1.0, y);
  float fa = clamp(n * n * 1.8, 0.0, 1.0) * dens * (1.0 - 0.75 * cone) * uDim * 0.16;

  float d = length(p - uLamp);
  vec3 beamCol = mix(vec3(0.906, 0.761, 0.522), vec3(0.757, 0.612, 0.380), clamp(d / uRes.y, 0.0, 1.0));
  // light scatters off the haze, so the beam carries the fog's texture
  vec3 beam = beamCol * (cone * (0.6 + 0.75 * n) + exp(-d / (0.05 * uRes.x)) * 0.5 * uDim);

  gl_FragColor = vec4(vec3(0.561, 0.878, 0.769) * fa + beam, fa);
}
