import { useEffect, useRef, useState } from "react";
import { copy as words } from "../content";
import { PixelFill, press } from "./ui";

/** Chép xong thì nút hiện dấu ✓ trong bấy nhiêu mili giây rồi trở lại như cũ. */
const DONE_TIME = 1600;

/** Nút chép một dòng. name: tên của dòng đó, để máy đọc màn hình đọc. small: chỉ có hình, dùng ở chân trang. */
export function CopyButton({ text, name, small }: { text: string; name: string; small?: boolean }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setDone(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), DONE_TIME);
  };

  return (
    <button type="button" aria-label={`${words.label} ${name}`} onClick={copy} className={small ? smallBox : `${rowButton} ${press}`}>
      <PixelFill color="bg-tab-hover" />
      <span className={`relative flex items-center gap-2 ${small ? `group-active:scale-94 ${press}` : ""}`}>
        {/* Hai ô vuông chồng nhau; chép xong thì thành dấu ✓ */}
        <svg aria-hidden width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.5}>
          <path d={done ? "M1.5 7.5l3.5 3.5 7.5-8" : "M4.75 4.75h8.5v8.5h-8.5zM9.25 4.5V.75H.75v8.5H4.5"} />
        </svg>
        {!small && <span className="max-sm:hidden">{done ? words.done : words.label}</span>}
      </span>
      <span role="status" className="sr-only">
        {done && words.done}
      </span>
    </button>
  );
}

const smallBox = "group relative grid size-7 shrink-0 place-items-center text-title";

/** Nút ở cuối mỗi dòng trong popup Contact: viền mảnh, rê chuột thì nền lan ra thành ô pixel như các nút trên menu. Điện thoại chỉ còn hình. */
export const rowButton =
  "group relative grid h-11 w-[108px] shrink-0 place-items-center border border-line text-[12px]/[18px] font-semibold tracking-[.03em] text-title uppercase active:scale-97 max-sm:w-11";
