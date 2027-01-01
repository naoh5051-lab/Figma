import type { ReactNode } from "react";
import { CopyButton } from "../components/copy";
import { DrawnName } from "../components/drawn-name";
import { Reveal } from "../components/reveal";
// LIGHT MODE
// import { ThemeSwitch } from "../components/theme";
import { Frame, Line, Link, press, roll } from "../components/ui";
import { footer } from "../content";

/* 144px trên cùng của hình lưới chỉ có các đường dọc */
const moreLines = "line-art absolute inset-x-0 hidden h-36 bg-[url(/images/brand/name-grid.svg)] bg-[length:100%_auto] full:block";

export function Footer() {
  return (
    <footer id="contact" className="pb-3 full:flex full:min-h-0 full:flex-1 full:flex-col">
      <div className="relative border border-transparent full:flex full:min-h-0 full:flex-1 full:flex-col">
        <Frame color="bg-line-soft" />
        <div className="overflow-hidden full:flex full:min-h-0 full:flex-1 full:flex-col">
          <div className="-mx-px -mt-px grid shrink-0 sm:grid-cols-[200fr_minmax(310px,340fr)_160fr] xl:min-h-[216px] full:min-h-[max(216px,26svh)] xl:grid-cols-[444fr_200fr_minmax(320px,340fr)_160fr_272fr]">
            <Cell className="pt-6! pl-6! sm:max-xl:col-span-3">
              <p className="max-w-[330px] text-[22px]/[1.02] font-semibold tracking-[-.022em] uppercase">
                <Reveal>{footer.tagline}</Reveal>
              </p>
            </Cell>
            {footer.columns.map((column) => (
              <Cell key={column.title}>
                <h2 className="text-[11px]/[16.5px] tracking-[.03em] text-sub uppercase">
                  <Reveal>{column.title}</Reveal>
                </h2>
                <ul className="mt-[21.5px] flex flex-col gap-[11px] text-[16px]/[23px] tracking-[-.005em] text-body">
                  {column.items.map(({ label, href, copy }) =>
                    copy ? (
                      <li key={label} className="flex h-[23px] items-center justify-between gap-4">
                        <span data-copyable>
                          <Reveal>{label}</Reveal>
                        </span>
                        <span data-appear="fade" className="-mr-[7px]">{/* hình cách vạch ngăn cột đúng bằng lề trái của chữ */}
                          <CopyButton small text={label} name={copy} />
                        </span>
                      </li>
                    ) : (
                      <li key={label}>
                        <Link href={href} className="link-line">
                          <Reveal>{label}</Reveal>
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </Cell>
            ))}
            <Cell className="flex items-center justify-center sm:max-xl:col-span-3">
              <img data-appear="rise" src="/images/brand/monogram-footer.svg" width={118.125} height={135.999} alt="" className="line-art" />
            </Cell>
          </div>

          <div className="relative -mx-px full:flex full:min-h-0 full:flex-1 full:items-center full:overflow-hidden">
            <div className="relative w-full shrink-0">
              <div data-appear="fade">
                <img src="/images/brand/name-grid.svg" width={1416} height={452} alt="" className="line-art h-auto w-full" />
                {/* Ô chứa tên cao hơn hình thì nối dài các đường dọc lên trên và xuống dưới */}
                <span aria-hidden className={`bottom-full ${moreLines}`} />
                <span aria-hidden className={`top-full ${moreLines}`} />
              </div>
              <DrawnName />
            </div>
            <Line dir="x" className="inset-x-0 bottom-0 bg-line-soft" />
          </div>

          <div className="flex shrink-0 flex-wrap justify-between gap-4 px-[23px] pt-5 pb-[19.5px] text-[11px]/[16.5px] tracking-[.03em] uppercase">
            <p className="text-sub">
              <Reveal>{footer.copyright}</Reveal>
            </p>
            <BackToTop />
            {/* LIGHT MODE – công tắc sáng / tối. Khi mở khối này thì xoá <BackToTop /> ngay phía trên.
                Điện thoại: "Back to top" giữ chỗ bên trái, công tắc nằm bên phải
            <div className="flex items-center gap-8 max-sm:w-full max-sm:flex-row-reverse max-sm:justify-between">
              <ThemeSwitch />
              <BackToTop />
            </div>
            */}
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Chữ có gạch chân chạy ra, mũi tên trượt lên, như mọi link có mũi tên. */
function BackToTop() {
  return (
    <a href="#top" data-appear="rise" className="group text-body">
      <span className={`flex gap-1 group-active:scale-94 ${press}`}>
        <span className="link-line">{footer.backToTop}</span>
        <span aria-hidden className="overflow-hidden">
          <span className={`${roll} group-hover:-translate-y-[16.5px]`}>
            ↑<span className="absolute top-[16.5px] left-0">↑</span>
          </span>
        </span>
      </span>
    </a>
  );
}

/** Ô trong bảng chân trang, đường kẻ nằm bên phải và bên dưới. */
function Cell({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`relative border-r border-b border-transparent px-5 pt-[26px] pb-[26px] ${className}`}>
      {children}
      <Line dir="x" className="-right-px -bottom-px left-0 bg-line-soft" />
      <Line dir="y" className="inset-y-0 -right-px bg-line-soft" />
    </div>
  );
}
