import { useEffect, useRef, useState, type RefObject } from "react";
import { BackLink } from "./BackLink";
import type { CaseSection } from "./types";

const name = ({ nav, title }: CaseSection) => nav ?? title;
const no = (i: number) => String(i + 1).padStart(2, "0");

/** Phần đang đọc: phần cuối cùng có mép trên đã đi qua 1/3 màn hình. */
function useCurrent(sections: CaseSection[]) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const items = sections.map(({ id }) => document.getElementById(id)!);
    const update = () => setCurrent(Math.max(0, items.filter((el) => el.getBoundingClientRect().top <= innerHeight / 3).length - 1));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);
  return current;
}

/** Mục lục đi theo khi cuộn: máy tính là cột bên trái, điện thoại là thanh nhỏ dính liền dưới menu, bấm để mở. Đầu mục lục luôn có đường về danh sách dự án. */
export function Contents({ sections }: { sections: CaseSection[] }) {
  const current = useCurrent(sections);
  return (
    <>
      <SideList sections={sections} current={current} />
      <MobileBar sections={sections} current={current} />
    </>
  );
}

type Props = { sections: CaseSection[]; current: number };

function SideList({ sections, current }: Props) {
  return (
    <nav aria-labelledby="contents" className="sticky top-16 max-h-[calc(100svh-64px)] overflow-y-auto px-[27px] pt-8 max-lg:hidden">
      <BackLink />
      <h2 id="contents" className="mt-7 text-[22px]/[26px] font-semibold tracking-[-.02em]">
        Contents
      </h2>
      <ol className="mt-5">
        {sections.map((section, i) => (
          <li key={section.id}>
            <ItemLink section={section} i={i} active={i === current} className="py-[7px]" />
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ItemLink({ section, i, active, className, onClick }: { section: CaseSection; i: number; active: boolean; className: string; onClick?: () => void }) {
  return (
    <a
      href={`#${section.id}`}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={`flex items-baseline gap-3 text-[16px]/[22px] transition-colors duration-200 ${active ? "font-semibold text-title" : "text-sub"} ${className}`}
    >
      <span className="w-[22px] shrink-0 text-[11px]/[22px] font-normal tracking-[.04em]">{no(i)}</span>
      <span>
        <span className="link-line">{name(section)}</span>
      </span>
      {active && <span aria-hidden className="ml-auto size-2 shrink-0 self-center bg-brand" />}
    </a>
  );
}

/** Đã dính vào dưới menu (menu thu gọn trên điện thoại kết thúc ở 64px) thì có bóng đổ như menu. */
function useStuck(box: RefObject<HTMLElement | null>) {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const update = () => setStuck(box.current!.getBoundingClientRect().top <= 64);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [box]);
  return stuck;
}

function MobileBar({ sections, current }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);
  const stuck = useStuck(box);

  /* Bấm ra ngoài hoặc nhấn Esc thì đóng */
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const escape = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav
      ref={box}
      aria-label="Contents"
      className={`sticky top-16 z-40 border-b border-line bg-panel transition-shadow duration-300 md:top-[72px] lg:hidden ${stuck ? "shadow-[0_6px_20px_rgb(0_0_0/.4)] light:shadow-[0_6px_20px_rgb(0_0_0/.12)]" : ""}`}
    >
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-12 w-full items-center gap-3 px-[27px] text-left text-[16px]/[22px]">
        <span className="w-[22px] shrink-0 text-[11px]/[22px] tracking-[.04em] text-sub">{no(current)}</span>
        <span className="truncate font-semibold">{name(sections[current])}</span>
        <span aria-hidden className={`ml-auto transition-[rotate] duration-200 max-md:-mr-[5px] ${open ? "-rotate-90" : "rotate-90"}`}>
          →
        </span>
      </button>
      {open && (
        <ol className="absolute inset-x-0 top-full max-h-[calc(100svh-140px)] overflow-y-auto border-y border-line bg-panel pb-2">
          <li className="mb-2 border-b border-line">
            <BackLink className="flex px-[27px] py-[15px]" />
          </li>
          {sections.map((section, i) => (
            <li key={section.id}>
              <ItemLink section={section} i={i} active={i === current} onClick={() => setOpen(false)} className="px-[27px] py-[11px]" />
            </li>
          ))}
        </ol>
      )}
    </nav>
  );
}
