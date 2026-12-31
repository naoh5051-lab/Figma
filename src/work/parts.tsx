import type { ReactNode } from "react";
import type { Block, Shot } from "./types";

export type Of<K extends Block["kind"]> = Extract<Block, { kind: K }>;

export const label = "text-[11px]/[15px] tracking-[.04em] uppercase";
export const cardTitle = "text-[22px]/[26px] font-semibold tracking-[-.02em] text-balance";
export const body = "text-[16px]/[24px] text-pretty text-body";
/** Ô đầu khối, chứa tên khối và dòng nguồn nếu có. */
export const blockHead = "border-b border-line-strong px-[27px] py-5";
/** Tên khối, vd "Key insight": đậm và sáng để không lẫn với nhãn nhỏ. */
export const blockName = "text-[12px]/[18px] font-semibold tracking-[.04em] text-title uppercase";
export const number = (i: number) => `[${String(i + 1).padStart(2, "0")}]`;

/** Khối chạy sát hai mép cột, nối liền với đường kẻ của khung. Bên trong là lưới ô ngăn nhau bằng đường kẻ 1px. */
export const Wide = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div data-appear="fade" className={`-mx-[27px] border-t border-line-strong ${className}`}>
    {children}
  </div>
);
export const grid = "grid gap-px bg-line-strong";
export const cell = "bg-bg px-[27px] py-8";

export const Picture = ({ shot, className = "" }: { shot: Shot; className?: string }) => (
  <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" className={`h-auto w-full border border-line ${className}`} />
);
