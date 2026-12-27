import { useEffect, useRef } from "react";

/** Thông số hiệu ứng bản màu thấm dần lên hình nét vẽ. */
const INK = {
  enter: 1.1, // giây để màu lan hết hình khi rê chuột vào
  leave: 0.7, // giây để màu rút lại khi rời chuột
  ragged: 44, // độ loang lổ của mép màu (px)
  blob: 11, // cỡ các vệt loang (px)
  step: 2.5, // độ mịn của đường mép (px), nhỏ hơn thì mịn hơn
};

type Field = { cols: number; rows: number; value: Float32Array };

/** Vết loang ngẫu nhiên: mỗi điểm trên hình có một "thời điểm thấm màu", càng thấp càng thấm muộn. */
export function inkField(width: number, height: number): Field {
  const noise = (size: number) => {
    const w = Math.ceil(width / size) + 4;
    const grid = Float32Array.from({ length: w * (Math.ceil(height / size) + 4) }, Math.random);
    const ease = (t: number) => t * t * (3 - 2 * t);
    return (x: number, y: number) => {
      const gx = x / size + 1;
      const gy = y / size + 1;
      const i = Math.floor(gy) * w + Math.floor(gx);
      const tx = ease(gx % 1);
      const ty = ease(gy % 1);
      const top = grid[i] + (grid[i + 1] - grid[i]) * tx;
      const bottom = grid[i + w] + (grid[i + w + 1] - grid[i + w]) * tx;
      return top + (bottom - top) * ty;
    };
  };
  const large = noise(INK.blob);
  const small = noise(INK.blob / 2.4);
  const cols = Math.ceil(width / INK.step) + 5;
  const rows = Math.ceil(height / INK.step) + 5;
  const value = new Float32Array(cols * rows).fill(1e6); // hàng và cột ngoài cùng không bao giờ thấm, để đường mép luôn khép kín
  for (let j = 1; j < rows - 1; j++) {
    for (let i = 1; i < cols - 1; i++) {
      const x = (i - 2) * INK.step;
      const y = (j - 2) * INK.step;
      value[j * cols + i] = y + (large(x, y) * 0.68 + small(x, y) * 0.32 - 0.5) * INK.ragged;
    }
  }
  return { cols, rows, value };
}

/* Đường mép đi qua mỗi ô lưới: [từ cạnh, tới cạnh], cạnh 0 trên, 1 phải, 2 dưới, 3 trái. Chỉ số = các góc đã thấm. */
const EDGES = [[], [3, 2], [2, 1], [3, 1], [1, 0], [1, 0, 3, 2], [2, 0], [3, 0], [0, 3], [0, 2], [0, 3, 2, 1], [0, 1], [1, 3], [1, 2], [2, 3], []];

/** Đường bao vùng đã thấm màu, dạng path của SVG. */
export function inkOutline({ cols, rows, value }: Field, level: number) {
  const next = new Map<number, number>();
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const k = j * cols + i;
      const corners =
        (value[k] < level ? 8 : 0) | (value[k + 1] < level ? 4 : 0) | (value[k + cols + 1] < level ? 2 : 0) | (value[k + cols] < level ? 1 : 0);
      const id = [k * 2, (k + 1) * 2 + 1, (k + cols) * 2, k * 2 + 1];
      const edges = EDGES[corners];
      for (let e = 0; e < edges.length; e += 2) next.set(id[edges[e]], id[edges[e + 1]]);
    }
  }
  const point = (id: number) => {
    const k = id >> 1;
    const vertical = id & 1;
    const a = value[k];
    const b = value[vertical ? k + cols : k + 1];
    const t = (level - a) / (b - a);
    const x = (k % cols) - 2 + (vertical ? 0 : t);
    const y = Math.floor(k / cols) - 2 + (vertical ? t : 0);
    return `${(x * INK.step).toFixed(1)} ${(y * INK.step).toFixed(1)}`;
  };
  let path = "";
  for (const start of next.keys()) {
    let id: number | undefined = start;
    let command = "M";
    while (id !== undefined && next.has(id)) {
      path += command + point(id);
      command = "L";
      const following: number | undefined = next.get(id);
      next.delete(id);
      id = following;
    }
    path += "Z";
  }
  return path;
}

type Image = { src: string; color: string; width: number; height: number };

/** Hình nét vẽ trong thẻ. Rê chuột vào thẻ: bản màu thấm dần từ trên xuống, mép loang lổ; rời chuột thì rút lại. */
export function InkImage({ image }: { image: Image }) {
  const lineRef = useRef<SVGSVGElement>(null);
  const colorRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const line = lineRef.current!;
    const color = colorRef.current!;
    const card = line.closest(".group")!;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let field = inkField(image.width, image.height);
    let progress = 0;
    let target = 0;
    let time = 0;
    let frame = 0;

    const draw = () => {
      color.style.visibility = progress > 0 ? "visible" : "hidden";
      line.style.visibility = progress < 1 ? "visible" : "hidden";
      if (progress === 0 || progress === 1) {
        color.style.clipPath = line.style.clipPath = "none";
        return;
      }
      const eased = (1 - Math.cos(progress * Math.PI)) / 2;
      const outline = inkOutline(field, -INK.ragged / 2 + eased * (image.height + INK.ragged));
      color.style.clipPath = `path("${outline || "M0 0"}")`;
      line.style.clipPath = `path(evenodd, "M-9 -9H${image.width + 9}V${image.height + 9}H-9Z${outline}")`;
    };
    const tick = (now: number) => {
      const step = (now - time) / 1000 / (target ? INK.enter : INK.leave);
      time = now;
      progress = target ? Math.min(1, progress + step) : Math.max(0, progress - step);
      draw();
      frame = progress === target ? 0 : requestAnimationFrame(tick);
    };
    const go = (to: number) => (e: Event) => {
      if ((e as PointerEvent).pointerType !== "mouse") return;
      if (to && progress === 0) field = inkField(image.width, image.height); // mỗi lần rê là một vết loang mới
      target = to;
      if (instant) {
        progress = to;
        draw();
      } else if (!frame) {
        time = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const enter = go(1);
    const leave = go(0);
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointerleave", leave);
    };
  }, [image]);

  return (
    // Dịch 0,3px để nét vẽ rơi đúng pixel như Figma
    <div
      aria-hidden
      className="relative translate-x-[.31px] -translate-y-[.32px]"
      style={{ width: image.width, height: image.height }}
    >
      {/* Mặt khối tô theo màu nền thẻ, nên đổi màu cùng lúc với thẻ */}
      <svg
        ref={lineRef}
        width={image.width}
        height={image.height}
        fill="none"
        className="absolute inset-0 overflow-visible text-bg transition-colors duration-200 group-hover:text-card-hover"
      >
        <use href={image.src} />
      </svg>
      <img ref={colorRef} src={image.color} width={image.width} height={image.height} alt="" className="invisible absolute inset-0" />
    </div>
  );
}
