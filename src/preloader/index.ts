import { gsap } from "gsap";
import { flushSync } from "react-dom";
import { hideLoading, reducedMotion } from "../components/appear";
import { monitor } from "../components/monitor";
import { createBar, withoutAppear } from "./bar";
import { createBlock } from "./block";
import { load, loadFonts } from "./loading";
import "./preloader.css";

/*
 * Màn hình chờ, chỉ hiện ở lần đầu mở trang chủ: thanh menu nằm giữa màn hình làm thanh loading.
 * Pixel chạy đầy cả thanh thì khối tím phồng ra thành màn hình của Leon, khung thanh bay lên làm menu, rồi Leon trồi lên.
 * Hình dạng, màu của pixel và số phần trăm nằm ở bar.tsx. Khối tím nằm ở block.ts.
 */

const LOADING = {
  minTime: 1.2, // chạy từ 0 tới 100 trong bấy nhiêu giây khi mạng nhanh
  maxWait: 2.5, // mạng chậm thì chờ tối đa bấy nhiêu giây rồi vào trang luôn
  pause: 0.7, // nhịp chững giữa chừng: 0 là chạy đều, 1 là khựng rõ
};
const BAR = {
  scale: 0.6, // cỡ thanh lúc loading so với menu thật: 1 là to bằng menu
  scalePhone: 0.75, // cỡ thanh trên điện thoại
  enterTime: 0.35, // khung thanh menu mở ra từ giữa sang hai bên (giây)
  enterEase: "power3.out",
};
/* Từ đây trở đi tính từ lúc thanh đầy 100% */
const SETTLE = {
  time: 0.28, // các ô lắng xuống thành một màu phẳng (giây)
  numberTime: 0.22, // số 100% trồi lên rồi mất (giây)
};
const GROW = {
  delay: 0.15, // đầy 100% bấy nhiêu giây thì khối tím bắt đầu phồng ra
  time: 0.75, // phồng ra thành màn hình (giây)
  ease: "power4.inOut",
  screenAt: 0.4, // phồng được bấy nhiêu phần thời gian thì màu tím bắt đầu chuyển thành màn hình tối
  textAt: 0.7, // phồng được bấy nhiêu phần thời gian thì chữ trong Hero bắt đầu trồi lên
};
const MENU = {
  time: 0.75, // khung thanh bay lên đỉnh trang (giây)
  ease: "power4.inOut",
  tabsAt: 0.5, // bay được bấy nhiêu phần thời gian thì các tab hiện dần
  tabsTime: 0.5, // các tab hiện hết từ trái sang phải (giây)
};
const LEON = {
  at: 0.88, // khối phồng được bấy nhiêu phần thời gian thì Leon bắt đầu trồi lên. Dưới 0,85 thì khung sẽ giật nhẹ
  riseTime: 0.8, // trồi lên từ mép dưới màn hình (giây)
  riseEase: "back.out(1.2)", // hơi quá đà rồi về
  promptDelay: 0.35, // ô chữ trước ngực hiện sau khi Leon bắt đầu trồi (giây)
};

/* ---- Khi nào thì chạy ---- */

/** Trình duyệt ghi nhớ là người này đã xem loading rồi. */
const SEEN_KEY = "preloader-seen";

/**
 * Loading là hiệu ứng thương hiệu nên mỗi người chỉ xem một lần, lần đầu mở trang chủ. Các lần sau và F5 thì vào trang luôn.
 * Vào thẳng một phần khác ("/#projects") thì cũng không chạy, để dành cho lần đầu mở trang chủ từ trên cùng.
 */
export function shouldPreload() {
  if (new URLSearchParams(location.search).has("loading")) return replay();
  const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (reducedMotion || visit?.type !== "navigate" || !["", "#top"].includes(location.hash)) return false;
  try {
    if (localStorage.getItem(SEEN_KEY)) return false;
    localStorage.setItem(SEEN_KEY, "1");
    return true;
  } catch {
    return false; // trình duyệt chặn ghi nhớ thì bỏ loading, còn hơn lần nào cũng bắt chờ
  }
}

/** Để test: mở "/?loading" thì lần nào F5 cũng chạy lại loading, đang ở giữa trang thì về đầu trang. */
function replay() {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  return true;
}

/* ---- Chạy ---- */

/** Không cho cuộn trong lúc loading. Phím khác vẫn bấm được bình thường. */
const SCROLL_KEYS = [" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];
const block = (e: Event) => {
  if (!(e instanceof KeyboardEvent) || SCROLL_KEYS.includes(e.key)) e.preventDefault();
};
const SCROLLING = ["wheel", "touchmove", "keydown"];
const lockScroll = () => SCROLLING.forEach((type) => addEventListener(type, block, { passive: false }));
const unlockScroll = () => SCROLLING.forEach((type) => removeEventListener(type, block));

const hold = document.documentElement.classList;

/** mount: dựng trang. Preloader tự gọi khi đã tải xong ảnh. */
export function preload(mount: () => void) {
  hideLoading(); // thanh loading ở đây thay cho trạng thái chờ chung
  const stage = document.createElement("div");
  stage.className = "preloader";
  stage.inert = true; // thanh loading là menu thật, nhưng chưa bấm được
  document.body.append(stage);

  let mounted = false;
  let header: HTMLElement | undefined;
  let character: HTMLElement | undefined;
  let removeBar = () => {};
  let removeBlock = () => {};
  const open = () => {
    mounted = true;
    flushSync(mount);
  };
  /** Bỏ preloader, trả lại trang bình thường. */
  const finish = () => {
    hold.remove("preloading", "preloading-open");
    if (header) header.style.visibility = "";
    if (character) character.style.visibility = "";
    removeBar();
    removeBlock();
    stage.remove();
    unlockScroll();
  };

  async function run() {
    const scale = matchMedia("(width < 48rem)").matches ? BAR.scalePhone : BAR.scale;
    const bar = createBar(stage, scale);
    removeBar = bar.remove;

    /* 1. Khung mở ra ở giữa màn hình, pixel chạy tới hết thanh. Trong lúc đó trang được dựng ngầm */
    const fonts = loadFonts();
    gsap.set(stage, { y: bar.middle, scale, transformOrigin: bar.center });
    gsap.fromTo(stage, { clipPath: "inset(-2px 50% -2px 50%)" }, { clipPath: "inset(-2px 0% -2px 0%)", duration: BAR.enterTime, ease: BAR.enterEase });
    fonts.then(() => gsap.to(bar.number, { opacity: 1, duration: 0.15 }));
    let now = 0;
    await load(
      LOADING,
      fonts,
      (progress, time) => {
        now = time;
        bar.count(progress, time);
      },
      () => {
        hold.add("preloading");
        open();
        /* Menu của trang giấu đi tới khi thanh loading về đúng chỗ đó, rồi hiện ra thay */
        header = document.querySelector<HTMLElement>("#root header")!;
        withoutAppear(header);
        header.style.visibility = "hidden";
        /* Màn hình và Leon cũng giấu đi, vì khối tím sẽ phồng ra thành màn hình đó */
        character = document.querySelector<HTMLElement>("[data-intro='character']")!;
        character.removeAttribute("data-appear");
        withoutAppear(character);
        character.style.visibility = "hidden";
        /* Nhân vật ở Hero đã vẽ xong chưa. Điện thoại dùng ảnh tĩnh nên không phải chờ */
        const canvas = document.querySelector<HTMLElement>("#intro canvas")!;
        return () => !matchMedia("(hover: hover)").matches || canvas.style.visibility !== "hidden";
      },
    );

    /* 2. Các ô lắng xuống thành khối tím trơn, khối phồng ra thành màn hình, khung thanh bay lên làm menu */
    const leon = character!;
    const place = part(leon, "ring").getBoundingClientRect();
    const zoom = place.width / monitor.width;
    const block = createBlock(bar, stage, scale);
    removeBlock = block.remove;
    gsap.set(stage, { clipPath: "none" });
    bar.showMenu();
    hold.replace("preloading", "preloading-open");

    const { state, nav } = bar;
    const tabs = { shown: 0 };
    const showTabs = () => {
      nav.style.maskImage = `linear-gradient(90deg, #000 ${tabs.shown * 160 - 60}%, transparent ${tabs.shown * 160}%)`;
    };
    showTabs();
    const rise = createRise(leon);
    const riseAt = GROW.delay + GROW.time * LEON.at;
    const screenAt = GROW.delay + GROW.time * GROW.screenAt;
    await gsap
      .timeline({
        onUpdate() {
          if (state.settle < 1) bar.draw(now + this.time());
        },
      })
      .to(state, { settle: 1, duration: SETTLE.time, ease: "sine.inOut" }, 0)
      .to(bar.number, { yPercent: -60, opacity: 0, duration: SETTLE.numberTime, ease: "power2.in" }, 0)
      .to(state, { number: 0, duration: SETTLE.numberTime }, 0)
      .set(block.el, { opacity: 1 }, SETTLE.time)
      .to(bar.canvas, { opacity: 0, duration: 0.05 }, SETTLE.time)
      .to(
        block.el,
        {
          left: place.left,
          top: place.top,
          width: place.width,
          height: place.height,
          "--line": `${monitor.line * zoom}px`,
          "--radius": `${monitor.radius * zoom}px`,
          duration: GROW.time,
          ease: GROW.ease,
        },
        GROW.delay,
      )
      .from(block.screen, { opacity: 0, duration: 0.1 }, screenAt - 0.1)
      .to(block.color, { opacity: 0, duration: riseAt - screenAt, ease: "sine.inOut" }, screenAt)
      .to(stage, { y: 0, scale: 1, duration: MENU.time, ease: MENU.ease }, GROW.delay)
      .to(tabs, { shown: 1, duration: MENU.tabsTime, ease: "sine.inOut", onUpdate: showTabs }, GROW.delay + MENU.time * MENU.tabsAt)
      .add(() => hold.remove("preloading-open"), GROW.delay + GROW.time * GROW.textAt)
      /* 3. Khối gần như đã đứng yên đúng chỗ: màn hình thật hiện ra thay, rồi Leon trồi lên */
      .add(() => {
        leon.style.visibility = "";
        block.remove();
        rise();
      }, riseAt);
    finish();
  }

  lockScroll();
  run().catch((error) => {
    /* Có lỗi gì thì vẫn phải vào được trang */
    console.error(error);
    if (!mounted) open();
    finish();
  });
}

/** Các phần của nhân vật ở Hero, đánh dấu bằng data-intro trong sections/Hero.tsx. */
const part = (character: HTMLElement, name: string) => character.querySelector<HTMLElement>(`[data-intro="${name}"]`)!;

/** Leon chờ sẵn dưới mép màn hình. Gọi hàm trả về thì trồi lên, nhưng phải đủ ảnh đã, để mạng chậm không bị hiện cái đầu trước cái thân sau. */
function createRise(character: HTMLElement) {
  const figure = part(character, "figure");
  const rise = gsap
    .timeline({ paused: true })
    .from(character.querySelectorAll("[data-intro='stand']"), { opacity: 0, duration: 0.4, clearProps: "opacity" }, 0)
    .from(part(character, "backlight"), { opacity: 0, duration: 0.5, clearProps: "opacity" }, 0)
    .from(figure, { y: 446, duration: LEON.riseTime, ease: LEON.riseEase, clearProps: "transform" }, 0)
    .from(part(character, "prompt"), { opacity: 0, y: 10, duration: 0.45, ease: "power2.out", clearProps: "opacity,transform" }, LEON.promptDelay);
  const images = [...figure.querySelectorAll("img")].map((image) => image.decode().catch(() => {}));
  return () => void Promise.all(images).then(() => rise.play());
}
