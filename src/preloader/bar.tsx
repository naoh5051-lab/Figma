import { gsap } from "gsap";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { header } from "../content";
import { Header } from "../sections/Header";

/* Thanh loading: thanh menu thật của trang, phủ một lớp ô pixel và số phần trăm lên trên */

const PIXELS = {
  rows: 7, // số ô pixel theo chiều cao thanh, nhiều hơn thì ô nhỏ hơn
  scatter: 110, // độ lởm chởm của mép pixel (px)
  trail: 420, // màu sáng nhất kéo dài bấy nhiêu px sau mép rồi mới đậm dần
  noise: 0.45, // độ lốm đốm đậm nhạt giữa các ô: 0 là phẳng
  flicker: 5.5, // tốc độ các ô nhấp nháy
};
export const COLORS = {
  front: "#767ee3", // ô ở mép đang chạy, cũng là màu cả khối khi đã lắng xuống (màu brand)
  middle: "#585ea9", // ô phía sau (brand vừa)
  back: "#3e4277", // ô xa nhất (brand đậm)
};
const NUMBER = {
  size: 16, // cỡ chữ số phần trăm nhìn thấy lúc loading (px), không nhỏ theo thanh
  color: "var(--color-title)", // trên nền tối
  onFill: "var(--color-bg)", // khi pixel đã chạy qua
  phoneRoom: 54, // điện thoại: số đứng bên trái nút ☰, chừa bấy nhiêu px
};
const LOGO_WIDTH = 52; // chừa chỗ cho logo (px)

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const soft = gsap.parseEase("sine.inOut");

/** Bảng màu từ sáng tới đậm, pha sẵn để khỏi pha lại cho từng ô ở mỗi khung hình. */
const SHADES = 48;
const shades = Array.from({ length: SHADES }, (_, i) => gsap.utils.interpolate([COLORS.front, COLORS.middle, COLORS.back], i / (SHADES - 1)) as unknown as string);
const tone = (t: number) => shades[Math.round(clamp(t) * (SHADES - 1))];

/** Bỏ hiệu ứng xuất hiện có sẵn của một phần, vì preloader sẽ tự biến thành phần đó. */
export function withoutAppear(el: Element) {
  for (const item of el.querySelectorAll("[data-appear]")) item.removeAttribute("data-appear");
}

/** scale: thanh sẽ được thu nhỏ bao nhiêu lúc loading. */
export function createBar(stage: HTMLElement, scale: number) {
  /* Dùng đúng thanh menu của trang chủ, nên lúc về chỗ khớp từng pixel */
  const root = createRoot(stage.appendChild(document.createElement("div")));
  flushSync(() => root.render(<Header current={header.tabs[0].label} />));
  withoutAppear(stage);

  const box = stage.querySelector<HTMLElement>("header > div > div")!;
  /* Máy tính là hàng tab, điện thoại chỉ có nút ☰ */
  const nav = [...box.querySelectorAll<HTMLElement>("nav, [data-menu]")].find((el) => el.offsetWidth)!;
  const tabs = nav.matches("nav") ? [...nav.querySelectorAll<HTMLElement>("a, button")] : [nav];
  const area = box.getBoundingClientRect();

  /* Đường chia ô có sẵn từ đầu, chữ trong tab thì chờ pixel phủ kín rồi rút đi mới hiện */
  const lines = document.createElement("div");
  for (const tab of tabs) {
    const { left, top, height } = tab.getBoundingClientRect();
    const line = document.createElement("i");
    Object.assign(line.style, { left: `${left - area.left}px`, top: `${top - area.top}px`, height: `${height}px` });
    lines.append(line);
  }
  nav.style.clipPath = "inset(0 100% 0 0)";
  const canvas = document.createElement("canvas");
  const number = document.createElement("p");
  number.innerHTML = `<span style="color:${NUMBER.color}"></span><span style="color:${NUMBER.onFill}"></span>`;
  const over = document.createElement("div");
  over.className = "preloader-over";
  Object.assign(over.style, { left: `${area.left}px`, top: `${area.top}px`, width: `${area.width}px`, height: `${area.height}px` });
  over.append(lines, canvas, number);
  stage.append(over);

  /* Chia thanh thành lưới ô vuông */
  const inner = { w: area.width - 2, h: area.height - 2 }; // chừa viền 1px của thanh
  const size = inner.h / PIXELS.rows;
  const cols = Math.round(inner.w / size);
  const rows = Math.round(inner.h / size);
  const logoCols = Math.ceil(LOGO_WIDTH / (inner.w / cols));
  canvas.width = Math.round(inner.w * devicePixelRatio);
  canvas.height = Math.round(inner.h * devicePixelRatio);
  Object.assign(canvas.style, { width: `${inner.w}px`, height: `${inner.h}px` });
  const pen = canvas.getContext("2d")!;
  const edgeX = Array.from({ length: cols + 1 }, (_, i) => Math.round((i / cols) * canvas.width));
  const edgeY = Array.from({ length: rows + 1 }, (_, i) => Math.round((i / rows) * canvas.height));
  const random = Array.from({ length: cols * rows }, Math.random);
  const random2 = Array.from({ length: cols * rows }, Math.random);

  /* Pixel chạy từ sau logo tới hết thanh, qua luôn các tab */
  const from = (logoCols / cols) * inner.w;
  const length = inner.w - from;
  const scatter = Math.min(PIXELS.scatter, length * 0.16); // màn hẹp thì mép lởm chởm ít hơn

  /* Số phần trăm đứng yên trong ô cuối của menu, thẳng hàng với chữ của tab đó. Nút ☰ không đủ chỗ thì đứng ngay bên trái nút */
  const lastTab = tabs[tabs.length - 1];
  const cell = lastTab.getBoundingClientRect();
  const word = lastTab.querySelector("[data-label]");
  const label = {
    x: (word ? word.getBoundingClientRect().left : cell.left - NUMBER.phoneRoom / scale) - area.left - 1,
    y: cell.top - area.top - 1 + cell.height / 2,
    width: 0,
  };
  Object.assign(number.style, { left: `${label.x + 1}px`, top: `${label.y + 1}px`, fontSize: `${NUMBER.size / scale}px`, opacity: "0" });

  /** progress: pixel chạy tới đâu · settle: các ô lắng xuống thành một màu tới đâu · number: số còn rõ bao nhiêu. Tất cả từ 0 tới 1. */
  const state = { progress: 0, settle: 0, number: 1 };

  /** Vẽ lớp pixel. Trả về chỗ mép pixel đang đứng (px). */
  const draw = (time: number) => {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    const head = from + state.progress * (length + scatter);
    for (let r = 0; r < rows; r++) {
      for (let c = logoCols; c < cols; c++) {
        const i = r * cols + c;
        const x = (c / cols) * inner.w;
        const y = (r + 0.5) * size;
        /* Quanh số phần trăm thì mép pixel thẳng, để số luôn đọc được */
        const nearNumber = state.number > 0 && Math.abs(y - label.y) < 18 && x + size > label.x - 6 && x < label.x + label.width + 6;
        const passed = head - x - random[i] * scatter;
        if (nearNumber ? x + size / 2 > head - scatter / 2 : passed <= 0) continue;
        const wobble = Math.sin(time * PIXELS.flicker + random2[i] * 6.28) * 0.5 + 0.5;
        const shade = clamp(passed / PIXELS.trail) * (1 - PIXELS.noise) + (wobble * 0.7 + random[i] * 0.3) * PIXELS.noise * clamp(passed / 60);
        /* Dưới số thì sáng và ít lốm đốm cho chữ tối nổi lên, ra xa thì loang dần về màu của thanh */
        const away = Math.hypot(Math.max(label.x - x - size, x - label.x - label.width, 0), Math.max(Math.abs(y - label.y) - 24, 0));
        const calm = state.number * soft(clamp(1 - away / 110));
        pen.fillStyle = tone(shade * mix(1, 0.25, calm) * (1 - state.settle));
        pen.fillRect(edgeX[c], edgeY[r], edgeX[c + 1] - edgeX[c], edgeY[r + 1] - edgeY[r]);
      }
    }
    return head - scatter / 2; // giữa mép lởm chởm
  };

  const [light, dark] = number.children as unknown as HTMLElement[];
  /** Vẽ cả pixel lẫn số phần trăm. */
  const count = (progress: number, time: number) => {
    state.progress = progress;
    const front = draw(time);
    const text = `${Math.round(progress * 100)}%`;
    if (light.textContent !== text) {
      /* Đang đếm thì mỗi chữ số nằm trong một khoảng rộng bằng nhau, để dấu % không rung */
      light.innerHTML = dark.innerHTML = text === "100%" ? text : text.replace(/\d/g, "<i>$&</i>");
      label.width = light.offsetWidth;
    }
    /* Pixel phủ tới đâu thì chữ đổi màu tới đó */
    const cut = Math.min(label.width, Math.max(0, front - label.x));
    light.style.clipPath = `inset(0 0 0 ${cut}px)`;
    dark.style.clipPath = `inset(0 ${label.width - cut}px 0 0)`;
  };

  return {
    area,
    canvas,
    nav,
    /** Phần có pixel trong thanh, bên phải logo (px, tính từ góc trên trái của thanh). */
    fill: { left: 1 + from, top: 1, width: length, height: inner.h },
    state,
    number,
    draw,
    count,
    /** Tâm của thanh, để thu nhỏ và lớn ra từ giữa. */
    center: `50% ${area.top + area.height / 2}px`,
    /** Dời thanh xuống bấy nhiêu px thì nó nằm giữa màn hình. */
    middle: (innerHeight - area.height) / 2 - area.top,
    /** Pixel đã phủ kín thì để menu thật nằm sẵn bên dưới. */
    showMenu() {
      nav.style.clipPath = "";
      lines.remove();
    },
    remove: () => root.unmount(),
  };
}
