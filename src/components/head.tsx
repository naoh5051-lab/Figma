import { useEffect, useRef } from "react";
import { reducedMotion } from "./appear";

/** Thông số đầu và mắt nhân vật nhìn theo chuột. Đơn vị px tính trên hình nhân vật rộng 405,6px. */
const LOOK = {
  reach: 260, // chuột càng xa thì nhìn càng hết cỡ; số này nhỏ thì phản ứng mạnh hơn khi chuột ở gần
  turnX: 9, // khuôn mặt xoay sang trái, phải
  turnY: 6, // khuôn mặt ngẩng lên, cúi xuống
  glasses: 1.2, // kính nhô ra trước mặt nên dịch nhiều hơn mặt bấy nhiêu lần
  gazeX: 9, // mắt liếc ngang, cộng thêm vào độ xoay của mặt
  gazeY: 7, // mắt liếc dọc
  shiftX: 4, // cả đầu nhích sang ngang
  shiftY: 2.5, // cả đầu nhích lên xuống
  tilt: 2.2, // cả đầu nghiêng (độ)
  headSpeed: 6.5, // độ nhanh của đầu, nhỏ hơn thì lười hơn
  eyeSpeed: 15, // độ nhanh của mắt, lớn hơn đầu để mắt liếc trước rồi đầu mới quay theo
};

const IMAGE = { w: 405.6, h: 792.66 };
const HEIGHT = 298.4; // phần ảnh có đầu, tính từ mép trên
const CENTER = { x: 199, y: 175 }; // giữa khuôn mặt
const layers = ["02-head", "03-eye-left", "04-eye-right", "05-glasses"].map((name) => `/images/hero/${name}.png`);

const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

/*
 * Coi khuôn mặt như mặt cầu: giữa mặt dịch nhiều, càng ra rìa càng ít, nhờ vậy ảnh phẳng trông như đang xoay.
 * Gọng kính cứng ở phía trước, chỉ hai càng kính co giãn để vẫn dính vào tai.
 */
const FRAGMENT = `#version 300 es
precision highp float;
out vec4 color;
uniform vec2 turn, gaze;
uniform vec3 screen; // rộng, cao của tranh và số điểm ảnh trên mỗi px
uniform sampler2D head, eyeLeft, eyeRight, glasses;

const vec2 SIZE = vec2(${IMAGE.w}, ${HEIGHT}), CENTER = vec2(${CENTER.x}., ${CENTER.y}.), RADIUS = vec2(108., 125.);
float round2(vec2 q) { vec2 d = (q - CENTER) / RADIUS; return dot(d, d); }
float faceDepth(vec2 q) { float r = round2(q); return max(0., 1. - r * r); }
float glassesDepth(vec2 q) { return 1. - smoothstep(76., 104., abs(q.x - CENTER.x)); }
vec4 over(vec4 top, vec4 under) { return top + under * (1. - top.a); }

vec4 pixel(sampler2D image, vec2 q) { return texture(image, q / SIZE, -1.); }

/* Ánh sáng hắt lên tóc, đúng theo hai vòng hair-light trong thiết kế */
vec4 light(vec2 p, vec2 center, vec3 tint, float strength) {
  float r = distance(p, center) / 158.261;
  float a = r < .72 ? .3 * max(0., r - .55) / .17 : r < .86 ? mix(.3, .75, (r - .72) / .14) : mix(.75, 1., (r - .86) / .14);
  return vec4(tint, 1.) * a * strength * smoothstep(1.003, .997, r);
}

vec4 character(vec2 p) {
  vec2 q = p - turn * faceDepth(p);
  q = p - turn * faceDepth(q);
  vec4 c = pixel(head, q);

  vec4 glow = over(light(p, vec2(228.35, 176.35), vec3(44., 58., 168.) / 255., .45), light(p, vec2(169.56, 176.35), vec3(138., 47., 176.) / 255., .5));
  c.rgb += glow.rgb * .48 * (c.a - c.rgb);

  vec2 eye = p - turn * .92 - gaze;
  c = over(pixel(eyeLeft, eye), c);
  c = over(pixel(eyeRight, eye), c);

  vec2 frame = turn * ${LOOK.glasses};
  q = p - frame * glassesDepth(p);
  q = p - frame * glassesDepth(q);
  return over(pixel(glasses, q), c);
}

/* Mỗi điểm ảnh lấy trung bình 4 mẫu để viền kính không bị răng cưa */
void main() {
  vec2 at = vec2(gl_FragCoord.x, screen.y - gl_FragCoord.y);
  color = vec4(0.);
  for (int i = 0; i < 4; i++) color += .25 * character((at + vec2(i % 2, i / 2) * .5 - .25) / screen.z);
}`;

/** Chuẩn bị tranh vẽ cái đầu. Trả về hàm vẽ, hoặc null nếu máy không hỗ trợ. */
async function createPainter(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, powerPreference: "low-power" });
  if (!gl) return null;
  const images = await Promise.all(
    layers.map(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const height = Math.round((image.naturalHeight * HEIGHT) / IMAGE.h);
      return createImageBitmap(image, 0, 0, image.naturalWidth, height, { premultiplyAlpha: "premultiply" });
    }),
  );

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

  images.forEach((image, i) => {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program, ["head", "eyeLeft", "eyeRight", "glasses"][i]), i);
    image.close();
  });

  const screen = gl.getUniformLocation(program, "screen");
  const turn = gl.getUniformLocation(program, "turn");
  const gaze = gl.getUniformLocation(program, "gaze");
  /* zoom: sân khấu đang phóng to, thu nhỏ bao nhiêu lần, để tranh luôn nét đúng bằng màn hình */
  return (head: Vector, eyes: Vector, zoom: number) => {
    const density = devicePixelRatio * zoom;
    const width = Math.ceil(IMAGE.w * density);
    const height = Math.ceil(HEIGHT * density);
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width / density}px`;
      canvas.style.height = `${height / density}px`;
      gl.viewport(0, 0, width, height);
      gl.uniform3f(screen, width, height, density);
    }
    gl.uniform2f(turn, head.x * LOOK.turnX, head.y * LOOK.turnY);
    gl.uniform2f(gaze, eyes.x * LOOK.gazeX, eyes.y * LOOK.gazeY);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

type Vector = { x: number; y: number };

/** Lò xo êm: khởi động từ từ, tới nơi thì dừng hẳn, không nảy. */
function createSpring(speed: number) {
  const at = { x: 0, y: 0 };
  const v = { x: 0, y: 0 };
  return {
    at,
    step(to: Vector, dt: number) {
      const decay = Math.exp(-speed * dt);
      let moving = false;
      for (const k of ["x", "y"] as const) {
        const gap = at[k] - to[k];
        const pull = (v[k] + speed * gap) * dt;
        v[k] = (v[k] - speed * pull) * decay;
        at[k] = to[k] + (gap + pull) * decay;
        if (Math.abs(at[k] - to[k]) < 0.0005 && Math.abs(v[k]) < 0.0005) {
          at[k] = to[k];
          v[k] = 0;
        } else moving = true;
      }
      return moving;
    },
  };
}

const layer = "absolute inset-0 size-full object-cover";
const headMask = "url(/images/hero/head-mask.png)";

/** Đầu nhân vật nhìn theo chuột: mắt liếc trước, đầu xoay theo sau. Chuột ra khỏi trang thì nhìn thẳng lại. */
export function Head() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(hover: hover)").matches) return;
    const box = boxRef.current!;
    const canvas = canvasRef.current!;
    const still = box.firstElementChild as HTMLElement;
    const head = createSpring(LOOK.headSpeed);
    const eyes = createSpring(LOOK.eyeSpeed);
    const target = { x: 0, y: 0 };
    let paint: Awaited<ReturnType<typeof createPainter>> = null;
    let time = 0;
    let frame = 0;
    let zoom = 1;

    const measure = () => {
      zoom = box.parentElement!.getBoundingClientRect().width / IMAGE.w;
    };
    const draw = () => {
      paint!(head.at, eyes.at, zoom);
      const { x, y } = head.at;
      box.style.transform = x || y ? `translate(${x * LOOK.shiftX}px, ${y * LOOK.shiftY}px) rotate(${x * LOOK.tilt}deg)` : "";
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - time) / 1000);
      time = now;
      const headMoving = head.step(target, dt);
      const eyesMoving = eyes.step(target, dt);
      draw();
      frame = headMoving || eyesMoving ? requestAnimationFrame(tick) : 0;
    };
    const look = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (paint && !frame) {
        time = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const follow = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const area = box.parentElement!.getBoundingClientRect();
      if (area.bottom < 0) return; // đã cuộn qua nhân vật
      const scale = area.width / IMAGE.w;
      const x = (e.clientX - area.left) / scale - CENTER.x;
      const y = (e.clientY - area.top) / scale - CENTER.y;
      const far = Math.hypot(x, y) + LOOK.reach;
      look(x / far, y / far);
    };
    const rest = () => look(0, 0);
    const resize = () => {
      measure();
      if (paint) draw();
    };
    const lost = () => {
      // Trình duyệt thu hồi bộ nhớ đồ hoạ: quay về ảnh tĩnh
      cancelAnimationFrame(frame);
      paint = null;
      box.style.transform = "";
      canvas.style.visibility = "hidden";
      still.style.visibility = "";
    };

    let active = true;
    createPainter(canvas)
      .catch(() => null)
      .then((ready) => {
        if (!active || !ready) return;
        paint = ready;
        measure();
        draw();
        canvas.style.visibility = "";
        still.style.visibility = "hidden";
        look(target.x, target.y);
      });
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("resize", resize);
    document.documentElement.addEventListener("pointerleave", rest);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("resize", resize);
      document.documentElement.removeEventListener("pointerleave", rest);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    // Xoay quanh cổ
    <div ref={boxRef} className="absolute inset-0" style={{ transformOrigin: `${CENTER.x}px 280px` }}>
      {/* Ảnh tĩnh: hiện trước khi tranh vẽ xong, và trên điện thoại */}
      <div className="absolute inset-0">
        <img src={layers[0]} alt="" className={layer} />
        {/* Ánh sáng hắt lên tóc, chỉ nằm trong hình đầu */}
        <div
          className="absolute inset-0 opacity-48 mix-blend-screen"
          style={{ maskImage: headMask, maskSize: "405.6px 792.66px", maskRepeat: "no-repeat" }}
        >
          <img src="/images/hero/hair-light-right.svg" width={316.522} height={316.522} alt="" className="absolute top-[18.09px] left-[11.3px]" />
          <img src="/images/hero/hair-light-left.svg" width={316.522} height={316.522} alt="" className="absolute top-[18.09px] left-[70.09px]" />
        </div>
        <img src={layers[1]} alt="" className={layer} />
        <img src={layers[2]} alt="" className={layer} />
        <img src={layers[3]} alt="" className={layer} />
      </div>
      <canvas ref={canvasRef} className="absolute top-0 left-0" style={{ visibility: "hidden" }} />
    </div>
  );
}
