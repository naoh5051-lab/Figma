import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { angularGradient } from "./conic";
import { Reveal } from "./reveal";

/** Link; chưa có đường dẫn thì vẫn hiện nhưng bấm không đi đâu. */
export function Link({ href, ...props }: ComponentProps<"a">) {
  if (!href) return <a aria-disabled="true" {...props} />;
  const outside = href.startsWith("http") && { target: "_blank", rel: "noreferrer" }; // trang ngoài mở ở tab mới
  return <a href={href} {...outside} {...props} />;
}

/** Đường kẻ 1px, tự chạy ra khi cuộn tới: ngang (x) từ trái sang phải, dọc (y) từ trên xuống. */
export function Line({ dir, className }: { dir: "x" | "y"; className: string }) {
  return (
    <span
      aria-hidden
      data-appear={`line-${dir}`}
      className={`pointer-events-none absolute ${dir === "x" ? "h-px" : "w-px"} ${className}`}
    />
  );
}

/** Khung viền 1px tự kẻ ra. Đặt đầu tiên trong phần tử có `relative border border-transparent`. */
export function Frame({ color, bottom = true }: { color: string; bottom?: boolean }) {
  return (
    <>
      <Line dir="x" className={`-inset-x-px -top-px ${color}`} />
      {bottom && <Line dir="x" className={`-inset-x-px -bottom-px ${color}`} />}
      <Line dir="y" className={`inset-y-0 -left-px ${color}`} />
      <Line dir="y" className={`inset-y-0 -right-px ${color}`} />
    </>
  );
}

/** Dấu cộng 11px ở góc khung. */
export function Cross({ className }: { className: string }) {
  return <img data-appear="pop" src="/images/brand/corner-cross.svg" width={11} height={11} alt="" className={`absolute ${className}`} />;
}

/** Dấu cộng trên cạnh trên của section, chỉ hiện nửa dưới. */
export function TopCross({ className }: { className: string }) {
  return <Cross className={`-top-1.5 [clip-path:inset(5px_0_0)] ${className}`} />;
}

/** Viền chuyển màu nằm đè lên mép khung cha. */
export function GradientRing({
  background,
  width = 1,
  className = "inset-0",
  ...props
}: { background: string; width?: number | string } & ComponentProps<"span">) {
  return <span aria-hidden className={`gradient-ring ${className}`} style={{ background, padding: width }} {...props} />;
}

/** Viền sáng ở góc trên trái rồi tan dần, đè trên viền trắng mờ. */
export const cornerGlow = (color: string, fade: string) =>
  `linear-gradient(to bottom right, rgb(from ${color} r g b / .9) 0%, rgb(${fade} / .585) 25%, rgb(${fade} / 0) 44.3%), linear-gradient(var(--color-line), var(--color-line))`;

type SectionProps = { id: string; label?: string; bottom?: boolean; split?: string; children: ReactNode };

/** Khung section: viền mảnh, dấu cộng ở cạnh trên, nhãn góc. bottom={false}: nội dung đã có sẵn đường kẻ ở đáy. split: đường chia cột nằm ở đâu, để dấu cộng giữa khớp theo. */
export function Section({ id, label, bottom, split = "50%", children }: SectionProps) {
  return (
    <section id={id} style={{ "--split": split } as CSSProperties} className="relative scroll-mt-14 border full:scroll-mt-0 border-transparent full:flex full:min-h-0 full:flex-1 full:flex-col">
      <Frame color="bg-line" bottom={bottom} />
      {children}
      <TopCross className="-left-1.5" />
      <TopCross className="left-1/2 -ml-[5px] lg:left-(--split)" />
      <TopCross className="-right-[7px]" />
      {label && (
        <p className="absolute top-[15px] left-[11px] text-[10px]/[13px] tracking-[.04em] text-sub">
          <Reveal>{label}</Reveal>
        </p>
      )}
    </section>
  );
}

/** Khối cao đúng một màn hình. Màn hình nhỏ thì cao theo nội dung như trang bình thường. */
export function Screen({ className = "full:h-svh", children }: { className?: string; children: ReactNode }) {
  return <div className={`full:flex full:flex-col ${className}`}>{children}</div>;
}

/** Ô trống giữa hai section, chỗ nào cũng cao 160px. */
export function Spacer() {
  return <div aria-hidden data-appear="line-y" className="h-40 border-x border-line" />;
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-[clamp(32px,9.2vw,40px)]/[.95] font-semibold tracking-[-.025em]">
      <Reveal>{children}</Reveal>
    </h2>
  );
}

/** Dải màu của nút chính, dùng lại cho vòng loading ở Hero. */
export const rainbow: [string, number][] = [
  ["#ff98e2", 0],
  ["#ffc876", 0.18],
  ["#79fff7", 0.5],
  ["#767ee3", 0.8],
  ["#ff98e2", 1],
];

/** Nút chính viền nhiều màu. width: bề rộng nút trong thiết kế, để vòng màu đúng góc. */
export function Button({ href, width, children }: { href: string; width: number; children: string }) {
  return (
    <Link
      href={href}
      data-appear="rise"
      className="relative inline-flex h-11 shrink-0 items-center px-px text-[12px]/[18px] font-semibold tracking-[.03em] whitespace-nowrap text-title uppercase"
    >
      <GradientRing background={angularGradient(width, 44, rainbow)} />
      <span className="px-[18px]">{children}</span>
      <span className="flex h-full items-center border-l border-line px-[15px]">→</span>
    </Link>
  );
}

/** Link gạch chân trong thẻ dự án. */
export function CaseLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      data-appear="rise"
      className="flex shrink-0 gap-2 text-[12px]/[18px] font-semibold tracking-[.04em] whitespace-nowrap"
    >
      <span className="underline decoration-1 underline-offset-4">{children}</span>
      <span aria-hidden>→</span>
    </Link>
  );
}
