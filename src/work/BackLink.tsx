import { links } from "../content";

/** Đường về danh sách dự án: trang Project khi đã có, chưa có thì phần Projects ở trang chủ. */
export const BackLink = ({ className = "" }: { className?: string }) => (
  <a
    href={links.projectPage || "/#projects"}
    className={`inline-flex items-center gap-2 text-[12px]/[18px] font-semibold tracking-[.04em] whitespace-nowrap uppercase ${className}`}
  >
    <span aria-hidden className="rotate-180">
      →
    </span>
    <span className="underline decoration-1 underline-offset-4">All projects</span>
  </a>
);
