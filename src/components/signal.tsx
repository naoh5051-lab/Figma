import { useEffect, useRef, type ComponentProps } from "react";
import { reducedMotion } from "./appear";

/** Thông số nhiễu sóng khi rê chuột vào thẻ dự án. Độ nhiễu: 0 là hình sạch, 1 là mạnh nhất. */
const SIGNAL = {
  steps: 16, // số lần giật mỗi giây, nhỏ hơn thì giật cục hơn
  hello: 0.5, // vừa rê vào thì nhiễu rõ trong bấy nhiêu giây
  helloPower: 0.8, // độ nhiễu lúc vừa rê vào
  rest: 0.12, // độ nhiễu nền trong lúc vẫn để chuột
  burst: { min: 0.35, max: 0.65 }, // độ nhiễu của những cú chớp ngẫu nhiên sau đó
  burstTime: { min: 0.15, max: 0.32 }, // mỗi cú chớp kéo dài (giây)
  burstGap: { min: 1.1, max: 2.3 }, // nghỉ giữa hai cú chớp (giây)
  goodbye: 0.22, // rê chuột ra thì sóng ổn định lại trong bấy nhiêu giây
  shift: 8, // dải hình lệch ngang nhiều nhất (px)
  split: 1.6, // viền đỏ, xanh tách ra khỏi dải lệch (px)
  snow: 0.11, // hạt nhiễu li ti
  roll: 70, // vệt sóng trôi dọc hình (px mỗi giây)
};

const BANDS = 4; // số dải hình có thể lệch cùng lúc
const EDGE = 1.5; // viền khung của hình đứng yên, chỉ bên trong bị nhiễu (px)

const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 color;
uniform sampler2D image;
uniform vec4 bands[${BANDS}]; // giữa dải, nửa bề cao, độ lệch, độ tách màu
uniform vec3 screen; // rộng, cao của tranh và số điểm ảnh trên mỗi px
uniform vec4 inside; // phần nằm trong viền khung: trái, trên, phải, dưới
uniform vec3 wave; // độ nhiễu, lần giật thứ mấy, vị trí vệt sóng

float random(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * .1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
vec4 pixel(vec2 at, float x) { return texelFetch(image, ivec2(clamp(at.x - x, inside.x, inside.z), at.y), 0); }

void main() {
  float power = wave.x, beat = wave.y;
  vec2 at = vec2(gl_FragCoord.x, screen.y - gl_FragCoord.y);
  if (any(lessThan(at, inside.xy)) || any(greaterThan(at, inside.zw))) {
    color = texelFetch(image, ivec2(at), 0);
    return;
  }
  vec2 p = floor(at / screen.z); // tính theo px để màn hình nét hay thường đều nhiễu to như nhau
  float roll = exp(-pow((p.y - wave.z) / 13., 2.)) * power;

  float shift = 0., split = 0.;
  for (int i = 0; i < ${BANDS}; i++) {
    if (abs(p.y - bands[i].x) < bands[i].y) { shift += bands[i].z; split += bands[i].w; }
  }
  float line = random(vec2(p.y, beat));
  shift += step(1. - .22 * power, line) * (line * 40. - floor(line * 40.) > .5 ? 1. : -1.);
  shift += roll * (2. + 2. * random(vec2(p.y, beat + 7.)));
  shift = round(shift * screen.z);
  split = round(split * screen.z);

  vec4 middle = pixel(at, shift), left = pixel(at, shift - split), right = pixel(at, shift + split);
  color = vec4(left.r, middle.g, right.b, max(middle.a, max(left.a, right.a)));

  float grain = random(p + beat * 17.) - .5;
  float dash = step(1. - .009 * power, random(vec2(floor(p.x / 7. + line * 9.), p.y + beat * 31.)));
  float dim = 1. - power * (.1 * random(vec2(beat, 3.)) + .06 * mod(p.y, 2.));
  color.rgb = color.rgb * dim + color.a * (grain * ${SIGNAL.snow} * power + dash * .16 + roll * .06);
  color.rgb = clamp(color.rgb, 0., color.a);
}`;

type Screen = {
  canvas: HTMLCanvasElement;
  load: (img: HTMLImageElement) => void;
  draw: (power: number, beat: number, time: number) => void;
};

const between = ({ min, max }: { min: number; max: number }) => min + Math.random() * (max - min);

/** Tranh vẽ nhiễu, cả bốn thẻ dùng chung vì mỗi lúc chỉ rê vào một thẻ. Trả về null nếu máy không hỗ trợ. */
function createScreen(): Screen | null {
  const canvas = document.createElement("canvas");
  canvas.className = "pointer-events-none absolute";
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const places = { bands: at("bands"), screen: at("screen"), inside: at("inside"), wave: at("wave") };
  const copy = document.createElement("canvas");
  const pen = copy.getContext("2d")!;
  let height = 0;

  // Trình duyệt thu hồi bộ nhớ đồ hoạ: về hình sạch, lần rê chuột sau dựng lại tranh mới
  canvas.addEventListener("webglcontextlost", () => {
    stopCurrent?.();
    canvas.remove();
    screen = undefined;
  });

  return {
    canvas,
    /** Chép hình của thẻ vào tranh và đặt tranh đè đúng lên hình, khớp từng điểm ảnh. */
    load(img) {
      const density = devicePixelRatio;
      const box = img.getBoundingClientRect();
      const card = img.parentElement!;
      const frame = card.getBoundingClientRect();
      // Hình nằm giữa khung và giữ đúng tỉ lệ
      const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      const x = box.left + (box.width - w) / 2;
      const y = box.top + (box.height - h) / 2;
      const left = Math.floor(x * density) / density;
      const top = Math.floor(y * density) / density;
      copy.width = Math.ceil((x + w - left) * density);
      copy.height = Math.ceil((y + h - top) * density);
      pen.drawImage(img, (x - left) * density, (y - top) * density, w * density, h * density);

      canvas.width = copy.width;
      canvas.height = copy.height;
      height = copy.height / density;
      canvas.style.width = `${copy.width / density}px`;
      canvas.style.height = `${height}px`;
      canvas.style.left = `${left - frame.left - card.clientLeft}px`;
      canvas.style.top = `${top - frame.top - card.clientTop}px`;
      gl.viewport(0, 0, copy.width, copy.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, copy);
      gl.uniform3f(places.screen, copy.width, copy.height, density);
      const edge = Math.ceil(EDGE * density);
      gl.uniform4f(places.inside, edge + 0.5, edge + 0.5, copy.width - edge - 0.5, copy.height - edge - 0.5);
      img.after(canvas);
    },
    draw(power, beat, time) {
      const bands = new Float32Array(BANDS * 4);
      // Nhiễu càng mạnh càng nhiều dải lệch; có nhịp không lệch gì để thấy khựng lại
      const count = Math.floor(Math.random() * (power * BANDS + 0.6));
      for (let i = 0; i < count; i++) {
        const strength = power * (0.35 + 0.65 * Math.random());
        const side = Math.random() < 0.5 ? -1 : 1;
        const tall = Math.random() < 0.3 ? 10 + 14 * Math.random() : 1.5 + 5 * Math.random();
        bands.set([Math.random() * height, tall, side * strength * SIGNAL.shift, side * strength * SIGNAL.split], i * 4);
      }
      gl.uniform4fv(places.bands, bands);
      gl.uniform3f(places.wave, power, beat % 1000, ((time * SIGNAL.roll) % (height + 160)) - 40);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}

let screen: Screen | null | undefined; // chưa dựng: undefined, máy không hỗ trợ: null
let stopCurrent: (() => void) | null = null; // trả lại hình sạch cho thẻ đang nhiễu

/** Hình của thẻ dự án: rê chuột vào thẻ thì nhiễu nhẹ như bắt sóng yếu, rê ra thì hình sạch lại. */
export function SignalImage(props: ComponentProps<"img">) {
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(hover: hover)").matches) return;
    const img = ref.current!;
    const card = img.closest("article")!;
    let frame = 0;
    let start = 0; // lúc bắt đầu nhiễu
    let left = 0; // lúc chuột rời thẻ
    let beat = -1;
    let power = 0;
    let burst = { from: 0, to: 0, power: 0 };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      start = 0;
      img.style.visibility = "";
      if (screen) screen.canvas.style.display = "none";
      if (stopCurrent === stop) stopCurrent = null;
    };
    const nextBurst = (after: number) => {
      const from = after + between(SIGNAL.burstGap);
      burst = { from, to: from + between(SIGNAL.burstTime), power: between(SIGNAL.burst) };
    };
    const begin = (now: number) => {
      stopCurrent?.();
      if (screen === undefined) screen = createScreen();
      if (!screen) return false;
      stopCurrent = stop;
      start = now;
      beat = -1;
      nextBurst(SIGNAL.hello);
      screen.load(img);
      return true;
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!start) {
        // Hình còn đang xuất hiện thì chờ xong mới nhiễu
        if (img.dataset.appear !== undefined || !img.complete || !img.naturalWidth) return;
        if (!begin(now)) return stop();
      }
      const time = (now - start) / 1000;
      const step = Math.floor(time * SIGNAL.steps);
      if (step === beat) return;
      beat = step;

      if (left) {
        const settle = 1 - (now - left) / 1000 / SIGNAL.goodbye;
        if (settle <= 0) return stop();
        screen!.draw(power * settle, beat, time);
        return;
      }
      if (time > burst.to) nextBurst(time);
      if (time < SIGNAL.hello) power = SIGNAL.helloPower * (1 - 0.5 * (time / SIGNAL.hello));
      else power = time > burst.from ? burst.power : SIGNAL.rest;
      screen!.draw(power, beat, time);
      if (img.style.visibility !== "hidden") {
        screen!.canvas.style.display = "";
        img.style.visibility = "hidden";
      }
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (left && start) nextBurst((e.timeStamp - start) / 1000);
      left = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      if (start) left = performance.now();
      else stop();
    };
    const resize = () => {
      if (start) screen!.load(img);
      beat = -1;
    };

    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      stop();
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <img ref={ref} {...props} />;
}
