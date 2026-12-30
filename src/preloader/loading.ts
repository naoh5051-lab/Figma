import { gsap } from "gsap";

/** Những ảnh thấy ngay khi mở trang, kèm độ nặng (KB) để phần trăm chạy đúng theo dung lượng. */
const IMAGES: [src: string, weight: number][] = [
  ["/images/hero/01-body.png", 1310],
  ["/images/hero/02-head.png", 568],
  ["/images/hero/head-mask.png", 350],
  ["/images/hero/05-glasses.png", 57],
  ["/images/hero/03-eye-left.png", 10],
  ["/images/hero/04-eye-right.png", 10],
  ["/images/hero/rings.svg", 14],
  ["/images/hero/backlight.svg", 1],
  ["/images/brand/monogram-header.svg", 1],
];
const FONTS = ["600 40px Sora", "400 16px Sora"];
const FONT_WEIGHT = 60;

/** minTime: chạy từ 0 tới 100 khi mạng nhanh (giây). maxWait: mạng chậm thì chờ tối đa bấy nhiêu giây. pause: nhịp chững giữa chừng, 0 là chạy đều. */
type Pace = { minTime: number; maxWait: number; pause: number };

/** Chữ trong preloader chỉ hiện khi đã có font, để không nhảy từ font máy sang Sora. */
export const loadFonts = () => Promise.all(FONTS.map((font) => document.fonts.load(font))).catch(() => {});

/**
 * Tải thật ảnh và font của Hero. onProgress nhận tiến trình 0 → 1 và số giây đã chạy, mỗi khung hình.
 * Tải xong (hoặc quá maxWait) thì gọi prepare để dựng trang ngầm ngay trong lúc số còn đang chạy,
 * nhờ vậy lúc chuyển sang trang không bị khựng. prepare trả về hàm cho biết trang đã vẽ xong chưa.
 */
export function load({ minTime, maxWait, pause }: Pace, fonts: Promise<unknown>, onProgress: (progress: number, time: number) => void, prepare: () => () => boolean) {
  const total = IMAGES.reduce((sum, [, weight]) => sum + weight, FONT_WEIGHT);
  let loaded = 0;
  const add = (weight: number) => () => void (loaded += weight);
  for (const [src, weight] of IMAGES) {
    const image = new Image();
    image.src = src;
    image.decode().then(add(weight), add(weight)); // ảnh lỗi thì cũng không giữ người xem lại
  }
  fonts.then(add(FONT_WEIGHT));

  return new Promise<void>((done, fail) => {
    const start = performance.now();
    let last = start;
    let shown = 0;
    let drawn: (() => boolean) | undefined;
    let preparedAt = 0;
    const step = () => {
      const now = performance.now();
      const time = (now - start) / 1000;
      const dt = Math.min(1 / 30, (now - last) / 1000); // máy khựng một nhịp thì chạy tiếp, không nhảy cóc
      last = now;
      const t = Math.min(1, time / minTime);
      const pace = t + (pause * Math.sin(4 * Math.PI * t)) / (4 * Math.PI); // nhanh – chững – nhanh – chững – nhanh
      const real = loaded / total;
      if ((real >= 1 || time >= maxWait) && !drawn && time > 0.1) {
        drawn = prepare();
        preparedAt = performance.now();
      }
      const ready = drawn && (drawn() || time >= maxWait || now - preparedAt > 600);
      // Mạng chậm: vẫn nhích dần để không trông như bị treo, nhưng chưa tải xong thì không vượt 92%
      const limit = ready ? 1 : 0.92 * Math.max(real, 1 - Math.exp(-time / 1.2));
      shown = Math.max(shown, Math.min(pace, limit, shown + (2.4 / minTime) * dt));
      onProgress(shown, time);
      return shown >= 1;
    };
    const tick = () => {
      try {
        if (!step()) return;
        done();
      } catch (error) {
        fail(error);
      }
      gsap.ticker.remove(tick);
    };
    gsap.ticker.add(tick);
  });
}
