uniform sampler2D uColor;
uniform sampler2D uDepth;
uniform vec4 uBox;     // <img> element box (mask space), CSS px
uniform vec4 uArt;     // drawn artwork rect inside it (object-fit: contain)
uniform vec2 uPointer; // -1..1, 0 at rest
uniform vec2 uEye;     // eye position in artwork uv
uniform float uTime;
uniform float uGlint;
varying vec2 vUv;

void main() {
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uRes;
  vec2 uv = (p - uArt.xy) / uArt.zw;
  float breathe = 1.0 + 0.012 * sin(uTime * 6.2831853 / 7.0);
  uv = (uv - uEye) / breathe + uEye;
  uv -= texture2D(uDepth, uv).r * uPointer * 0.025;

  vec4 col = texture2D(uColor, uv);
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  // same mask as the <img> CSS: 12% side ramps, 8% top / 12% bottom ramps
  vec2 m = (p - uBox.xy) / uBox.zw;
  float mask = clamp(m.x / 0.12, 0.0, 1.0) * clamp((1.0 - m.x) / 0.12, 0.0, 1.0)
             * clamp(m.y / 0.08, 0.0, 1.0) * clamp((1.0 - m.y) / 0.12, 0.0, 1.0);

  vec3 rgb = col.rgb * (1.0 + 0.5 * beamCone(p));
  vec2 e = uv - uEye;
  rgb += vec3(0.75, 0.96, 0.86) * exp(-dot(e, e) / 0.0009) * uGlint * 0.3;

  float a = col.a * inside * mask;
  gl_FragColor = vec4(rgb * a, a);
}
