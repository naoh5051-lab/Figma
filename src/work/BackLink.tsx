import { LinkArrow, Underlined } from "../components/ui";
import { links } from "../content";

/** Đường về danh sách dự án: trang Project khi đã có, chưa có thì phần Projects ở trang chủ. */
export const BackLink = ({ className = "" }: { className?: string }) => (
  <a
    href={links.projectPage || "/#projects"}
    className={`group inline-flex items-center gap-2 text-[12px]/[18px] font-semibold tracking-[.04em] whitespace-nowrap uppercase ${className}`}
  >
    <LinkArrow back />
    <Underlined>All projects</Underlined>
  </a>
);
