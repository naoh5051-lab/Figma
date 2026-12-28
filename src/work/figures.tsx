import { useId } from "react";
import type { Trend } from "./types";
import { cardTitle, cell, grid, label, number, Wide } from "./parts";
import { Marked } from "../components/reveal";
import type { Of } from "./parts";

/* Trong mọi hình của bài: cyan là tăng, vàng là giảm */
const UP = "var(--color-cyan)";
const DOWN = "var(--color-yellow)";

/** Mức tăng giảm: tam giác chỉ hướng rồi tới con số. */
const Change = ({ value, up, className = "" }: { value: string; up: boolean; className?: string }) => (
  <span className={`inline-flex items-center gap-2 whitespace-nowrap ${className}`} style={{ color: up ? UP : DOWN }}>
    <svg role="img" aria-label={up ? "Up" : "Down"} width={11} height={9} viewBox="0 0 11 9" fill="currentColor">
      <path d={up ? "M5.5 0 11 9H0Z" : "M5.5 9 0 0H11Z"} />
    </svg>
    {value}
  </span>
);

/** Màu tô dưới đường biểu diễn: đậm ở trên, mờ dần rồi hoà vào nền ở đáy. */
const Fade = ({ id, color }: { id: string; color: string }) => (
  <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}>
    <stop offset={0} stopColor={color} stopOpacity={0.3} />
    <stop offset={1} stopColor={color} stopOpacity={0} />
  </linearGradient>
);

/** Các ô số liệu, mỗi ô có tiêu đề, đoạn chữ và một hai đường biểu diễn hoặc ảnh ở đáy. */
export const Trends = ({ items }: Of<"trends">) => (
  <Wide>
    <ul className={`${grid} md:grid-cols-3`}>
      {items.map(({ title, text, trends }) => (
        <li key={title} className={`${cell} flex flex-col`}>
          <h3 className={`mb-2.5 ${cardTitle}`}>{title}</h3>
          <p className="mb-8 text-[16px]/[24px] text-pretty text-body">
            <Marked>{text}</Marked>
          </p>
          <div className="mt-auto grid auto-cols-fr grid-flow-col gap-5">
            {trends.map((trend) => (
              <TrendFigure key={trend.name} {...trend} />
            ))}
          </div>
        </li>
      ))}
    </ul>
  </Wide>
);

const TrendFigure = ({ name, change, up, line, image }: Trend) => (
  <figure className="flex flex-col justify-between">
    <figcaption>
      <Change value={change} up={up} className="text-[22px]/[26px] font-semibold tracking-[-.02em]" />
      <span className={`mt-1.5 block text-sub ${label}`}>{name}</span>
    </figcaption>
    <div className="mt-4">
      {image && <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" className="h-[122px] w-full object-contain object-bottom" />}
      {line && <TrendLine points={line} color={up ? UP : DOWN} />}
    </div>
  </figure>
);

/** Đường biểu diễn trong khung 100 × 100 (y tính từ trên xuống), kéo giãn theo bề ngang ô. Điểm cuối đánh dấu bằng ô vuông. */
function TrendLine({ points, color }: { points: [number, number][]; color: string }) {
  const [endX, endY] = points[points.length - 1];
  const fade = useId();
  const line = `M${points.map((point) => point.join(" ")).join("L")}`;
  return (
    <div aria-hidden className="relative mr-1 h-[122px]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
        <Fade id={fade} color={color} />
        <path d={`${line}V100H0Z`} fill={`url(#${fade})`} />
        <path d={line} fill="none" stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute -mt-[5px] -ml-[5px] size-2.5 border-2 border-bg" style={{ left: `${endX}%`, top: `${endY}%`, background: color }} />
    </div>
  );
}

const stages = [
  { name: "Introduction" },
  { name: "Growth", color: UP },
  { name: "Maturity", skipped: true },
  { name: "Decline", color: DOWN },
];
/** Các mốc chia giai đoạn trên đường cong: x, y, màu. */
const marks: [number, number, string?][] = [[0, 136.5], [132, 101, UP], [264, 30.5, UP], [393, 2], [520, 80.6]];

/** Đường vòng đời sản phẩm: sau Growth có nguy cơ nhảy thẳng xuống Decline, bỏ qua Maturity (vùng gạch chéo). */
export const LifeCycle = ({ title, alt }: Of<"life-cycle">) => (
  <Wide className="bg-panel px-2 pt-8 pb-10 sm:px-[27px] lg:pt-12 lg:pb-14">
    <figure className="mx-auto max-w-[760px]">
      <figcaption className={`mb-8 text-center text-sub ${label}`}>{title}</figcaption>
      <svg role="img" aria-label={alt} viewBox="0 -8 520 201" className="block w-full overflow-visible">
        <defs>
          <pattern id="skipped" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
            <path d="M0 0V14" className="stroke-line-strong" strokeWidth={2} />
          </pattern>
          <Fade id="growth" color={UP} />
          <Fade id="decline" color={DOWN} />
        </defs>
        <path d="M132 101C158 89 182 75 206 61.5C226 50 245 40 264 30.5V193H132Z" fill="url(#growth)" />
        <path d="M264 30.5C300 13 334 .2 370 .2C375 -.3 383 .2 393 1.8V193H264Z" fill="url(#skipped)" />
        <path d="M393 1.8C430 8 495 30 520 80.6V193H393Z" fill="url(#decline)" />
        <path d="M0 136.5C154.4 129.8 250.8 .2 369.4 .2C390.4 -2.1 487.1 16.7 520.1 80.6" fill="none" className="stroke-sub" strokeWidth={2.5} />
        {marks.map(([x, y, color = "var(--color-sub)"]) => (
          <g key={x} stroke={color}>
            <path d={`M${x} ${y}V193`} strokeDasharray="4 4" />
            <path d={`M${x} ${y - 7}l7 7-7 7-7-7Z`} className="fill-panel" strokeWidth={2.5} />
          </g>
        ))}
      </svg>
      <ol className="mt-3 grid grid-cols-4 text-center text-[10px]/[15px] tracking-[.02em] text-body uppercase sm:text-[11px] sm:tracking-[.04em]">
        {stages.map(({ name, color, skipped }) => (
          <li key={name} className={skipped ? "text-sub line-through" : color ? "font-semibold" : ""} style={{ color }}>
            {name}
          </li>
        ))}
      </ol>
      {/* Mũi tên nhảy từ giữa Growth sang giữa Decline */}
      <div aria-hidden className="relative mt-3 mr-[12.5%] ml-[37.5%] h-6 border-x-2 border-b-2 border-yellow">
        <span className="absolute -top-[7px] -right-[7px] h-[9px] w-3 bg-yellow [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
      </div>
    </figure>
  </Wide>
);

/** Quy trình Double Diamond: hai lần mở rộng rồi thu hẹp. */
export const DoubleDiamond = ({ steps, alt }: Of<"double-diamond">) => (
  <Wide className="px-2 py-10 sm:px-[27px] lg:py-14">
    <figure className="mx-auto max-w-[900px]">
      <svg role="img" aria-label={alt} viewBox="0 0 1000 240" className="block w-full overflow-visible" strokeWidth={2} fill="none">
        {[0, 500].map((x) => (
          <g key={x}>
            <path d={`M${x + 4} 120 ${x + 250} 2V238Z`} fill="var(--color-brand)" fillOpacity={0.12} />
            <path d={`M${x + 496} 120 ${x + 250} 2V238Z`} fill="var(--color-brand)" fillOpacity={0.28} />
            <path d={`M${x + 4} 120 ${x + 250} 2 ${x + 496} 120 ${x + 250} 238Z`} className="stroke-brand" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
      </svg>
      <ol className="mt-6 grid grid-cols-4 text-center text-[11px]/[15px] font-semibold tracking-[.03em] uppercase sm:text-[12px]/[18px] sm:tracking-[.04em]">
        {steps.map((step, i) => (
          <li key={step}>
            <span className={`mb-1 block font-normal text-sub ${label}`}>{number(i)}</span>
            {step}
          </li>
        ))}
      </ol>
    </figure>
  </Wide>
);
