// Shared beam cone. Coordinates are CSS px of the hero, y down.
uniform vec2 uRes;
uniform vec2 uLamp;
uniform float uAngle; // radians above horizontal
uniform float uDim;

float beamCone(vec2 p) {
  vec2 v = p - uLamp;
  float d = length(v);
  float a = acos(clamp(dot(v / max(d, 1e-3), vec2(cos(uAngle), -sin(uAngle))), -1.0, 1.0));
  float cone = 1.0 - smoothstep(0.05, 0.3, a);
  return cone * exp(-d / (0.9 * uRes.y)) * uDim;
}
