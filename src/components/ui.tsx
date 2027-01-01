import { useState, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { links } from "../content";
import { angularGradient } from "./conic";
import { DownloadLink } from "./download";
import { Reveal } from "./reveal";
import { RimLight } from "./rim-light";

/** Link; chưa có đường dẫn thì dẫn tới trang "đang phát triển". */
export function Link({ href, ...props }: ComponentProps<"a">) {
  const outside = href?.startsWith("http") && { target: "_blank", rel: "noreferrer" }; // trang ngoài mở ở tab mới
  if (href?.endsWith(".pdf")) return <DownloadLink href={href} {...props} />; // file PDF thì tải về máy, không mở ra xem
  return <a href={href || links.notReady} {...outside} {...props} />;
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
  return <img data-appear="pop" src="/images/brand/corner-cross.svg" width={11} height={11} alt="" className={`line-art absolute ${className}`} />;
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
  `linear-gradient(to bottom right, rgb(from ${color} r g b / .9) 0%, rgb(from ${fade} r g b / .585) 25%, rgb(from ${fade} r g b / 0) 44.3%), linear-gradient(var(--color-line), var(--color-line))`;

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

/** as="h1": tiêu đề chính của cả trang. */
export function SectionTitle({ as: Tag = "h2", children }: { as?: "h1" | "h2"; children: string }) {
  return (
    <Tag className="text-[clamp(32px,9.2vw,40px)]/[.95] font-semibold tracking-[-.025em]">
      <Reveal>{children}</Reveal>
    </Tag>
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
// LIGHT MODE – dải màu đó ở bản sáng: cùng thứ tự, đậm hơn để viền 1px không chìm vào nền
// const rainbowLight: typeof rainbow = [
//   ["#c93f9c", 0],
//   ["#d08a1e", 0.18],
//   ["#0f9d96", 0.5],
//   ["#5058c4", 0.8],
//   ["#c93f9c", 1],
// ];

/** Chữ và mũi tên trượt đi, bản thứ hai trượt vào thế chỗ. Chỉ chạy lúc rê vào, rời chuột thì về chỗ ngay. Đặt trong phần tử có `group`. */
export const roll =
  "relative block group-hover:transition-[translate] group-hover:duration-250 group-hover:ease-in-out motion-reduce:transition-none!";

/** Nhịp lún xuống khi bấm, chung cho nút chính, link có mũi tên và nút ↑ về đầu trang. */
export const press = "transition-[scale] duration-250 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";

const COLUMNS = 15;
const ROWS = 6;

/** Mỗi ô hiện trễ dần từ trái sang phải (0,22 giây), cộng thêm một chút ngẫu nhiên (tối đa 0,1 giây). */
const randomPixels = () =>
  Array.from({ length: COLUMNS * ROWS }, (_, i) => Math.round(((i % COLUMNS) / (COLUMNS - 1)) * 220 + Math.random() * 100));

/** Nền tab, nút lan ra thành từng ô pixel khi rê chuột, rời chuột thì tan đi cũng từ trái sang phải. Đặt trong phần tử có `group relative`. */
export function PixelFill({ color }: { color: string }) {
  const [delays] = useState(randomPixels);
  return (
    <span aria-hidden className="absolute inset-0 grid grid-cols-15 grid-rows-6">
      {delays.map((delay, i) => (
        <span
          key={i}
          className={`${color} opacity-0 transition-opacity delay-(--delay) duration-220 ease-linear group-hover:opacity-100 motion-reduce:transition-none`}
          style={{ "--delay": `${delay}ms` } as CSSProperties}
        />
      ))}
    </span>
  );
}

/** Nút chính viền nhiều màu, rê chuột vào thì viền có vệt sáng theo con trỏ và mũi tên trượt một lượt. width: bề rộng nút trong thiết kế, để vòng màu đúng góc. */
export function Button({ href, width, children }: { href: string; width: number; children: string }) {
  return (
    <Link
      href={href}
      data-appear="rise"
      className={`group relative inline-flex h-11 shrink-0 items-center px-px text-[12px]/[18px] font-semibold tracking-[.03em] whitespace-nowrap text-title uppercase active:scale-97 ${press}`}
    >
      <GradientRing background={angularGradient(width, 44, rainbow)} className="inset-0 light:hidden" />
      {/* LIGHT MODE <GradientRing background={angularGradient(width, 44, rainbowLight)} className="inset-0 hidden light:block" /> */}
      <RimLight stops={rainbow} /* LIGHT MODE lightStops={rainbowLight} */ />
      <span className="px-[18px]">{children}</span>
      <span className="flex h-full items-center overflow-hidden border-l border-line px-[15px]">
        <span className={`${roll} group-hover:translate-x-7`}>
          →
          <span aria-hidden className="absolute top-0 right-7">→</span>
        </span>
      </span>
    </Link>
  );
}

/** Chữ gạch chân. Rê chuột vào link (có `group`) thì gạch chân rút đi rồi chạy lại từ trái sang phải. */
export function Underlined({ children }: { children: string }) {
  return (
    <span className="relative">
      {children}
      <span aria-hidden className="absolute inset-x-0 top-[17px] h-px bg-current group-hover:underline-redraw" />
    </span>
  );
}

/** Mũi tên của link gạch chân. Rê chuột vào link (có `group`) thì trượt ra, mũi tên mới trượt vào. back: mũi tên quay về. slot: nằm giữa ô rộng 14, bằng icon Copy, để thẳng cột với nó. */
function LinkArrow({ back, slot }: { back?: boolean; slot?: boolean }) {
  return (
    <span aria-hidden className={`-mx-1 overflow-hidden px-1 ${back ? "rotate-180" : ""} ${slot ? "flex w-[22px] justify-center" : ""}`}>
      <span className={`${roll} group-hover:translate-x-4`}>
        →
        <span className="absolute top-0 right-4">→</span>
      </span>
    </span>
  );
}

/** Ruột của link có mũi tên, đặt trong link có `group`. Bấm vào thì chữ và mũi tên cùng thu nhỏ. Link nhỏ nên thu nhiều hơn nút chính (94% so với 97%) thì mắt mới thấy lún bằng nhau. */
export function ArrowText({ back, slot, children }: { back?: boolean; slot?: boolean; children: string }) {
  return (
    <span className={`flex items-center gap-2 group-active:scale-94 ${press}`}>
      {back && <LinkArrow back />}
      <Underlined>{children}</Underlined>
      {!back && <LinkArrow slot={slot} />}
    </span>
  );
}

/** Link gạch chân trong thẻ dự án. */
export function CaseLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      data-appear="rise"
      className="group flex shrink-0 text-[12px]/[18px] font-semibold tracking-[.04em] whitespace-nowrap"
    >
      <ArrowText>{children}</ArrowText>
    </Link>
  );
}
