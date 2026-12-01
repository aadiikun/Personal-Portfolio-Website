import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/gsap";
import { themeRgb } from "@/lib/theme";
import { cn } from "@/lib/utils";

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// Domain-warped fbm ("liquid smoke") in the theme greens, with a layer of
// Matrix digital rain: procedural glyph cells streaming down through the smoke.
// The pointer bends the flow field and adds a soft local bloom.
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntensity;
uniform float uCell;
uniform vec3 uInk;
uniform vec3 uPrimary;
uniform vec3 uBright;
uniform vec3 uDeep;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
  return v;
}

// One glyph per cell, drawn on a 3x5 pixel grid that re-rolls as it flickers.
// Each column carries a falling stream: a bright head with a fading trail above it.
float rain(vec2 fc, out float head) {
  vec2 id = floor(fc / uCell);
  vec2 lc = fract(fc / uCell);
  float seed = hash(vec2(id.x, 7.31));
  float speed = 0.35 + seed * 0.9;
  float spacing = 0.035 + seed * 0.05;
  float v = 1.0 - fract(id.y * spacing + uTime * speed + seed * 13.0);
  head = step(0.965, v);
  vec2 g = floor(lc * vec2(3.0, 5.0));
  float flick = floor(uTime * (1.5 + seed * 5.0) + hash(id) * 10.0);
  float on = step(0.45, hash(id * 1.37 + g * 7.13 + flick));
  float box = step(0.18, lc.x) * step(lc.x, 0.82) * step(0.1, lc.y) * step(lc.y, 0.9);
  float active = step(0.3, hash(vec2(id.x, 1.7)));
  return pow(v, 7.0) * on * box * active;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 m = (uMouse - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float t = uTime * 0.045;

  float md = length(p - m);
  p += (p - m) * 0.18 * exp(-md * 3.0);

  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.5 + 3.2 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(p * 1.5 + 3.2 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.2 + 2.8 * r);

  vec3 smoke = mix(uInk, uDeep, 0.22);
  vec3 col = mix(uInk, smoke, smoothstep(0.25, 0.95, f));

  // Glow is weighted to the right so the name on the left stays legible.
  float side = 0.3 + 0.7 * uv.x;
  float heat = smoothstep(0.55, 1.05, f * 0.6 + length(r) * 0.55) * side;
  col = mix(col, uPrimary * 0.5, heat * 0.6 * uIntensity);
  col = mix(col, uBright, pow(heat, 4.0) * 0.3 * uIntensity);

  float head;
  float rn = rain(gl_FragCoord.xy, head);
  float density = 0.25 + 0.75 * smoothstep(0.3, 0.9, f);
  col += uPrimary * rn * 0.5 * density * side * uIntensity;
  col += uBright * rn * head * 0.7 * side * uIntensity;

  col += uPrimary * 0.07 * exp(-md * 4.0) * uIntensity;

  // vignette pulls focus to the type
  float vig = smoothstep(1.25, 0.25, length((uv - vec2(0.55, 0.5)) * vec2(1.0, 1.25)));
  col *= mix(0.35, 1.0, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

const compile = (gl: WebGLRenderingContext, type: number, src: string) => {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return s;
};

const ShaderCanvas = ({ className, intensity = 1 }: { className?: string; intensity?: number }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uMouse = gl.getUniformLocation(prog, "uMouse");
    gl.uniform1f(gl.getUniformLocation(prog, "uIntensity"), intensity);
    gl.uniform3fv(gl.getUniformLocation(prog, "uInk"), themeRgb("--background"));
    gl.uniform3fv(gl.getUniformLocation(prog, "uPrimary"), themeRgb("--primary"));
    gl.uniform3fv(gl.getUniformLocation(prog, "uBright"), themeRgb("--primary-bright"));
    gl.uniform3fv(gl.getUniformLocation(prog, "uDeep"), themeRgb("--primary-deep"));

    // Render below native resolution: the smoke is soft by nature and the rain
    // reads as chunky phosphor pixels. A hard pixel budget keeps big or high-DPI
    // screens from saturating the GPU (which would starve every other animation).
    const MAX_PIXELS = 1_100_000;
    const uCell = gl.getUniformLocation(prog, "uCell");
    const resize = () => {
      const cw = Math.max(1, canvas.clientWidth);
      const ch = Math.max(1, canvas.clientHeight);
      let scale = Math.min(window.devicePixelRatio, 1.5) * 0.75;
      if (cw * ch * scale * scale > MAX_PIXELS) scale = Math.sqrt(MAX_PIXELS / (cw * ch));
      const w = Math.floor(cw * scale);
      const h = Math.floor(ch * scale);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      // Glyph cells are ~16 CSS px; smaller on phones so the rain keeps its density.
      gl.uniform1f(uCell, (cw < 768 ? 13 : 16) * scale);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: 0.7, y: 0.5, tx: 0.7, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove);

    const reduced = prefersReducedMotion();
    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const start = performance.now() - 20000;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    if (reduced) {
      gl.uniform1f(uTime, 30);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [intensity]);

  return <canvas ref={ref} aria-hidden className={cn("block h-full w-full", className)} />;
};

export default ShaderCanvas;
