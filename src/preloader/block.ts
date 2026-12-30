import { gsap } from "gsap";
import { monitorRing, screenShade } from "../components/monitor";
import { COLORS, type createBar } from "./bar";

/**
 * Khối tím trơn nằm trùng khít lên khối pixel của thanh, bên dưới giấu sẵn màn hình của Leon.
 * scale: thanh đang nhỏ bao nhiêu so với menu.
 */
export function createBlock(bar: ReturnType<typeof createBar>, stage: HTMLElement, scale: number) {
  const { area, stacked } = bar;
  /* Điện thoại: khối lấy cả thanh, ô logo có nền tối che lên */
  const fill = stacked ? { left: 1, top: 1, width: area.width - 2, height: area.height - 2 } : bar.fill;
  if (stacked) {
    const logo = document.createElement("i");
    logo.className = "preloader-logo";
    Object.assign(logo.style, { left: `${area.left}px`, top: `${area.top}px`, width: `${bar.logoWidth}px`, height: `${area.height / 2}px` });
    stage.prepend(logo);
  }

  const el = document.createElement("div");
  el.className = "preloader-block";
  el.ariaHidden = "true";
  el.innerHTML = `
    <div class="preloader-screen"><i style="background:${screenShade}"></i></div>
    <i class="preloader-ring gradient-ring" style="background:${monitorRing}"></i>
    <div style="background:${COLORS.front}"></div>`;
  const [screen, ring, color] = el.children;
  const middleX = area.left + area.width / 2;
  const middleY = area.top + area.height / 2 + bar.middle;
  gsap.set(el, {
    zIndex: stacked ? 59 : 61, // máy tính: nằm trên khung thanh (60). Điện thoại: nằm dưới, để ô logo che lên
    left: middleX + (fill.left - area.width / 2) * scale,
    top: middleY + (fill.top - area.height / 2) * scale,
    width: fill.width * scale,
    height: fill.height * scale,
    "--line": "0px",
    "--radius": "0px",
    opacity: 0,
  });
  document.body.append(el);
  return { el, screen: [screen, ring], color, remove: () => el.remove() };
}
