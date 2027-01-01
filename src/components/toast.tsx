import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { slide } from "./dialog";

/** Toast hiện bấy nhiêu mili giây rồi tự tắt. */
const SHOW_TIME = 4000;

/** Màu ô vuông ở đầu toast. */
const colors = { success: "bg-success", error: "bg-error" };
type Kind = keyof typeof colors;

/** Mỗi lúc chỉ có một toast: toast mới hiện ra thì toast cũ tắt. */
let hideCurrent = () => {};

/**
 * Khuôn chung cho mọi toast trên trang, quy định ở guidelines/components.md.
 * Cách dùng: đặt `toast` vào chỗ nào cũng được trong phần tử, khi cần báo thì gọi show("success" hoặc "error", chữ).
 */
export function useToast() {
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const [{ kind, text }, setContent] = useState<{ kind: Kind; text: string }>({ kind: "success", text: "" });
  const [open, setOpen] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };
  const show = (kind: Kind, text: string) => {
    hideCurrent();
    hideCurrent = hide;
    /* popover: lớp trên cùng của trình duyệt. Tắt rồi bật lại để toast luôn nằm trên popup Contact, kể cả khi popup mở sau */
    box.current!.hidePopover?.();
    box.current!.showPopover?.();
    box.current!.getBoundingClientRect(); // buộc trình duyệt ghi nhận vị trí lúc ẩn trước khi trượt vào
    setContent({ kind, text });
    setOpen(true);
    timer.current = window.setTimeout(hide, SHOW_TIME);
  };

  const toast = (
    <>
      <span role="status" className="sr-only">
        {open && text}
      </span>
      {createPortal(
        /* Góc trái dưới, cách mép trái và đáy 20. Điện thoại: cách đáy 72 để nằm trên nút ↑ (cao 40, cách đáy 12) */
        <div
          ref={box}
          popover="manual"
          aria-hidden
          data-toast={open ? kind : undefined}
          className={`pointer-events-none fixed inset-auto bottom-18 left-5 flex w-fit max-w-[calc(100%-32px)] items-center gap-3 border border-line bg-panel px-[18px] py-2.5 text-[16px]/[24px] text-title shadow-[0_6px_20px_rgb(0_0_0/.4)] transition-[opacity,translate] sm:bottom-5 light:shadow-[0_6px_20px_rgb(0_0_0/.12)] ${open ? "" : "translate-y-4 opacity-0"} ${slide}`}
        >
          <span className={`size-2 shrink-0 ${colors[kind]}`} />
          {text}
        </div>,
        document.body,
      )}
    </>
  );
  return { show, toast };
}
