import { useEffect, useRef } from "react";
// LIGHT MODE
// import { isLight } from "./theme";

/*
 * Vệt sáng trên viền nút, trượt theo con trỏ khi rê chuột vào.
 * Dựa theo Specular Button của React Bits: https://reactbits.dev/components/specular-button
 * Chỉ vẽ phần ánh sáng: viền nhiều màu bên dưới vẫn là viền của nút, lớp này không làm nó mờ đi.
 */

const LIGHT = {
  color: [1, 1, 1], // trắng
  // LIGHT MODE
  // colorOnLight: [0.094, 0.086, 0.125], // bản sáng: vệt trắng sẽ chìm vào nền, nên dùng màu chữ đậm nhất
  strength: 0.65, // độ sáng chung của cả vệt lẫn quầng
  opposite: 0.45, // độ sáng của vệt phụ ở phía đối diện
  length: 10 / 360, // phần sáng nhất của vệt, tính theo vòng viền
  fade: 34 / 360, // vệt tan dần ở hai đầu, tính theo vòng viền
  thickness: 1, // px
  halo: 0.35, // quầng sáng quanh vệt, cùng màu với đoạn viền đó
  spread: 5, // quầng lan rộng bao xa, px
  inner: 0.08, // ánh sáng hắt nhẹ vào trong nút
};
const MOTION = {
  follow: 8, // vệt trượt theo con trỏ nhanh hay chậm
  swayX: 0.06, // con trỏ ở trong nút, đưa ngang thì vệt lệch bao xa, tính theo vòng viền
  swayY: 0.02, // như trên, khi đưa dọc
  fadeIn: 0.4, // giây
  fadeOut: 0.6, // giây
  flash: 0.8, // loé sáng thêm khi bấm
  flashDecay: 5, // loé sáng tắt nhanh hay chậm
};
/** Chừa chỗ quanh nút cho quầng sáng tan hết, px. */
const PAD = LIGHT.spread * 5;

/** Bốn màu của viền và vị trí trên vòng, màu cuối trùng màu đầu (xem `rainbow` trong ui.tsx). */
type Stops = [hex: string, position: number][];

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

/* Mọi khoảng cách tính bằng px của trang, gốc toạ độ ở giữa nút, trục y hướng lên */
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCanvas;     // cỡ khung vẽ
uniform float uPixel;     // một điểm ảnh bằng bao nhiêu px
uniform vec2 uHalf;       // nửa bề rộng, nửa chiều cao của nút
uniform float uSpot;      // vị trí vệt sáng trên vòng viền, 0–1
uniform vec2 uEntry;      // chỗ ánh sáng hắt vào trong nút
uniform float uIntensity;
uniform vec2 uWindow;     // độ dài vệt, độ tan
uniform float uBack;
uniform float uThickness;
uniform vec3 uGlow;       // quầng quanh vệt, độ lan, ánh sáng bên trong
uniform vec3 uLight;
uniform vec3 uColors[4];
uniform vec3 uStops;
out vec4 outColor;

float loopPosition(vec2 p) {
  vec2 a = abs(p);
  vec2 q = a - uHalf;
  float quarter = uHalf.x + uHalf.y;
  float s = q.x > q.y ? min(a.y, uHalf.y) : quarter - min(a.x, uHalf.x);
  if (p.x < 0.0) s = p.y >= 0.0 ? 2.0 * quarter - s : 2.0 * quarter + s;
  else if (p.y < 0.0) s = 4.0 * quarter - s;
  return s / (4.0 * quarter);
}

float lobe(float position, float center) {
  float gap = abs(fract(position - center + 0.5) - 0.5);
  return 1.0 - smoothstep(uWindow.x, uWindow.x + uWindow.y, gap);
}

float streakAt(vec2 p) {
  float position = loopPosition(p);
  return lobe(position, uSpot) + lobe(position, uSpot + 0.5) * uBack;
}

// Quầng toả ra từ một cạnh. Tính riêng cạnh ngang và cạnh dọc rồi chồng lên nhau, để qua góc không bị gãy
float edgeGlow(vec2 p, vec2 onEdge) {
  return min(streakAt(onEdge) * uGlow.x * uIntensity * exp(-distance(p, onEdge) / uGlow.y), 1.0);
}

// Màu của viền tại một điểm, cùng cách tính với viền nhiều màu (conic.ts)
vec3 ringColor(vec2 p) {
  float t = fract(atan(-p.y / uHalf.y, p.x / uHalf.x) / 6.2831853);
  if (t < uStops.x) return mix(uColors[0], uColors[1], t / uStops.x);
  if (t < uStops.y) return mix(uColors[1], uColors[2], (t - uStops.x) / (uStops.y - uStops.x));
  if (t < uStops.z) return mix(uColors[2], uColors[3], (t - uStops.y) / (uStops.z - uStops.y));
  return mix(uColors[3], uColors[0], (t - uStops.z) / (1.0 - uStops.z));
}

void main() {
  vec2 p = gl_FragCoord.xy * uPixel - uCanvas * 0.5;
  vec2 q = abs(p) - uHalf;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); // cách mép nút bao xa, số âm là ở trong
  // Vệt dày đều và chẵn điểm ảnh nên luôn sắc
  float width = max(floor(uThickness / uPixel + 0.5), 1.0) * uPixel;
  float inside = step(d, 0.0);
  float line = inside * step(-width, d) * min(streakAt(p) * uIntensity, 1.0);
  vec2 away = (p - uEntry) / (uHalf.y * vec2(1.6, 1.1));
  vec2 nearest = clamp(p, -uHalf, uHalf);
  float level = edgeGlow(p, vec2(nearest.x, p.y < 0.0 ? -uHalf.y : uHalf.y));
  float upright = edgeGlow(p, vec2(p.x < 0.0 ? -uHalf.x : uHalf.x, nearest.y));
  float halo = 1.0 - (1.0 - level) * (1.0 - upright);
  float pool = inside * uGlow.z * exp(-dot(away, away)) * uIntensity;
  float soft = min(halo + pool, 1.0);
  vec3 tint = (ringColor(p) * halo + ringColor(uEntry) * pool) / max(halo + pool, 0.0001);
  outColor = vec4(uLight, 1.0) * line + vec4(tint, 1.0) * soft * (1.0 - line);
}`;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const wrap = (value: number) => value - Math.floor(value);
/** Đường ngắn nhất quanh viền từ vị trí này tới vị trí kia. */
const gapTo = (to: number, from: number) => to - from - Math.round(to - from);
/** Số điểm ảnh thật do trình duyệt báo. Báo thiếu hoặc lệch hẳn (vd khi giả lập màn hình) thì dùng số tự tính. */
const pixels = (expected: number, exact?: number) =>
  exact !== undefined && Math.abs(exact - expected) <= 1 ? exact : Math.round(expected);
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Một điểm ứng với vị trí nào trên vòng viền: 0 là giữa cạnh phải, chạy ngược chiều kim đồng hồ. */
function loopPosition(x: number, y: number, halfX: number, halfY: number) {
  const ax = Math.abs(x);
  const ay = Math.abs(y);
  const quarter = halfX + halfY;
  let s = ax - halfX > ay - halfY ? Math.min(ay, halfY) : quarter - Math.min(ax, halfX);
  if (x < 0) s = y >= 0 ? 2 * quarter - s : 2 * quarter + s;
  else if (y < 0) s = 4 * quarter - s;
  return wrap(s / (4 * quarter));
}

/** Ngược lại với loopPosition: từ vị trí trên vòng viền ra điểm trên nút. */
function rimPoint(position: number, halfX: number, halfY: number) {
  const turn = wrap(position) * 4;
  const part = Math.floor(turn);
  const s = (part % 2 ? part + 1 - turn : turn - part) * (halfX + halfY);
  const signX = part === 1 || part === 2 ? -1 : 1;
  const signY = part >= 2 ? -1 : 1;
  return s <= halfY ? [halfX * signX, s * signY] : [(halfX + halfY - s) * signX, halfY * signY];
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.error("RimLight:", gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
  return null;
}

/** Bắt đầu vẽ ánh sáng lên canvas theo viền của nút. Trả về hàm dừng. */
function startLight(canvas: HTMLCanvasElement, button: HTMLElement, stops: Stops /* LIGHT MODE , lightStops: Stops */) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false, stencil: false });
  const program = gl && createProgram(gl);
  if (!gl || !program) return;

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.useProgram(program);
  gl.uniform1f(uniform("uBack"), LIGHT.opposite);
  gl.uniform1f(uniform("uThickness"), LIGHT.thickness);
  gl.uniform3f(uniform("uGlow"), LIGHT.halo, LIGHT.spread, LIGHT.inner);
  gl.uniform3fv(uniform("uStops"), stops.slice(1, 4).map(([, position]) => position));
  const at = {
    canvas: uniform("uCanvas"),
    pixel: uniform("uPixel"),
    half: uniform("uHalf"),
    spot: uniform("uSpot"),
    entry: uniform("uEntry"),
    intensity: uniform("uIntensity"),
    window: uniform("uWindow"),
    light: uniform("uLight"),
    colors: uniform("uColors"),
  };
  const pickColors = () => {
    let color = LIGHT.color;
    let colors = stops;
    // LIGHT MODE
    // if (isLight()) {
    //   color = LIGHT.colorOnLight;
    //   colors = lightStops;
    // }
    gl.uniform3fv(at.light, color);
    gl.uniform3fv(at.colors, colors.slice(0, 4).flatMap(([hex]) => rgb(hex)));
  };

  let ratio = 1; // một px của trang bằng mấy điểm ảnh trên màn hình
  let halfX = 0;
  let halfY = 0;
  let hovered = false;
  let level = 0; // ánh sáng đã hiện tới đâu, 0 là tắt hẳn
  let spot = 0;
  let target = 0; // chỗ con trỏ đang kéo vệt sáng về
  let press = 0;
  let frame = 0;
  let last = 0;

  /** Con trỏ kéo vệt sáng về đâu, tính như bản gốc. */
  const aim = (e: PointerEvent) => {
    const box = button.getBoundingClientRect();
    const zoom = box.width / (halfX * 2) || 1; // nút đang thu nhỏ vì bị bấm
    const x = (e.clientX - box.left - box.width / 2) / zoom;
    const y = (box.top + box.height / 2 - e.clientY) / zoom;
    // Sát mép thì vệt sáng nằm ngay chỗ viền gần con trỏ. Vào sâu trong nút thì nó về góc trên trái và lệch theo con trỏ
    const nearest = loopPosition(x, y, halfX, halfY);
    const corner = loopPosition(-halfX, halfY, halfX, halfY);
    const sway = corner - (x / halfX) * MOTION.swayX - (y / halfY) * MOTION.swayY;
    const depth = clamp(Math.min(halfX - Math.abs(x), halfY - Math.abs(y)) / (halfY * 0.8), 0, 1);
    return wrap(nearest + gapTo(sway, nearest) * depth * depth * (3 - 2 * depth));
  };

  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at.canvas, canvas.width / ratio, canvas.height / ratio);
    gl.uniform1f(at.pixel, 1 / ratio);
    gl.uniform2f(at.half, halfX, halfY);
    gl.uniform1f(at.spot, spot);
    const [x, y] = rimPoint(spot, halfX, halfY);
    const pull = 1 - (0.35 * halfY) / Math.hypot(x, y);
    gl.uniform2f(at.entry, x * pull, y * pull);
    const shown = level * level * (3 - 2 * level);
    gl.uniform1f(at.intensity, shown * LIGHT.strength * (1 + press * MOTION.flash));
    gl.uniform2f(at.window, LIGHT.length + press * 0.06, LIGHT.fade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const step = (now: number) => {
    frame = 0;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    level = clamp(level + (hovered ? dt / MOTION.fadeIn : -dt / MOTION.fadeOut), 0, 1);
    const gap = gapTo(target, spot);
    spot = wrap(spot + gap * (1 - Math.exp(-dt * MOTION.follow)));
    press *= Math.exp(-dt * MOTION.flashDecay);
    draw();
    // Con trỏ dừng hoặc ánh sáng đã tắt thì ngừng vẽ, đỡ tốn máy
    if (hovered ? level < 1 || Math.abs(gap) > 0.0002 || press > 0.002 : level > 0) wake();
    else last = 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(step);
  };

  const listeners = new AbortController();
  const passive = { passive: true, signal: listeners.signal };
  const follow = (e: PointerEvent) => {
    target = aim(e);
    wake();
  };
  button.addEventListener(
    "pointerenter",
    (e) => {
      hovered = true;
      pickColors();
      follow(e);
      if (!level) spot = target; // hiện ra ngay chỗ con trỏ đi vào, không trượt từ chỗ cũ tới
    },
    passive,
  );
  button.addEventListener("pointermove", follow, passive);
  button.addEventListener(
    "pointerleave",
    (e) => {
      hovered = false;
      follow(e);
    },
    passive,
  );
  button.addEventListener(
    "pointerdown",
    () => {
      press = 1;
      wake();
    },
    passive,
  );

  const resize = new ResizeObserver(([entry]) => {
    ratio = devicePixelRatio || 1;
    // Vẽ đúng bằng số điểm ảnh thật trên màn hình và đặt mép nút trùng mép điểm ảnh, nếu không nét 1px sẽ bị nhoè
    const exact = entry.devicePixelContentBoxSize?.[0];
    const { inlineSize, blockSize } = entry.contentBoxSize[0];
    canvas.width = pixels(inlineSize * ratio, exact?.inlineSize);
    canvas.height = pixels(blockSize * ratio, exact?.blockSize);
    const edge = Math.round(PAD * ratio);
    halfX = Math.max(canvas.width - edge * 2, 1) / ratio / 2;
    halfY = Math.max(canvas.height - edge * 2, 1) / ratio / 2;
    draw();
  });
  try {
    resize.observe(canvas, { box: "device-pixel-content-box" });
  } catch {
    resize.observe(canvas); // trình duyệt cũ không báo được số điểm ảnh thật
  }

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    resize.disconnect();
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

/** Lớp ánh sáng trên viền, hiện khi rê chuột vào nút. Đặt trực tiếp trong nút có `relative`, ngay sau viền. */
export function RimLight({ stops /* LIGHT MODE , lightStops */ }: { stops: Stops /* LIGHT MODE ; lightStops: Stops */ }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => startLight(canvas.current!, canvas.current!.parentElement!, stops /* LIGHT MODE , lightStops */), [stops /* LIGHT MODE , lightStops */]);
  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute"
      style={{ inset: -PAD, width: `calc(100% + ${PAD * 2}px)`, height: `calc(100% + ${PAD * 2}px)` }}
    />
  );
}
