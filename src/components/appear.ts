import { useEffect, type RefObject } from "react";

/** Khi nhiều thứ cùng lọt vào màn hình: thứ ở dưới hiện sau thứ ở trên, thứ bên phải sau thứ bên trái (giây). */
const SPREAD = { down: 0.5, across: 0.15 };

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Gỡ trạng thái chờ (src/loading.html), gọi khi trang bắt đầu hiện. */
export const hideLoading = () => document.getElementById("loading")?.remove();

type OnSeen = (down: number, across: number) => void;
const waiting = new Map<Element, OnSeen>();

function show(items: { el: Element; box: DOMRectReadOnly }[]) {
  if (!items.length) return;
  const top = Math.min(...items.map(({ box }) => Math.max(0, box.top)));
  for (const { el, box } of items) {
    const down = Math.max(0, box.top - top) / innerHeight;
    const across = Math.max(0, box.left) / innerWidth;
    waiting.get(el)?.(down * SPREAD.down, across * SPREAD.across);
    waiting.delete(el);
    observer.unobserve(el);
  }
}

/* Hiện khi đã vào màn hình khoảng 10%, để mắt kịp thấy chuyển động */
const observer = new IntersectionObserver(
  (entries) => {
    if (!showAtEdge()) show(entries.filter((e) => e.isIntersecting).map((e) => ({ el: e.target, box: e.boundingClientRect })));
  },
  { rootMargin: "0px 0px -10% 0px" },
);

/** Đang ở đầu hoặc cuối trang thì cho hiện hết những gì đang thấy, kể cả phần nằm sát đáy màn hình. */
function showAtEdge() {
  if (scrollY > 2 && innerHeight + scrollY < document.documentElement.scrollHeight - 2) return false;
  const items = [...waiting.keys()].map((el) => ({ el, box: el.getBoundingClientRect() }));
  show(items.filter(({ box }) => box.bottom > 0 && box.top < innerHeight && (box.width || box.height)));
  return true;
}
window.addEventListener("scroll", showAtEdge, { passive: true });

function watch(el: Element, onSeen: OnSeen) {
  waiting.set(el, onSeen);
  observer.observe(el);
}
function unwatch(el: Element) {
  waiting.delete(el);
  observer.unobserve(el);
}

/** Dùng cho chữ: gọi onSeen một lần khi lọt vào màn hình, sau khi font đã tải xong. Chữ nằm ngang hàng thì hiện cùng lúc. */
export function useSeen(ref: RefObject<HTMLElement | null>, onSeen: (delay: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    let active = true;
    el.getBoundingClientRect(); // buộc trình duyệt bắt đầu tải font trước khi chờ
    document.fonts.ready.then(() => active && watch(el, (down) => onSeen(down)));
    return () => {
      active = false;
      unwatch(el);
    };
    // Chỉ chạy một lần lúc trang mở
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/**
 * Cho mọi phần tử có `data-appear` xuất hiện nhẹ nhàng khi cuộn tới (kiểu chuyển động nằm ở index.css):
 * rise – mờ rồi rõ dần và nhích lên · fade – chỉ rõ dần · pop – nở ra từ giữa · line-x / line-y – đường kẻ chạy ra.
 * `data-after="0.4"`: chờ thêm 0,4 giây. Xong thì gỡ dấu, phần tử trở lại bình thường.
 */
export function useAppear() {
  useEffect(() => {
    if (reducedMotion) return hideLoading();
    let active = true;
    const items = [...document.querySelectorAll<HTMLElement>("[data-appear]")];
    document.fonts.ready.then(() => {
      if (!active) return;
      hideLoading();
      for (const el of items) {
        watch(el, (down, across) => {
          el.style.setProperty("--appear-delay", `${down + across + Number(el.dataset.after ?? 0)}s`);
          el.dataset.seen = "";
          el.addEventListener("animationend", function done(e) {
            if (e.target !== el) return;
            el.removeEventListener("animationend", done);
            delete el.dataset.appear;
            delete el.dataset.seen;
            el.style.removeProperty("--appear-delay");
          });
        });
      }
    });
    return () => {
      active = false;
      items.forEach(unwatch);
    };
  }, []);
}
