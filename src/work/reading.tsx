import { useEffect, useRef } from "react";
import type { CaseSection } from "./types";

/** Tốc độ đọc trung bình, số từ mỗi phút. */
const WORDS_PER_MINUTE = 200;
/** Những mục không phải chữ người xem đọc. */
const NOT_TEXT = new Set(["id", "nav", "kind", "src", "alt", "href", "color"]);

function countWords(value: unknown): number {
  if (typeof value === "string") return value.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  if (Array.isArray(value)) return value.reduce((sum: number, item) => sum + countWords(item), 0);
  if (value && typeof value === "object") return countWords(Object.entries(value).filter(([key]) => !NOT_TEXT.has(key)).map(([, item]) => item));
  return 0;
}

/** Số phút đọc hết bài, tự đếm từ nội dung nên sửa chữ thì số này tự đổi theo. */
export const minutesToRead = (sections: CaseSection[]) => Math.max(1, Math.round(countWords(sections) / WORDS_PER_MINUTE));

/** Thanh mỏng ở mép trên màn hình, dài dần theo đoạn đã đọc. Đầy khi tới hết bài, không tính footer. */
export function ReadingBar() {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const article = document.querySelector("main")!;
    const update = () => {
      const end = article.getBoundingClientRect().bottom + scrollY - innerHeight;
      bar.current!.style.scale = `${Math.min(1, Math.max(0, scrollY / end))} 1`;
    };
    update();
    const observer = new ResizeObserver(update); // ảnh tải xong làm bài dài ra
    observer.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <span ref={bar} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-brand" />;
}
