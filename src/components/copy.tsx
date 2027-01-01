import { useEffect, useRef, useState } from "react";
import { copy as words } from "../content";
import { PixelFill, press, Underlined } from "./ui";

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
    <button type="button" aria-label={`${words.label} ${name}`} onClick={copy} className={small ? smallBox : rowLink}>
      {small && <PixelFill color="bg-tab-hover" />}
      <span className={`relative flex items-center gap-2 group-active:scale-94 ${press}`}>
        {!small && <Underlined>{done ? words.done : words.label}</Underlined>}
        <CopyIcon done={done} />
      </span>
      <span role="status" className="sr-only">
        {done && words.done}
      </span>
    </button>
  );
}

/** Hai ô vuông chồng nhau. Rê chuột vào nút (có `group`) thì ô trước trượt chéo ra ngoài, rồi ô mới tách ra từ ô sau (`copy-redraw` trong index.css). Chép xong thì thành dấu ✓. */
function CopyIcon({ done }: { done: boolean }) {
  return (
    <svg aria-hidden width={14} height={14} fill="none" stroke="currentColor" strokeWidth={1.5} className="shrink-0 overflow-hidden">
      {done ? (
        <path d="M1.5 7.5l3.5 3.5 7.5-8" />
      ) : (
        <>
          <path d="M9.25 4.5V.75H.75v8.5H4.5" />
          <path d="M4.75 4.75h8.5v8.5h-8.5z" className="group-hover:copy-redraw" />
        </>
      )}
    </svg>
  );
}

const smallBox = "group relative grid size-7 shrink-0 place-items-center text-title";

/** Hành động ở cuối mỗi dòng trong popup Contact: chữ gạch chân như View case. Vùng bấm cao 44 để ngón tay dễ trúng. */
export const rowLink =
  "group flex h-11 shrink-0 items-center text-[12px]/[18px] font-semibold tracking-[.04em] whitespace-nowrap text-title uppercase max-sm:-my-[13px]";
