import gsap from "gsap";
import { Color, Mesh, Program, Renderer, Texture, Triangle, Vec2 } from "ogl";

export interface CurtainOptions {
  color?: string;
  background?: string;
  backgroundOpacity?: number;
  duration?: number;
  ease?: string;
  horizontal?: boolean;
  amplitude?: number;
  rippedFrequency?: number;
  rippedAmplitude?: number;
  curveFrequency?: number;
  curveAmplitude?: number;
  rippedDelta?: number;
  rippedHeight?: number;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  varying vec2 vImageUv;
  uniform vec2 uRatio;

  float mapRange(float value, float min1, float max1, float min2, float max2) {
    return min2 + (value - min1) * (max2 - min2) / (max1 - min1);
  }

  void main() {
    vUv = uv;
    vImageUv = vec2(
      mapRange(uv.x, 0.0, 1.0, 0.5 - uRatio.x * 0.5, 0.5 + uRatio.x * 0.5),
      mapRange(uv.y, 0.0, 1.0, 0.5 - uRatio.y * 0.5, 0.5 + uRatio.y * 0.5)
    );
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Original torn-paper noise transition shader with directional flip, inked grain & contact shadow lip.
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  #define PI 3.1415926538
  #define OCTAVES 5

  uniform float uHorizontal;
  uniform float uFlip;
  uniform float uProgress;
  uniform float uMaxAmplitude;
  uniform float uRippedFreq;
  uniform float uRippedAmp;
  uniform float uCurveFreq;
  uniform float uCurveAmp;
  uniform float uRippedDelta;
  uniform float uRippedHeight;
  uniform float uAspect;
  uniform float uBackgroundOpacity;
  uniform vec3 uColor;
  uniform vec3 uBackground;
  uniform sampler2D uTexture;
  uniform sampler2D uImage;
  uniform float uHasImage;

  varying vec2 vUv;
  varying vec2 vImageUv;

  vec3 mod289(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.2113248654, 0.3660254038, -0.5773502692, 0.0243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = mod289(mod289(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.7928429140 - 0.8537347210 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 x) {
    float v = 0.0;
    float a = 0.5;
    vec2 shift = vec2(100.0);
    mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
    for (int i = 0; i < OCTAVES; ++i) {
      v += a * snoise(x);
      x = rot * x * 2.0 + shift;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspectUv = vUv * vec2(uAspect, 1.0);
    float env = sin(clamp(uProgress, 0.0, 1.0) * PI);
    float rawAxis = (uHorizontal > 0.5) ? vUv.x : (1.0 - vUv.y);
    float axis = (uFlip > 0.5) ? (1.0 - rawAxis) : rawAxis;
    float bow = env * uMaxAmplitude * sin(axis * PI);

    float tearA = fbm(aspectUv * uRippedFreq) * uRippedAmp * env;
    float curveA = snoise((aspectUv - 0.5) * uCurveFreq) * uCurveAmp * env;

    float tearB = fbm((aspectUv + uRippedDelta) * uRippedFreq) * uRippedAmp * env;
    float curveB = snoise((aspectUv + uRippedDelta) * uCurveFreq) * uCurveAmp * env;

    float edgePad = mix(0.003, -0.003, clamp(uProgress, 0.0, 1.0));
    float fillEdge = 1.0 - (uProgress + bow - tearA - curveA - (uRippedHeight * 0.5 * env)) + edgePad;
    float fiberEdge = 1.0 - (uProgress + bow - tearB - curveB + (uRippedHeight * 0.5 * env)) + edgePad;

    vec3 grain = texture2D(uTexture, aspectUv * 2.4).rgb;
    vec4 outColor = vec4(uBackground, uBackgroundOpacity);

    if (axis > fillEdge) {
      vec3 paperInk = uColor * (0.94 + grain.r * 0.08);
      if (uHasImage > 0.5) {
        vec4 img = texture2D(uImage, vImageUv);
        outColor = vec4(mix(paperInk, img.rgb * 0.42 + paperInk * 0.58, img.a), 1.0);
      } else {
        outColor = vec4(paperInk, 1.0);
      }
    } else if (axis > fiberEdge) {
      outColor = vec4(grain, 1.0);
    } else {
      float shadowAlpha = 0.34 * smoothstep(fiberEdge - 0.05 * env, fiberEdge, axis) * env;
      vec3 shadowCol = vec3(0.07, 0.06, 0.05);
      outColor = vec4(mix(outColor.rgb, shadowCol, shadowAlpha), max(outColor.a, shadowAlpha));
    }

    gl_FragColor = outColor;
  }
`;

function createPaperFiberCanvas(): HTMLCanvasElement {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  ctx.fillStyle = "#e8e2da";
  ctx.fillRect(0, 0, size, size);
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const grain = (Math.random() - 0.5) * 34;
    d[i] = Math.min(255, Math.max(0, 232 + grain));
    d[i + 1] = Math.min(255, Math.max(0, 225 + grain));
    d[i + 2] = Math.min(255, Math.max(0, 214 + grain));
    d[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // Subtle newsprint pulp fibers
  ctx.strokeStyle = "rgba(180, 170, 155, 0.35)";
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const len = 4 + Math.random() * 14;
    const ang = Math.random() * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
  return c;
}

/**
 * On-demand OGL WebGL torn-paper curtain.
 * Creates and owns its own <canvas> inside the provided container so React <StrictMode>
 * double-mounts never inherit a poisoned/lost WebGL context.
 */
export class PaperCurtainController {
  private container: HTMLElement;
  private canvas: HTMLCanvasElement | null = null;
  private renderer: Renderer | null = null;
  private mesh: Mesh | null = null;
  private program: Program | null = null;
  private resizeObserver: ResizeObserver | null = null;
  private tween: gsap.core.Tween | null = null;
  private paperTexture: Texture | null = null;
  private imageTexture: Texture | null = null;
  private blankTexture: Texture | null = null;
  private width = 1;
  private height = 1;
  private duration: number;
  private ease: string;
  private available = false;
  private disposed = false;

  private readonly onWindowResize = () => {
    if (this.disposed) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.syncSize(w, h);
  };

  private readonly onContextLost = (event: Event) => {
    event.preventDefault();
    this.available = false;
    this.container.style.visibility = "hidden";
  };

  constructor(container: HTMLElement, options: CurtainOptions = {}) {
    this.container = container;
    this.duration = options.duration ?? 0.72;
    this.ease = options.ease ?? "power3.inOut";

    // Clear any leftover children from a previous mount
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    container.appendChild(canvas);
    this.canvas = canvas;
    canvas.addEventListener("webglcontextlost", this.onContextLost, false);

    try {
      const initW = Math.max(1, container.clientWidth || window.innerWidth);
      const initH = Math.max(1, container.clientHeight || window.innerHeight);

      const renderer = new Renderer({
        canvas,
        width: initW,
        height: initH,
        antialias: true,
        alpha: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
      const gl = renderer.gl;
      if (!gl || gl.isContextLost()) {
        throw new Error("WebGL context unavailable or lost");
      }

      const geometry = new Triangle(gl);
      const fiberCanvas = createPaperFiberCanvas();
      const paperTexture = new Texture(gl, {
        image: fiberCanvas,
        wrapS: gl.REPEAT,
        wrapT: gl.REPEAT,
      });
      const blankTexture = new Texture(gl);

      const program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        transparent: true,
        uniforms: {
          uHorizontal: { value: options.horizontal ? 1 : 0 },
          uFlip: { value: 0 },
          uProgress: { value: 0 },
          uMaxAmplitude: { value: options.amplitude ?? 0.22 },
          uRippedFreq: { value: options.rippedFrequency ?? 3.8 },
          uRippedAmp: { value: options.rippedAmplitude ?? 0.055 },
          uCurveFreq: { value: options.curveFrequency ?? 1.1 },
          uCurveAmp: { value: options.curveAmplitude ?? 0.1 },
          uRippedDelta: { value: options.rippedDelta ?? 1.1 },
          uRippedHeight: { value: options.rippedHeight ?? 0.08 },
          uAspect: { value: initW / initH },
          uBackgroundOpacity: { value: options.backgroundOpacity ?? 0 },
          uColor: { value: new Color(options.color ?? "#1d1d1b") },
          uBackground: { value: new Color(options.background ?? "#1d1d1b") },
          uTexture: { value: paperTexture },
          uImage: { value: blankTexture },
          uHasImage: { value: 0 },
          uRatio: { value: new Vec2(1, 1) },
        },
      });

      const uniformLocations = (program as unknown as { uniformLocations?: Map<unknown, unknown> }).uniformLocations;
      const linked =
        Boolean(program.program) &&
        Boolean(gl.getProgramParameter(program.program, gl.LINK_STATUS)) &&
        Boolean(uniformLocations);

      if (!linked) {
        throw new Error("WebGL curtain program failed to link");
      }

      const mesh = new Mesh(gl, { geometry, program });
      this.renderer = renderer;
      this.program = program;
      this.mesh = mesh;
      this.paperTexture = paperTexture;
      this.blankTexture = blankTexture;
      this.available = true;

      this.syncSize(initW, initH);

      if (typeof ResizeObserver !== "undefined") {
        this.resizeObserver = new ResizeObserver((entries) => {
          if (this.disposed) return;
          const rect = entries[0]?.contentRect;
          if (!rect || rect.width === 0 || rect.height === 0) return;
          this.syncSize(rect.width, rect.height);
        });
        this.resizeObserver.observe(container);
      }
      window.addEventListener("resize", this.onWindowResize, { passive: true });
    } catch {
      this.available = false;
      this.container.style.visibility = "hidden";
    }
  }

  private syncSize(w: number, h: number): void {
    const nextW = Math.max(1, Math.round(w));
    const nextH = Math.max(1, Math.round(h));
    this.width = nextW;
    this.height = nextH;

    if (this.renderer) {
      this.renderer.setSize(nextW, nextH);
    }
    // Always override OGL's inline pixel width/height so CSS keeps filling the viewport host
    if (this.canvas) {
      this.canvas.style.width = "100%";
      this.canvas.style.height = "100%";
    }
    if (this.program) {
      this.program.uniforms.uAspect.value = this.width / this.height;
    }
    this.renderOnce();
  }

  private renderOnce(): void {
    if (this.disposed || !this.available || !this.renderer || !this.mesh) return;
    try {
      const gl = this.renderer.gl;
      if (!gl || gl.isContextLost()) {
        this.available = false;
        this.container.style.visibility = "hidden";
        return;
      }
      this.renderer.render({ scene: this.mesh });
    } catch {
      this.available = false;
      this.container.style.visibility = "hidden";
    }
  }

  public isAvailable(): boolean {
    return this.available && !this.disposed;
  }

  public setColor(hex: string): void {
    if (!this.program) return;
    this.program.uniforms.uColor.value = new Color(hex);
  }

  public setHorizontal(horizontal: boolean): void {
    if (!this.program) return;
    this.program.uniforms.uHorizontal.value = horizontal ? 1 : 0;
  }

  public setFlip(flip: boolean): void {
    if (!this.program) return;
    this.program.uniforms.uFlip.value = flip ? 1 : 0;
  }

  public setProgressImmediate(value: number): void {
    if (!this.program) return;
    if (this.tween) {
      this.tween.kill();
      this.tween = null;
    }
    const clamped = Math.min(1, Math.max(0, value));
    this.program.uniforms.uProgress.value = clamped;
    this.syncSize(
      Math.max(1, this.container.clientWidth || window.innerWidth),
      Math.max(1, this.container.clientHeight || window.innerHeight),
    );
    this.container.style.visibility = clamped > 0.001 && this.available ? "visible" : "hidden";
    this.renderOnce();
  }

  public setImage(src: string | null): Promise<void> {
    if (!this.isAvailable() || !this.renderer || !this.program) return Promise.resolve();
    if (!src) {
      this.program.uniforms.uHasImage.value = 0;
      if (this.blankTexture) {
        this.program.uniforms.uImage.value = this.blankTexture;
      }
      return Promise.resolve();
    }
    const gl = this.renderer.gl;
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        window.clearTimeout(timer);
        resolve();
      };
      const timer = window.setTimeout(() => {
        if (this.program) this.program.uniforms.uHasImage.value = 0;
        finish();
      }, 900);

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (this.disposed || !this.renderer || !this.program || gl.isContextLost()) {
          finish();
          return;
        }
        try {
          if (this.imageTexture?.texture && this.imageTexture !== this.blankTexture) {
            gl.deleteTexture(this.imageTexture.texture);
          }
          const tex = new Texture(gl, { image: img });
          const natRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
          const vpRatio = window.innerWidth / Math.max(1, window.innerHeight);
          const w = vpRatio > natRatio ? window.innerWidth : window.innerHeight * natRatio;
          const h = w / natRatio;
          this.imageTexture = tex;
          this.program.uniforms.uImage.value = tex;
          this.program.uniforms.uRatio.value = new Vec2(
            window.innerWidth / Math.max(1, w),
            window.innerHeight / Math.max(1, h),
          );
          this.program.uniforms.uHasImage.value = 1;
        } catch {
          if (this.program) this.program.uniforms.uHasImage.value = 0;
        }
        finish();
      };
      img.onerror = () => {
        if (this.program) this.program.uniforms.uHasImage.value = 0;
        finish();
      };
      img.src = src;
    });
  }

  public animateTo(target: number, duration?: number, ease?: string): Promise<void> {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!this.isAvailable() || !this.program || reduced) {
      this.container.style.visibility = "hidden";
      return Promise.resolve();
    }
    if (this.tween) {
      this.tween.kill();
      this.tween = null;
    }

    const dur = Math.max(0.05, duration ?? this.duration);
    this.syncSize(
      Math.max(1, this.container.clientWidth || window.innerWidth),
      Math.max(1, this.container.clientHeight || window.innerHeight),
    );
    this.container.style.visibility = "visible";

    const progress = this.program.uniforms.uProgress;
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(safetyTimer);
        this.tween = null;
        if (target <= 0.001 || !this.available) {
          this.container.style.visibility = "hidden";
        }
        resolve();
      };
      const safetyTimer = window.setTimeout(finish, Math.ceil(dur * 1000) + 450);

      this.tween = gsap.to(progress, {
        value: target,
        duration: dur,
        ease: ease ?? this.ease,
        onUpdate: () => this.renderOnce(),
        onComplete: () => {
          this.renderOnce();
          finish();
        },
        onInterrupt: () => finish(),
      });
    });
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.tween?.kill();
    this.tween = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener("resize", this.onWindowResize);

    if (this.canvas) {
      this.canvas.removeEventListener("webglcontextlost", this.onContextLost);
    }

    const gl = this.renderer?.gl;
    if (gl && !gl.isContextLost()) {
      try {
        if (this.paperTexture?.texture) gl.deleteTexture(this.paperTexture.texture);
        if (this.imageTexture?.texture) gl.deleteTexture(this.imageTexture.texture);
        if (this.blankTexture?.texture) gl.deleteTexture(this.blankTexture.texture);
      } catch {
        // Ignore cleanup errors during teardown
      }
    }

    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }

    this.container.style.visibility = "hidden";
    this.canvas = null;
    this.renderer = null;
    this.program = null;
    this.mesh = null;
    this.paperTexture = null;
    this.imageTexture = null;
    this.blankTexture = null;
    this.available = false;
  }
}
