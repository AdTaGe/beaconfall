import {
  BufferAttribute, BufferGeometry, Camera, CustomBlending, Mesh, NoBlending, OneFactor, OneMinusSrcAlphaFactor,
  PlaneGeometry, Points, Scene, ShaderMaterial, TextureLoader, Vector2, Vector4, WebGLRenderer,
} from 'three';
import beamGlsl from './shaders/beam.glsl?raw';
import creatureFrag from './shaders/creature.frag.glsl?raw';
import fogFrag from './shaders/fog.frag.glsl?raw';

const QUAD_VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DUST_VERT = `${beamGlsl}
attribute vec3 seed;
uniform float uTime;
uniform float uDpr;
varying float vA;
void main() {
  vec2 p = seed.xy * uRes + vec2(sin(uTime * 0.3 + seed.z * 40.0) * 24.0, -uTime * (5.0 + seed.z * 9.0));
  p = mod(p, uRes);
  vA = beamCone(p) * (0.55 + 0.45 * sin(uTime * (1.0 + seed.z * 2.0) + seed.z * 90.0));
  gl_PointSize = (1.2 + seed.z * 2.2) * uDpr;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
}`;
const DUST_FRAG = `varying float vA;
void main() {
  float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * vA;
  gl_FragColor = vec4(vec3(1.0, 0.9, 0.72) * a * 0.9, 0.0);
}`;

const DUST = 300;
const LAMP = [0.507, 0.294]; // lamp centre in lighthouse.webp
const EYE = new Vector2(0.49, 0.33); // clouded eye in tidemother.webp
const ARC = [(-10 * Math.PI) / 180, (80 * Math.PI) / 180];

/** Element box and the rect object-fit: contain actually paints, relative to `origin`. */
function measure(img: HTMLImageElement, origin: DOMRect) {
  const r = img.getBoundingClientRect();
  const s = Math.min(r.width / +img.getAttribute('width')!, r.height / +img.getAttribute('height')!);
  const w = +img.getAttribute('width')! * s;
  const h = +img.getAttribute('height')! * s;
  const [px, py] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
  const x = r.left - origin.left;
  const y = r.top - origin.top;
  return { box: [x, y, r.width, r.height], art: [x + (r.width - w) * px, y + (r.height - h) * py, w, h] };
}

type Opts = { onFallback?: () => void };

export function createHeroScene(canvas: HTMLCanvasElement, opts: Opts = {}) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  try {
    return setup(canvas, renderer, opts);
  } catch (e) {
    renderer.dispose();
    renderer.forceContextLoss();
    throw e;
  }
}

function setup(canvas: HTMLCanvasElement, renderer: WebGLRenderer, opts: Opts) {
  const stage = canvas.parentElement!; // canvas and plates share this box; measure against it
  const hero = canvas.closest<HTMLElement>('.hero')!; // the stage is pointer-events: none, so listen here
  const creatureImg = stage.querySelector<HTMLImageElement>('.hero__plate--creature')!;
  const lighthouse = stage.querySelector<HTMLImageElement>('.hero__plate--lighthouse')!;
  const root = document.documentElement;

  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = true;

  const shared = {
    uRes: { value: new Vector2(1, 1) },
    uLamp: { value: new Vector2() },
    uAngle: { value: 1 },
    uDim: { value: 1 },
    uTime: { value: 0 },
  };
  const creatureMat = new ShaderMaterial({
    vertexShader: QUAD_VERT,
    fragmentShader: beamGlsl + creatureFrag,
    uniforms: {
      ...shared,
      uColor: { value: null },
      uDepth: { value: null },
      uBox: { value: new Vector4() },
      uArt: { value: new Vector4() },
      uPointer: { value: new Vector2() },
      uEye: { value: EYE },
      uGlint: { value: 0 },
    },
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
  const premultOver = { blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, depthTest: false, depthWrite: false };
  const fogMat = new ShaderMaterial({ vertexShader: QUAD_VERT, fragmentShader: beamGlsl + fogFrag, uniforms: shared, ...premultOver });
  const dustMat = new ShaderMaterial({
    vertexShader: DUST_VERT,
    fragmentShader: DUST_FRAG,
    uniforms: { ...shared, uDpr: { value: 1 } },
    ...premultOver,
    blendDst: OneFactor, // additive light, alpha untouched
  });

  const quad = new PlaneGeometry(2, 2);
  const seeds = new Float32Array(DUST * 3).map(() => Math.random());
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute('position', new BufferAttribute(new Float32Array(DUST * 3), 3));
  dustGeo.setAttribute('seed', new BufferAttribute(seeds, 3));

  const scene = new Scene();
  const creature = new Mesh(quad, creatureMat);
  const fog = new Mesh(quad, fogMat);
  const dust = new Points(dustGeo, dustMat);
  creature.renderOrder = 0;
  fog.renderOrder = 1;
  dust.renderOrder = 2;
  for (const o of [creature, fog, dust]) {
    o.frustumCulled = false;
    scene.add(o);
  }
  const camera = new Camera(); // vertex shaders write clip space directly

  let pointerIn = false;
  let angle = 1;
  let targetAngle = 1;
  const target = new Vector2();

  // layout
  let W = 1;
  let H = 1;
  let restAngle = 1;
  let scroll = 0;
  let base = { box: [0, 0, 0, 0], art: [0, 0, 0, 0] };
  function layout() {
    const r = stage.getBoundingClientRect();
    W = r.width;
    H = r.height;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    shared.uRes.value.set(W, H);
    dustMat.uniforms.uDpr.value = dpr;
    base = measure(creatureImg, r);
    const lh = measure(lighthouse, r).art;
    shared.uLamp.value.set(lh[0] + lh[2] * LAMP[0], lh[1] + lh[3] * LAMP[1]);
    restAngle = Math.atan2(shared.uLamp.value.y, 0.58 * W - shared.uLamp.value.x);
    if (!pointerIn) angle = restAngle;
    applyScroll();
  }
  function applyScroll() {
    const lift = scroll * 0.06 * H;
    creatureMat.uniforms.uBox.value.set(base.box[0], base.box[1] - lift, base.box[2], base.box[3]);
    creatureMat.uniforms.uArt.value.set(base.art[0], base.art[1] - lift, base.art[2], base.art[3]);
    shared.uDim.value = 1 - 0.85 * scroll;
  }

  // pointer
  const onMove = (e: PointerEvent) => {
    const r = stage.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    pointerIn = true;
    target.set((x / W) * 2 - 1, (y / H) * 2 - 1);
    const a = Math.atan2(shared.uLamp.value.y - y, x - shared.uLamp.value.x);
    targetAngle = Math.min(ARC[1], Math.max(ARC[0], a));
  };
  const onLeave = () => {
    pointerIn = false;
    target.set(0, 0);
  };

  // glint: a short double flicker every 6-11 s
  let nextGlint = 6 + Math.random() * 5;
  const glint = (t: number) => {
    const u = (t - nextGlint) / 0.9;
    if (u > 1) nextGlint = t + 6 + Math.random() * 5;
    return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u) * (0.6 + 0.4 * Math.sin(u * 37));
  };

  let time = 0;
  let last = 0;
  function frame(now: number) {
    time += Math.min((now - (last || now)) / 1000, 0.1);
    last = now;
    angle += ((pointerIn ? targetAngle : restAngle) - angle) * 0.06;
    shared.uAngle.value = angle;
    shared.uTime.value = time;
    creatureMat.uniforms.uPointer.value.lerp(target, 0.06);
    creatureMat.uniforms.uGlint.value = glint(time);
    renderer.render(scene, camera);
  }

  // run loop only while the hero is visible and the tab is shown
  let raf = 0;
  let onScreen = true;
  let ready = false;
  let disposed = false;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    frame(now);
  };
  function sync() {
    const want = ready && onScreen && !document.hidden && !disposed;
    if (want && !raf) {
      last = 0;
      raf = requestAnimationFrame(loop);
    } else if (!want && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }
  const io = new IntersectionObserver(([e]) => ((onScreen = e.isIntersecting), sync()));
  let resizeTimer = 0;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(layout, 150);
  };
  const onLost = () => {
    fallback();
    dispose(true);
  };
  const fail = () => {
    fallback();
    dispose();
  };
  function fallback() {
    root.classList.remove('has-webgl');
    canvas.hidden = true;
    opts.onFallback?.();
  }

  const loader = new TextureLoader();
  const srcs = [creatureImg.currentSrc || creatureImg.src, `${import.meta.env.BASE_URL}img/tidemother-depth.webp`];
  Promise.allSettled(srcs.map((src) => loader.loadAsync(src)))
    .then((results) => {
      const [color, depth] = results.map((r) => (r.status === 'fulfilled' ? r.value : null));
      if (disposed || !color || !depth) {
        color?.dispose();
        depth?.dispose();
        return disposed || fail();
      }
      for (const t of [color, depth]) t.flipY = false;
      creatureMat.uniforms.uColor.value = color;
      creatureMat.uniforms.uDepth.value = depth;
      canvas.hidden = false;
      layout();
      frame(performance.now());
      // swap only once the canvas holds a frame, so the <img> never blinks out
      root.classList.add('has-webgl');
      ready = true;
      sync();
    })
    .catch(fail);

  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerleave', onLeave);
  addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', onLost);
  io.observe(hero);

  function dispose(contextLost = false) {
    if (disposed) return;
    disposed = true;
    sync();
    clearTimeout(resizeTimer);
    io.disconnect();
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
    removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', sync);
    canvas.removeEventListener('webglcontextlost', onLost);
    creatureMat.uniforms.uColor.value?.dispose();
    creatureMat.uniforms.uDepth.value?.dispose();
    for (const d of [quad, dustGeo, creatureMat, fogMat, dustMat, renderer]) d.dispose();
    if (!contextLost) renderer.forceContextLoss(); // release the GL context now, not at GC
  }

  return {
    setScroll(p: number) {
      scroll = Math.min(1, Math.max(0, p));
      applyScroll();
    },
    dispose: fail,
  };
}
