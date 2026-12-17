/**
 * Full-screen Three.js particle scene that morphs into one shape per section.
 * Spec: openspec/specs/particle-scene.
 *
 * Loaded lazily from main.ts (separate chunk). Create with `await ParticleScene.create(...)`;
 * it returns null when WebGL2 is unavailable so the page keeps its CSS background.
 */
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Group,
  PerspectiveCamera,
  Plane,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { FrameRateGovernor, detectTier, qualityFor, readDeviceSignals, type QualitySettings } from './quality';
import { SCENE_SECTIONS, type ShapeId } from './sections';
import {
  SHAPE_SLOTS,
  particleFragmentShader,
  particleVertexShader,
  starFragmentShader,
  starVertexShader,
} from './shaders';
import {
  SHAPE_RADIUS,
  blocksShape,
  coreShape,
  galaxyShape,
  glyphShape,
  helixShape,
  mulberry32,
  starShape,
  type Rng,
} from './shapes';
import { ScrollDriver, WIDE_MIN_WIDTH } from './scrollDriver';

const FOV = 45;
const CAMERA_Z = 7;
/** World-space height visible at z = 0. */
const VIEW_HEIGHT = 2 * Math.tan((FOV * Math.PI) / 360) * CAMERA_Z;
const GLYPH_FONT = '"Space Grotesk Variable", "Segoe UI", Arial, sans-serif';
const STAR_COUNT = 1200;
/** Base sprite size (px at 900px viewport height and pixel ratio 1, before perspective). */
const PARTICLE_SIZE = 100;
const FLOW_AMPLITUDE = 0.012;
const INTRO_SECONDS = 2.4;

interface Placement {
  x: number;
  y: number;
  scale: number;
  intensity: number;
}

export interface ParticleSceneOptions {
  reducedMotion: boolean;
}

const damp = (current: number, target: number, lambda: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt));

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

async function waitForFont(family: string, timeoutMs: number): Promise<void> {
  if (!('fonts' in document)) return;
  try {
    await Promise.race([
      document.fonts.load(`700 120px "${family}"`),
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    /* fall back to system fonts */
  }
}

/** Builds one point cloud per section, in SCENE_SECTIONS order. */
export function buildShapes(count: number, rng: Rng = mulberry32(1512)): Float32Array[] {
  const glyph = (text: string, size: number) =>
    glyphShape(text, count, rng, { font: GLYPH_FONT, maxWidth: size * 1.15, maxHeight: size * 0.82, depth: 0.16, outline: 0.38 }) ??
    coreShape(count, rng);
  const generators: Record<ShapeId, () => Float32Array> = {
    core: () => coreShape(count, rng),
    csharp: () => glyph('C#', 2.8),
    blocks: () => blocksShape(count, rng),
    helix: () => helixShape(count, rng),
    galaxy: () => galaxyShape(count, rng),
    star: () => starShape(count, rng),
    at: () => glyph('@', 2.5),
  };
  return SCENE_SECTIONS.map((s) => generators[s.shape]());
}

export class ParticleScene {
  /** Resolves after the first frame has been rendered. */
  readonly firstFrame: Promise<void>;

  private readonly renderer: WebGLRenderer;
  private readonly camera: PerspectiveCamera;
  private readonly scene = new Scene();
  private readonly group = new Group();
  private readonly geometry = new BufferGeometry();
  private readonly material: ShaderMaterial;
  private readonly points: Points;
  private readonly stars: Points;
  private readonly starMaterial: ShaderMaterial;
  private readonly driver: ScrollDriver;
  private readonly governor: FrameRateGovernor;
  private readonly raycaster = new Raycaster();
  private readonly plane = new Plane(new Vector3(0, 0, 1), 0);
  private readonly pointer = new Vector2(0, 0);
  private readonly pointerSmooth = new Vector2(0, 0);
  private readonly tmp = new Vector3();

  private placements: Placement[] = [];
  private wide = true;
  private readonly spinAngles: number[];
  private readonly palettes: Array<Array<[number, number, number]>>;
  private raf = 0;
  private lastTime = 0;
  private time = 0;
  private morph = -1;
  private intensity = 0;
  private mouseStrength = 0;
  private lastPointerMove = -Infinity;
  private introStart = -1;
  private drawFraction = 1;
  private dirty = true;
  private resizeTimer = 0;
  private onFirstFrame: (() => void) | null = null;
  private reduced: boolean;
  private readonly cleanups: Array<() => void> = [];

  static async create(container: HTMLElement, options: ParticleSceneOptions): Promise<ParticleScene | null> {
    if (!ParticleScene.supported()) return null;
    const quality = qualityFor(detectTier(readDeviceSignals()));
    document.documentElement.classList.add(`tier-${quality.tier}`);
    await waitForFont('Space Grotesk Variable', 1500);
    const shapes = buildShapes(quality.count);
    const scene = new ParticleScene(container, options, quality, shapes);
    await scene.firstFrame;
    return scene;
  }

  static supported(): boolean {
    try {
      const canvas = document.createElement('canvas');
      return !!canvas.getContext('webgl2');
    } catch {
      return false;
    }
  }

  private constructor(
    container: HTMLElement,
    options: ParticleSceneOptions,
    private readonly quality: QualitySettings,
    shapes: Float32Array[],
  ) {
    this.reduced = options.reducedMotion;
    this.firstFrame = new Promise((resolve) => (this.onFirstFrame = resolve));
    this.driver = new ScrollDriver(); // throws early if the page structure is unexpected
    this.palettes = SCENE_SECTIONS.map((s) => s.palette.map(hexToRgb));

    this.renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, quality.maxPixelRatio));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    container.appendChild(this.renderer.domElement);

    this.camera = new PerspectiveCamera(FOV, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 0, CAMERA_Z);

    // ----- Particles -----
    const count = quality.count;
    this.geometry.setAttribute('position', new BufferAttribute(shapes[0], 3));
    for (let i = 1; i < SHAPE_SLOTS; i++) {
      this.geometry.setAttribute(`aShape${i}`, new BufferAttribute(shapes[i] ?? shapes[0], 3));
    }
    const rng = mulberry32(2020);
    const random = new Float32Array(count * 4);
    for (let i = 0; i < random.length; i++) random[i] = rng();
    this.geometry.setAttribute('aRandom', new BufferAttribute(random, 4));

    // Reduced motion: solids get a fixed three-quarter view, glyphs face the viewer.
    this.spinAngles = SCENE_SECTIONS.map((s) => (options.reducedMotion && s.spin !== 0 ? 0.6 : 0));
    this.material = new ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uScatter: { value: 0 },
        uSize: { value: 100 },
        uFlow: { value: options.reducedMotion ? 0 : FLOW_AMPLITUDE },
        uRadius: { value: SHAPE_RADIUS },
        uSpin: { value: SCENE_SECTIONS.map(() => new Vector2(1, 0)) },
        uTilt: { value: SCENE_SECTIONS.map((s) => new Vector2(Math.cos(s.tilt), Math.sin(s.tilt))) },
        uMouse: { value: new Vector3(99, 99, 0) },
        uMouseStrength: { value: 0 },
        uPulseOrigin: { value: new Vector3() },
        uPulseAge: { value: 99 },
        uColorA: { value: new Vector3() },
        uColorB: { value: new Vector3() },
        uColorC: { value: new Vector3() },
        uIntensity: { value: 0 },
      },
    });
    this.points = new Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.group.add(this.points);
    this.scene.add(this.group);

    // ----- Star field -----
    const starPositions = new Float32Array(STAR_COUNT * 3);
    const starSeeds = new Float32Array(STAR_COUNT);
    for (let i = 0; i < STAR_COUNT; i++) {
      const z = rng() * 2 - 1;
      const t = rng() * Math.PI * 2;
      const r = 14 + rng() * 26;
      const s = Math.sqrt(1 - z * z);
      starPositions.set([Math.cos(t) * s * r, Math.sin(t) * s * r, z * r], i * 3);
      starSeeds[i] = rng();
    }
    const starGeometry = new BufferGeometry();
    starGeometry.setAttribute('position', new BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('aSeed', new BufferAttribute(starSeeds, 1));
    this.starMaterial = new ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uOpacity: { value: 0.9 },
      },
    });
    this.stars = new Points(starGeometry, this.starMaterial);
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);

    // ----- Layout, input, lifecycle -----
    this.computePlacements();
    this.governor = new FrameRateGovernor((step) => this.stepDown(step));
    this.bindEvents();
    if (options.reducedMotion) this.introStart = 0;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  /** Particles fly in and assemble (called when the boot overlay leaves). */
  playIntro(): void {
    if (this.reduced || this.introStart >= 0) return;
    this.introStart = this.time;
  }

  /** Switches between full motion and the static mode at runtime (Motion toggle). */
  setReducedMotion(reduced: boolean): void {
    if (this.reduced === reduced) return;
    this.reduced = reduced;
    const u = this.material.uniforms;
    u.uFlow.value = reduced ? 0 : FLOW_AMPLITUDE;
    if (reduced) {
      u.uPulseAge.value = 99;
      this.mouseStrength = 0;
      this.lastPointerMove = -Infinity;
    } else {
      this.lastTime = performance.now();
      this.governor.reset();
      this.introStart = this.time; // replay the assemble intro as feedback
    }
    this.dirty = true;
  }

  dispose(): void {
    cancelAnimationFrame(this.raf);
    this.cleanups.forEach((fn) => fn());
    this.geometry.dispose();
    this.material.dispose();
    this.stars.geometry.dispose();
    this.starMaterial.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // ------------------------------------------------------------------ layout

  /** Where (and how big/bright) each section's shape should be for the current viewport. */
  private computePlacements(): void {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const viewWidth = VIEW_HEIGHT * (vw / vh);
    const wide = vw >= WIDE_MIN_WIDTH;
    this.wide = wide;
    const pxToWorld = VIEW_HEIGHT / vh;
    this.placements = SCENE_SECTIONS.map((section, i) => {
      const anchor = wide ? this.driver.anchor(i) : null;
      if (anchor) {
        const radiusPx = Math.min(anchor.width * 0.46, vh * 0.33);
        return {
          x: (anchor.cx / vw - 0.5) * viewWidth,
          y: 0,
          scale: (radiusPx * pxToWorld) / SHAPE_RADIUS,
          intensity: section.intensity,
        };
      }
      // Narrow screens: the shape sits in the space above the section text (see sections.css).
      const hero = i === 0;
      const radiusPx = hero ? Math.min(vw * 0.4, vh * 0.22) : Math.min(vw * 0.36, vh * 0.19);
      return {
        x: 0,
        y: VIEW_HEIGHT * (hero ? 0.24 : 0.22),
        scale: (radiusPx * pxToWorld) / SHAPE_RADIUS,
        intensity: section.intensity * (hero ? 0.9 : 0.8),
      };
    });
    const sizeFactor = this.renderer.getPixelRatio() * (vh / 900);
    this.material.uniforms.uSize.value = PARTICLE_SIZE * sizeFactor;
    this.starMaterial.uniforms.uPixelRatio.value = this.renderer.getPixelRatio();
  }

  private resize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.driver.measure();
    this.computePlacements();
    this.dirty = true;
  }

  private stepDown(step: number): void {
    const ratio = this.renderer.getPixelRatio();
    if (ratio > 1.01) {
      this.renderer.setPixelRatio(Math.max(1, ratio - 0.25));
      this.resize();
    } else {
      this.drawFraction = this.drawFraction > 0.71 ? 0.7 : 0.45;
      this.geometry.setDrawRange(0, Math.floor(this.quality.count * this.drawFraction));
    }
    if (import.meta.env.DEV) console.info(`[scene] quality step-down #${step}`);
  }

  // ------------------------------------------------------------------ input

  private bindEvents(): void {
    const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, opts?: AddEventListenerOptions) => {
      window.addEventListener(type, fn, opts);
      this.cleanups.push(() => window.removeEventListener(type, fn, opts));
    };

    on('resize', () => {
      window.clearTimeout(this.resizeTimer);
      this.resizeTimer = window.setTimeout(() => this.resize(), 120);
    });
    on('scroll', () => (this.dirty = true), { passive: true });
    on('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || this.reduced) return;
      this.pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      this.lastPointerMove = this.time;
    }, { passive: true });
    on('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || this.reduced) return;
      if (!(e.target instanceof Element) || !isEmptyArea(e.target)) return;
      const local = this.pointerToLocal(
        new Vector2((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1),
      );
      if (!local) return;
      this.material.uniforms.uPulseOrigin.value.copy(local);
      this.material.uniforms.uPulseAge.value = 0;
    });

    const onLeave = () => (this.lastPointerMove = -Infinity);
    document.documentElement.addEventListener('mouseleave', onLeave);
    this.cleanups.push(() => document.documentElement.removeEventListener('mouseleave', onLeave));

    const onVisibility = () => {
      if (!document.hidden) {
        this.lastTime = performance.now();
        this.governor.reset();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    this.cleanups.push(() => document.removeEventListener('visibilitychange', onVisibility));

    const canvas = this.renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(this.raf);
      document.documentElement.classList.add('no-webgl');
    };
    canvas.addEventListener('webglcontextlost', onLost);
    this.cleanups.push(() => canvas.removeEventListener('webglcontextlost', onLost));

    // Section offsets change when fonts load or content reflows (e.g. project filter).
    const remeasure = () => {
      this.driver.measure();
      this.computePlacements();
      this.dirty = true;
    };
    document.fonts?.ready.then(remeasure).catch(() => undefined);
    const observer = new ResizeObserver(remeasure);
    observer.observe(document.body);
    this.cleanups.push(() => observer.disconnect());
  }

  /** Pointer (NDC) → point on the z = 0 plane in the particles' local space. */
  private pointerToLocal(ndc: Vector2): Vector3 | null {
    this.raycaster.setFromCamera(ndc, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.plane, this.tmp);
    if (!hit) return null;
    this.group.updateMatrixWorld();
    return this.points.worldToLocal(hit.clone());
  }

  // ------------------------------------------------------------------ frame loop

  private readonly tick = (now: number) => {
    this.raf = requestAnimationFrame(this.tick);
    const dt = Math.min(0.05, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    const reduced = this.reduced;
    if (!reduced) this.time += dt;

    const vh = window.innerHeight;
    const scrollY = window.scrollY;
    const target = this.driver.morph(scrollY, vh);

    if (reduced) {
      if (!this.dirty && this.morph >= 0) return; // render on demand only
      this.morph = target;
    } else {
      this.morph = this.morph < 0 ? target : damp(this.morph, target, 3.4, dt);
    }
    this.dirty = false;

    const last = SCENE_SECTIONS.length - 1;
    const m = Math.min(Math.max(this.morph, 0), last);
    const i0 = Math.floor(m);
    const i1 = Math.min(i0 + 1, last);
    const f = m - i0;
    const p0 = this.placements[i0];
    const p1 = this.placements[i1];
    const lerp = (a: number, b: number) => a + (b - a) * f;

    // Intro: particles start exploded and assemble.
    let introScatter = 0;
    let introFade = 1;
    if (!reduced) {
      if (this.introStart < 0) {
        introScatter = 3;
        introFade = 0.25;
      } else {
        const t = Math.min(1, (this.time - this.introStart) / INTRO_SECONDS);
        const eased = 1 - Math.pow(1 - t, 3);
        introScatter = (1 - eased) * 3;
        introFade = 0.25 + 0.75 * eased;
      }
    }

    // Brightness: section base × reading dim × intro fade.
    const dimAmount = this.wide ? 0.55 : 0.72;
    const dim0 = 1 - dimAmount * this.driver.readDepth(i0, scrollY, vh, this.wide);
    const dim1 = 1 - dimAmount * this.driver.readDepth(i1, scrollY, vh, this.wide);
    const targetIntensity = lerp(p0.intensity * dim0, p1.intensity * dim1) * introFade;
    this.intensity = reduced ? targetIntensity : damp(this.intensity, targetIntensity, 4, dt);

    // Pointer: tilt + repel strength.
    const pointerActive = !reduced && this.time - this.lastPointerMove < 2.5;
    this.pointerSmooth.x = damp(this.pointerSmooth.x, pointerActive ? this.pointer.x : 0, 3, dt);
    this.pointerSmooth.y = damp(this.pointerSmooth.y, pointerActive ? this.pointer.y : 0, 3, dt);
    this.mouseStrength = damp(this.mouseStrength, pointerActive ? 1 : 0, 4, dt);

    // Group transform.
    const breathe = reduced ? 1 : 1 + Math.sin(this.time * 1.1) * 0.012;
    this.group.position.set(lerp(p0.x, p1.x), lerp(p0.y, p1.y), 0);
    this.group.scale.setScalar(lerp(p0.scale, p1.scale) * breathe);
    this.group.rotation.set(-this.pointerSmooth.y * 0.16, this.pointerSmooth.x * 0.22, 0);
    this.camera.position.x = this.pointerSmooth.x * 0.18;
    this.camera.position.y = this.pointerSmooth.y * 0.12;
    this.camera.lookAt(0, 0, 0);

    // Uniforms.
    const u = this.material.uniforms;
    u.uTime.value = this.time;
    u.uMorph.value = m;
    u.uScatter.value = reduced ? 0 : Math.max(Math.sin(Math.PI * f) * 1.1, introScatter);
    u.uIntensity.value = this.intensity;
    u.uSize.value = PARTICLE_SIZE * this.renderer.getPixelRatio() * (vh / 900) * Math.sqrt(Math.max(0.4, this.group.scale.x));
    SCENE_SECTIONS.forEach((s, i) => {
      if (!reduced) {
        this.spinAngles[i] = s.spin !== 0 ? this.spinAngles[i] + s.spin * dt : Math.sin(this.time * 0.45 + i) * 0.32;
      }
      u.uSpin.value[i].set(Math.cos(this.spinAngles[i]), Math.sin(this.spinAngles[i]));
    });
    (['uColorA', 'uColorB', 'uColorC'] as const).forEach((name, k) => {
      const c0 = this.palettes[i0][k];
      const c1 = this.palettes[i1][k];
      u[name].value.set(lerp(c0[0], c1[0]), lerp(c0[1], c1[1]), lerp(c0[2], c1[2]));
    });

    u.uMouseStrength.value = this.mouseStrength;
    if (this.mouseStrength > 0.01) {
      const local = this.pointerToLocal(this.pointer);
      if (local) u.uMouse.value.copy(local);
    }
    if (u.uPulseAge.value < 99) u.uPulseAge.value += dt;

    // Stars: slow drift + scroll parallax.
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    this.stars.rotation.set((scrollY / maxScroll) * 0.6, this.time * 0.01, 0);
    this.starMaterial.uniforms.uTime.value = this.time;

    this.renderer.render(this.scene, this.camera);
    if (!reduced) this.governor.tick(dt);
    if (this.onFirstFrame) {
      this.onFirstFrame();
      this.onFirstFrame = null;
    }
  };
}

/** True when a click landed on layout/background, not on content or controls. */
function isEmptyArea(target: Element): boolean {
  return !target.closest(
    'a, button, input, textarea, select, label, summary, [tabindex], .card, .chip, .code-card, .skill-sphere, p, h1, h2, h3, h4, li, dt, dd, span, strong, mark, svg, header, footer',
  );
}
