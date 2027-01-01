import { useRef, type ComponentProps, type MouseEvent } from "react";
import { download as words } from "../content";
import { useToast } from "./toast";

/** Chờ quá bấy nhiêu mili giây mà file chưa về hết thì coi là thất bại. */
const MAX_WAIT = 60000;

/** Lấy file về trước để biết chắc có tải được không. Mất mạng, thiếu file hoặc chờ quá lâu thì báo lỗi. */
async function load(href: string) {
  const response = await fetch(href, { signal: AbortSignal.timeout(MAX_WAIT) });
  const file = await response.blob();
  /* Có máy chủ trả về một trang web thay vì báo thiếu file, nên phải xem có đúng là PDF không */
  if (!response.ok || !file.type.includes("pdf")) throw new Error(`Không tải được ${href}`);
}

/** Đưa file cho trình duyệt lưu về máy. Dùng đường dẫn thật để tên file đúng và chạy được cả trong trình duyệt của LinkedIn, Facebook. */
function save(href: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = "";
  link.click();
}

/** Link tải file PDF về máy, xong thì hiện toast báo thành công hay thất bại. */
export function DownloadLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  const { show, toast } = useToast();
  const busy = useRef(false);

  const start = async (e: MouseEvent) => {
    e.preventDefault();
    if (busy.current) return; // đang tải thì bấm thêm cũng không tải hai lần
    busy.current = true;
    try {
      await load(href);
      save(href);
      show("success", words.done);
    } catch {
      show("error", words.failed);
    } finally {
      busy.current = false;
    }
  };

  return (
    <>
      <a href={href} download {...props} onClick={start} />
      {toast}
    </>
  );
}
