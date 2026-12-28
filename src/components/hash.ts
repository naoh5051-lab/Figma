import { useEffect } from "react";

/** Mở trang bằng link có # (vd "/#projects" từ trang case) thì vào thẳng phần đó. Tải lại hoặc bấm quay lại thì trình duyệt tự nhớ chỗ cũ. */
export function useStartAtHash() {
  useEffect(() => {
    const [visit] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target || visit?.type !== "navigate") return;
    let active = true;
    const go = () => active && target.scrollIntoView({ behavior: "instant" });
    go();
    document.fonts.ready.then(go); // font tải xong thì chiều cao chữ mới đúng
    return () => {
      active = false;
    };
  }, []);
}
