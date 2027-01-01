import { useRef, useState } from "react";
import { flushSync } from "react-dom";

/** Phần trượt ra và lớp phủ tối dần theo cùng một nhịp, chung cho ngăn kéo menu và popup Contact. */
export const slide = "duration-300 ease-[cubic-bezier(.45,0,.1,1)] motion-reduce:transition-none";

/** Mở, đóng một <dialog> có sẵn của trình duyệt: trang phía sau tự khoá, phím Esc và nút quay lại của Android cũng đóng được. */
export function useDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => {
    dialog.current!.showModal();
    dialog.current!.getBoundingClientRect(); // buộc trình duyệt ghi nhận vị trí lúc ẩn trước khi trượt vào
    setOpen(true);
  };
  const hide = () => {
    flushSync(() => setOpen(false));
    /* Chỉ chờ lớp phủ mờ đi, phần trượt ra cùng nhịp với nó. Không chờ hiệu ứng rê chuột của các nút bên trong */
    const moving = dialog.current!.getAnimations().map((animation) => animation.finished);
    Promise.allSettled(moving).then(() => dialog.current?.close());
  };
  return { dialog, open, show, hide, closed: () => setOpen(false) };
}
