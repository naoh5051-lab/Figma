import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { reducedMotion } from "./appear";
import { inkField, inkOutline } from "./ink";

/** Kịch bản chuyển động, tính bằng giây từ lúc bắt đầu: [bắt đầu, kết thúc]. */
const SCRIPT = {
  // 01 – đào tới gốc
  light1: [0, 1], // bậc 1 thấm màu
  dig: [0.7, 1.3], // mặt đất mở ra
  rise: [1.1, 2.1], // khối gốc rễ được nâng lên
  // khối đi từ 01 sang 02, vào đúng chỗ của nó trong giải pháp
  link1: [2.3, 3.2], // đường nối 01 → 02 ở danh sách bên phải
  go1: [2.4, 5],
  // 02 – thiết kế giải pháp
  light2: [3, 3.9],
  slot: [3.9, 4.3], // nét đứt vạch sẵn chỗ cho từng mảnh
  part: [4.9, 5.6], // mảnh nhỏ thả xuống cạnh khối
  panel: [5.2, 6.3], // tấm lớn hạ xuống
  // khối đi tiếp từ 02 sang 03
  link2: [6.3, 7.1],
  go2: [6.5, 9],
  // 03 – đo hiệu quả
  light3: [6.7, 7.6],
  bar1: [7.9, 8.5], // hai cột đầu mọc lên khi khối đi ngang qua
  bar2: [8.2, 8.9],
  grow: [8.9, 9.8], // chính khối đó cao lên thành cột cao nhất
  link3: [9.2, 10], // đường nét đứt sau bước 03
  // giữ hình hoàn chỉnh cho người xem kịp đọc, rồi trở về nét vẽ và kể lại
  fade: [13.6, 14.2], // các khối mờ đi
  drain: [13.8, 14.8], // màu rút xuống
  end: 15.2,
} as const;

const TRAIL = { lag: 0.95, pieces: 18 }; // vệt sáng: đuôi chậm hơn đầu bấy nhiêu giây, chia thành bấy nhiêu đoạn mờ dần

type Range = readonly [number, number];
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (k: number) => (1 - Math.cos(k * Math.PI)) / 2;
const settle = (k: number) => 1 - (1 - k) ** 3;
/** Vượt quá một chút rồi về đúng chỗ. */
const bounce = (k: number) => 1 + 2.1 * (k - 1) ** 3 + 1.1 * (k - 1) ** 2;
const during = (t: number, [from, to]: Range) => clamp((t - from) / (to - from));

/* ---------- Hình học: mọi khối đặt theo toạ độ 3 chiều, x về bên phải, y về bên trái, z lên trên ---------- */

type Point = readonly [number, number, number];
type Box = { x: number; y: number; z: number; w: number; d: number; h: number };

const VIEW = { w: 533, h: 511 };
const flat = (v: number) => Math.round(v * 100) / 100;
const iso = (x: number, y: number, z: number) => [flat(125.32 + (x - y) * 0.87035), flat(348.21 + (x + y) * 0.5025 - z * 1.005)] as const;
const line = (...points: Point[]) => `M${points.map((p) => iso(...p).join(" ")).join("L")}`;

/** Ba mặt nhìn thấy của một khối: trái, phải, trên. */
const faces = ({ x, y, z, w, d, h }: Box) => {
  const [right, front, top] = [x + w, y + d, z + h];
  return [
    `${line([x, front, z], [right, front, z], [right, front, top], [x, front, top])}Z`,
    `${line([right, front, z], [right, y, z], [right, y, top], [right, front, top])}Z`,
    `${line([x, y, top], [right, y, top], [right, front, top], [x, front, top])}Z`,
  ];
};

const STEPS = [48, 102, 156].map((h, i) => ({ x: 0, y: -144 * i, z: 0, w: 180, d: 144, h }));
const [GROUND1, GROUND2, GROUND3] = STEPS.map((s) => s.h);

const HOLE = { x: 42, y: 42, size: 60 };
const CUBE = 30; // cạnh của khối gốc rễ, bằng cạnh các cột ở bậc 3
const PLACE = [106.5, -37.5] as const; // chỗ của khối trong giải pháp ở bậc 2
const PART: Box = { x: 21, y: -54, z: GROUND2, w: 57, d: 36, h: 13.2 };
const PANEL: Box = { x: 21, y: -129, z: GROUND2 + 33, w: 99, d: 54, h: 9.6 };
const BARS: Box[] = [24, 48, 78].map((h, i) => ({ x: 48, y: -189 - 42 * i, z: GROUND3, w: 30, d: 30, h }));

/** Mũi tên từ chỗ đào lên tới cột cao nhất. */
const PATH: Point[] = [
  [105, 72, GROUND1],
  [150, 72, GROUND1],
  [150, 0, GROUND1],
  [150, 0, GROUND2],
  [150, -144, GROUND2],
  [150, -144, GROUND3],
  [150, -258, GROUND3],
  [85.2, -258, GROUND3],
];
/* Đầu ngoài của hai cánh mũi tên; cả hai xuất phát từ mũi nhọn, tức điểm cuối của PATH */
const WINGS: Point[] = [
  [97.2, -268.8, GROUND3],
  [97.2, -247.2, GROUND3],
];

const between = (a: Point, b: Point, k: number) => a.map((v, i) => mix(v, b[i], k)) as unknown as Point;
const gap = (a: Point, b: Point) => Math.hypot(...a.map((v, i) => v - b[i]));
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

/** Đường đi qua các điểm, bo tròn ở góc. Trả về hàm: đi được bao nhiêu phần (0–1) thì đang ở đâu. */
function route(corners: Point[], radius: number) {
  const points = corners.flatMap((p, i) => {
    const [before, after] = [corners[i - 1], corners[i + 1]];
    if (!before || !after) return [p];
    const start = between(p, before, Math.min(0.5, radius / gap(p, before)));
    const end = between(p, after, Math.min(0.5, radius / gap(p, after)));
    return Array.from({ length: 13 }, (_, n) => between(between(start, p, n / 12), between(p, end, n / 12), n / 12));
  });
  const lengths = points.slice(1).map((p, i) => gap(p, points[i]));
  const total = sum(lengths);
  return (k: number) => {
    let left = clamp(k) * total;
    const i = lengths.findIndex((length) => {
      if (left <= length) return true;
      left -= length;
      return false;
    });
    return i < 0 ? points[points.length - 1] : between(points[i], points[i + 1], lengths[i] ? left / lengths[i] : 0);
  };
}

/* Đường đi của khối, tính theo tâm mặt đáy. Lên bậc thì nhấc quá mép một chút rồi đặt xuống, không chạm vào vách. */
const HOVER = GROUND1 + 36;
const half = CUBE / 2;
const toSolution = route(
  [
    [72, 72, HOVER],
    [122, 72, GROUND1],
    [150, 72, GROUND1],
    [150, half, GROUND1],
    [150, half, GROUND2 + 12],
    [150, -14, GROUND2],
    [140, -34, GROUND2],
    [...PLACE, GROUND2],
  ],
  16,
);
const toImpact = route(
  [
    [...PLACE, GROUND2],
    [142, -41, GROUND2],
    [150, -66, GROUND2],
    [150, half - 144, GROUND2],
    [150, half - 144, GROUND3 + 12],
    [150, -158, GROUND3],
    [150, -258, GROUND3],
    [63, -258, GROUND3],
  ],
  16,
);

/** Khối gốc rễ ở giây thứ t. Chỉ có một khối, đi xuyên suốt từ lòng đất ở bậc 1 tới bậc 3. */
function cubeAt(t: number): Point {
  if (t < SCRIPT.go1[0]) return [72, 72, mix(GROUND1 - 84, HOVER, settle(during(t, SCRIPT.rise)))];
  if (t < SCRIPT.go2[0]) return toSolution(smooth(during(t, SCRIPT.go1)));
  return toImpact(smooth(during(t, SCRIPT.go2)));
}

/** Khối đang ở chỗ nào của mũi tên, tính bằng độ dài từ gốc mũi tên. Qua khỏi mũi nhọn thì tính tiếp sang hai cánh. */
const TIP = PATH[PATH.length - 1];
const PATH_LENGTH = sum(PATH.slice(1).map((p, i) => gap(p, PATH[i])));
const WING = gap(WINGS[0], TIP);
const FULL_LENGTH = PATH_LENGTH + WING; // tính cả đoạn rẽ ra cánh
function along([x, y, z]: Point) {
  const part = (v: number, max: number) => Math.min(max, Math.max(0, v));
  const climb = y < 40 ? part(z - GROUND1, 54) + part(z - GROUND2, 54) : 0;
  return (
    part(x - 105, y > 40 ? 45 : 0) +
    (y > 40 ? 0 : 45) +
    part(72 - y, 216) +
    climb +
    part(-144 - y, 114) +
    (y < -240 ? part(150 - x, 64.8 + WING) : 0)
  );
}

/** Đoạn mũi tên từ độ dài a tới b. Tới mũi nhọn thì rẽ nhánh ra cả hai cánh. */
function stretch(a: number, b: number) {
  const points: Point[] = [];
  let walked = 0;
  for (let i = 1; i < PATH.length; i++) {
    const length = gap(PATH[i], PATH[i - 1]);
    const [from, to] = [(a - walked) / length, (b - walked) / length];
    walked += length;
    if (to <= 0 || from >= 1) continue;
    if (!points.length) points.push(between(PATH[i - 1], PATH[i], clamp(from)));
    points.push(between(PATH[i - 1], PATH[i], clamp(to)));
  }
  let d = points.length > 1 ? line(...points) : "";
  if (b > PATH_LENGTH) {
    const [from, to] = [a, b].map((v) => WINGS.map((end) => between(TIP, end, clamp((v - PATH_LENGTH) / WING))));
    d += a <= PATH_LENGTH ? line(to[0], TIP, to[1]) : line(from[0], to[0]) + line(from[1], to[1]);
  }
  return d;
}

/* Phần mũi tên nằm trên mỗi bậc (từ độ dài nào tới độ dài nào), để đổi từ nét sáng sang nét đen cùng lúc bậc đó thấm màu */
const ARROW = [
  [0, 2],
  [2, 4],
  [4, 7],
].map((ends) => ends.map((end) => sum(PATH.slice(1, end + 1).map((p, i) => gap(p, PATH[i])))));
ARROW[2][1] = FULL_LENGTH;
/** Mũi tên trên bậc i khi khối đã đi được tới độ dài head. */
const arrow = (i: number, head: number) => (head > ARROW[i][0] ? stretch(ARROW[i][0], Math.min(ARROW[i][1], head)) : "");

const lifted = (box: Box, z: number) =>
  line([box.x, box.y + box.d, box.z], [box.x, box.y + box.d, z]) +
  line([box.x + box.w, box.y + box.d, box.z], [box.x + box.w, box.y + box.d, z]) +
  line([box.x + box.w, box.y, box.z], [box.x + box.w, box.y, z]);
const footprint = (x: number, y: number, w: number, d: number, z: number) =>
  `${line([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z])}Z`;

/* ---------- Màu: mỗi bậc một màu, trùng màu bước ở danh sách bên phải ---------- */

const INK = "#0a0715"; // nét của bản màu
const PALETTE = [
  { name: "var(--color-purple)", top: ["#c088ff", "#a565f6", "#a261f4", "#9e5cf3"], side: ["#af6eff", "#7d4bcd", "#472f78"] },
  { name: "var(--color-cyan)", top: ["#a2fff6", "#66e6de", "#60e2da", "#59ded6"], side: ["#2fb5b3", "#1f8089", "#154853"] },
  { name: "var(--color-yellow)", top: ["#ffdca3", "#ffc06f", "#ffbc68", "#ffb860"], side: ["#ff8b55", "#c9573c", "#6d2d2c"] },
];
/* Mỗi khối: mặt trái, phải, trên */
const PINK = ["#ff90d1", "#eb63b7", "#ffb4e4"];
const WHITE = ["#f8f8ff", "#dad6f1", "#ffffff"];
const PURPLE = ["#b071ff", "#8751da", "#cc99ff"];
const LIME = ["#caef19", "#afd20f", "#e7fc59"];

function Cuboid({ part, box, colors }: { part?: string; box: Box; colors: string[] }) {
  return (
    <g data-part={part}>
      {faces(box).map((d, i) => (
        <path key={i} d={d} fill={colors[i]} />
      ))}
    </g>
  );
}

/** Số bậc nằm nghiêng theo mặt bên phải. */
function StepNumber({ step, fill }: { step: number; fill: string }) {
  const [x, y] = iso(180, 144 - 144 * step, STEPS[step].h);
  return (
    <text
      transform={`matrix(.866 -.5 0 1 ${flat(x + 11.49)} ${flat(y + 32.8)})`}
      fill={fill}
      stroke="none"
      className="font-display text-[36px] font-semibold tracking-[-.02em]"
    >
      0{step + 1}
    </text>
  );
}

const defs = (
  <defs>
    {PALETTE.map(({ top, side }, i) => (
      <g key={i}>
        {/* Mặt trên có hai vạch trắng ở góc gần, như các hình của My Philosophy */}
        <linearGradient id={`step-top-${i}`} x2="0" y2="1">
          <stop stopColor={top[0]} />
          <stop offset=".73" stopColor={top[1]} />
          <stop offset=".73" stopColor="#fff" />
          <stop offset=".8" stopColor="#fff" />
          <stop offset=".8" stopColor={top[2]} />
          <stop offset=".88" stopColor={top[3]} />
          <stop offset=".88" stopColor="#fff" />
        </linearGradient>
        <linearGradient id={`step-side-${i}`} x2="0" y2="1">
          <stop stopColor={side[0]} />
          <stop offset=".53" stopColor={side[1]} />
          <stop offset="1" stopColor={side[2]} />
        </linearGradient>
        <clipPath id={`step-ink-${i}`}>
          <path data-part={`ink-${i}`} />
        </clipPath>
      </g>
    ))}
    <filter id="trail-glow" x="-20" y="-20" width={VIEW.w + 40} height={VIEW.h + 40} filterUnits="userSpaceOnUse">
      <feGaussianBlur stdDeviation="4" />
    </filter>
    {/* Khối đang ở dưới lòng đất thì chỉ thấy phần lọt trong miệng hố */}
    <clipPath id="above-ground">
      <path
        d={`${line([HOLE.x, HOLE.y + HOLE.size, 400], [HOLE.x, HOLE.y + HOLE.size, GROUND1], [HOLE.x + HOLE.size, HOLE.y + HOLE.size, GROUND1], [HOLE.x + HOLE.size, HOLE.y, GROUND1], [HOLE.x + HOLE.size, HOLE.y, 400])}Z`}
      />
    </clipPath>
  </defs>
);

const holeCenter = iso(HOLE.x + HOLE.size / 2, HOLE.y + HOLE.size / 2, GROUND1);

const trailPieces = Array.from({ length: TRAIL.pieces }, (_, i) => <path key={i} opacity={Math.min(1, ((i + 1) / TRAIL.pieces) * 1.3)} />);

/** Toàn bộ hình ở trạng thái hoàn chỉnh. Máy tắt chuyển động thì giữ nguyên hình này. */
const drawing: ReactNode = (
  <>
    {defs}
    {[2, 1, 0].map((i) => (
      <g key={i}>
        <g stroke="#ecebf0" strokeOpacity=".85">
          {faces(STEPS[i]).map((d, f) => (
            <path key={f} d={d} fill={f === 2 ? "var(--color-panel)" : "var(--color-bg)"} />
          ))}
          <StepNumber step={i} fill={PALETTE[i].name} />
          <path data-arrow={i} d={arrow(i, FULL_LENGTH)} strokeWidth="2.7" />
        </g>
        <g data-part={`step-${i}`}>
          <Cuboid box={STEPS[i]} colors={["#fff", `url(#step-side-${i})`, `url(#step-top-${i})`]} />
          <StepNumber step={i} fill="#fff" />
          <path data-arrow={i} d={arrow(i, FULL_LENGTH)} strokeWidth="2.7" />
        </g>
      </g>
    ))}

    <g data-part="objects">
      <path
        data-part="slot"
        d={footprint(PANEL.x, PANEL.y, PANEL.w, PANEL.d, GROUND2) + footprint(PLACE[0] - half, PLACE[1] - half, CUBE, CUBE, GROUND2)}
        strokeDasharray="3.6 3.6"
      />
      <path data-part="drop" d={lifted(PANEL, GROUND2)} strokeWidth="1.125" strokeDasharray="1.8 2.7" />
      <Cuboid part="panel" box={PANEL} colors={PURPLE} />
      <Cuboid part="part" box={PART} colors={WHITE} />

      <g data-part="hole">
        <path d={footprint(HOLE.x, HOLE.y, HOLE.size, HOLE.size, GROUND1)} fill="#18112e" />
        <path
          d={
            line([HOLE.x, HOLE.y, GROUND1], [HOLE.x, HOLE.y, GROUND1 - 33], [HOLE.x, HOLE.y + 27, GROUND1 - 33]) +
            line([HOLE.x, HOLE.y, GROUND1 - 33], [HOLE.x + 27, HOLE.y, GROUND1 - 33])
          }
          stroke="#cfa4ff"
          strokeWidth=".9"
        />
      </g>
      <path data-part="lift" stroke="#fff" strokeWidth="1.125" strokeDasharray="1.8 2.7" />

      {/* Vệt sáng: quầng hồng nhoè, vỏ đen để nổi trên cả mặt trắng, lõi sáng ở giữa; mờ dần về phía đuôi */}
      <g data-part="trail">
        <g stroke={PINK[0]} strokeWidth="13" filter="url(#trail-glow)">
          {trailPieces}
        </g>
        <g strokeWidth="5.6">{trailPieces}</g>
        <g stroke="#fff" strokeWidth="2.4">
          {trailPieces}
        </g>
      </g>

      <g data-part="ground">
        <Cuboid part="cube" box={BARS[2]} colors={PINK} />
      </g>
      <Cuboid part="bar-1" box={BARS[1]} colors={LIME} />
      <Cuboid part="bar-0" box={BARS[0]} colors={PURPLE} />
    </g>
  </>
);

/* ---------- Diễn hoạt ---------- */

/** Ô mực loang của từng bậc, tính trong khung vừa khít bậc đó. */
const areas = STEPS.map((s) => {
  const left = iso(s.x, s.y + s.d, 0)[0] - 2;
  const top = iso(s.x, s.y, s.h)[1] - 2;
  return { left, top, w: iso(s.x + s.w, s.y, 0)[0] + 2 - left, h: iso(s.x + s.w, s.y + s.d, 0)[1] + 2 - top };
});

export type Progress = { step: number; links: number[] };

/**
 * Hình bậc thang kể quy trình 3 bước. Chạy khi lọt vào màn hình, lặp lại; khuất hẳn thì lần sau kể lại từ đầu.
 * onProgress: báo đang ở bước mấy (1–3) và các đường nối đã chạy tới đâu (0–1), để danh sách bên phải sáng theo.
 */
export function ProcessDrawing({ onProgress }: { onProgress: (progress: Progress) => void }) {
  const ref = useRef<SVGSVGElement>(null);
  const report = useRef(onProgress);
  useEffect(() => {
    report.current = onProgress;
  });

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const svg = ref.current!;
    const parts = Object.fromEntries([...svg.querySelectorAll<SVGGElement>("[data-part]")].map((el) => [el.dataset.part!, el]));
    const arrows = STEPS.map((_, i) => [...svg.querySelectorAll<SVGPathElement>(`[data-arrow="${i}"]`)]);
    let ink = areas.map((a) => inkField(a.w, a.h));

    const show = (name: string, opacity: number) => {
      const el = parts[name];
      el.style.visibility = opacity > 0 ? "" : "hidden";
      el.style.opacity = opacity > 0 && opacity < 1 ? `${opacity}` : "";
    };
    const shape = (name: string, box: Box) => faces(box).forEach((d, i) => parts[name].children[i].setAttribute("d", d));

    /** Màu thấm từ chân bậc lên tới đỉnh. */
    const light = (i: number, k: number) => {
      const el = parts[`step-${i}`];
      el.style.visibility = k > 0 ? "" : "hidden";
      if (k <= 0 || k >= 1) return el.removeAttribute("clip-path");
      const { left, top, h } = areas[i];
      parts[`ink-${i}`].setAttribute("d", inkOutline(ink[i], -22 + smooth(k) * (h + 44)) || "M0 0");
      parts[`ink-${i}`].setAttribute("transform", `translate(${left} ${top + h}) scale(1 -1)`);
      el.setAttribute("clip-path", `url(#step-ink-${i})`);
    };

    const draw = (t: number) => {
      const s = SCRIPT;
      const drain = 1 - during(t, s.drain);
      [s.light1, s.light2, s.light3].forEach((range, i) => light(i, Math.min(during(t, range), drain)));
      const visible = 1 - smooth(during(t, s.fade));
      show("objects", visible);

      // Khối gốc rễ: còn ở dưới lòng đất thì chỉ thấy phần lọt trong miệng hố, tới bậc 3 thì cao dần lên
      const [x, y, z] = cubeAt(t);
      const grow = during(t, s.grow);
      const cube = { x: x - half, y: y - half, z, w: CUBE, d: CUBE, h: mix(CUBE, BARS[2].h, bounce(grow)) };
      show("cube", t > s.rise[0] ? 1 : 0);
      shape("cube", cube);
      if (t < s.rise[1]) parts.ground.setAttribute("clip-path", "url(#above-ground)");
      else parts.ground.removeAttribute("clip-path");

      // 01: hố mở ra từ giữa, nét đứt nối khối với chỗ vừa được đào
      const dig = settle(during(t, s.dig));
      show("hole", dig > 0 ? 1 : 0);
      parts.hole.setAttribute(
        "transform",
        `translate(${holeCenter.join(" ")}) scale(${flat(dig)}) translate(${-holeCenter[0]} ${-holeCenter[1]})`,
      );
      const away = t < s.go1[1] ? clamp((x - 72) / 18) : 1;
      show("lift", z > GROUND1 ? 1 - away : 0);
      if (z > GROUND1 && away < 1) parts.lift.setAttribute("d", lifted(cube, GROUND1));

      // Mũi tên vẽ ra dần theo khối: khối đi tới đâu, nét kéo tới đó
      const head = along([x, y, z]);
      arrows.forEach((layers, i) =>
        layers.forEach((path) => {
          path.setAttribute("d", arrow(i, head));
          path.style.opacity = visible < 1 ? `${visible}` : "";
        }),
      );

      // Vệt sáng chạy ở đầu nét, ngay sau khối; tới mũi nhọn thì tách đôi chạy ra hai cánh rồi tắt
      const tail = along(cubeAt(t - TRAIL.lag));
      const lit = head - tail > 1;
      show("trail", lit ? 1 : 0);
      if (lit) {
        for (let i = 0; i < TRAIL.pieces; i++) {
          const d = stretch(mix(tail, head, i / TRAIL.pieces), Math.min(FULL_LENGTH, mix(tail, head, (i + 1) / TRAIL.pieces) + 0.3));
          for (const layer of parts.trail.children) layer.children[i].setAttribute("d", d);
        }
      }

      // 02: nét đứt vạch chỗ, khối vào chỗ, mảnh nhỏ rồi tấm lớn hạ xuống ghép quanh khối
      show("slot", during(t, s.slot));
      const part = during(t, s.part);
      show("part", clamp(part * 3));
      shape("part", { ...PART, z: PART.z + 46 * (1 - bounce(part)) });
      const panel = during(t, s.panel);
      const sheet = { ...PANEL, z: PANEL.z + 70 * (1 - bounce(panel)) };
      show("panel", clamp(panel * 3));
      shape("panel", sheet);
      show("drop", clamp(panel * 3 - 1));
      parts.drop.setAttribute("d", lifted(sheet, GROUND2));

      // 03: hai cột đầu mọc lên khi khối đi ngang qua
      [s.bar1, s.bar2].forEach((range, i) => {
        const k = during(t, range);
        show(`bar-${i}`, k > 0 ? 1 : 0);
        shape(`bar-${i}`, { ...BARS[i], h: BARS[i].h * bounce(k) });
      });

      report.current({
        step: drain < 1 ? 1 : t >= s.light3[0] ? 3 : t >= s.light2[0] ? 2 : 1,
        links: [s.link1, s.link2, s.link3].map((range) => Math.min(smooth(during(t, range)), smooth(drain))),
      });
    };

    let time = 0;
    let last = 0;
    let frame = 0;
    const tick = (now: number) => {
      time += Math.min(0.05, (now - last) / 1000);
      last = now;
      if (time >= SCRIPT.end) {
        time = 0;
        ink = areas.map((a) => inkField(a.w, a.h)); // mỗi lượt là một vết loang mới
      }
      draw(time);
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(
      ([{ isIntersecting, intersectionRatio }]) => {
        if (intersectionRatio >= 0.4) {
          last = performance.now();
          frame ||= requestAnimationFrame(tick);
        } else if (!isIntersecting || !frame) {
          cancelAnimationFrame(frame);
          frame = 0;
          draw((time = 0));
        }
      },
      { threshold: [0, 0.4] },
    );
    draw(0);
    observer.observe(svg);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      fill="none"
      stroke={INK}
      strokeWidth="1.35"
      strokeLinejoin="round"
      className="block h-auto w-full overflow-visible"
    >
      {drawing}
    </svg>
  );
}
