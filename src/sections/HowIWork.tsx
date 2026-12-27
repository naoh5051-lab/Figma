import { useRef } from "react";
import { ProcessDrawing, type Progress } from "../components/process";
import { Reveal } from "../components/reveal";
import { Line, Section, SectionTitle } from "../components/ui";
import { howIWork } from "../content";

/**
 * Quầng sáng sau hình, cùng bộ màu với Hero nhưng nhẹ hơn hẳn: hồng ở góc trên trái, tím ở giữa, xanh ở góc dưới phải.
 * x, y: tâm quầng trong khung vuông quanh hình (%). strength: độ đậm ở tâm.
 */
const GLOWS = [
  { color: "31 59 255", x: 57, y: 55, strength: 0.13 },
  { color: "122 43 255", x: 50, y: 50, strength: 0.11 },
  { color: "255 46 126", x: 43, y: 45, strength: 0.06 },
];
/** Độ sáng giảm dần từ tâm ra mép như một vệt nhoè: [cách tâm bao nhiêu %, còn lại bao nhiêu]. */
const FALLOFF = [[0, 1], [15, 0.98], [30, 0.9], [40, 0.78], [50, 0.6], [60, 0.38], [70, 0.2], [80, 0.08], [90, 0.025], [100, 0]];
const glow = GLOWS.map(({ color, x, y, strength }) => {
  const stops = FALLOFF.map(([at, left]) => `rgb(${color} / ${(strength * left).toFixed(4)}) ${at}%`);
  return `radial-gradient(42% 42% at ${x}% ${y}%, ${stops})`;
})
  .reverse()
  .join(", ");

export function HowIWork() {
  const list = useRef<HTMLOListElement>(null);
  /* Bước nào đã tới thì sáng lên, đường nối chạy cùng nhịp với hình bên trái. Trên điện thoại hình nằm trên, đã khuất lúc đọc danh sách, nên danh sách luôn sáng đủ */
  const follow = ({ step, links }: Progress) => {
    [...(list.current?.children ?? [])].forEach((li, i) => {
      li.toggleAttribute("data-waiting", i >= step);
      (li as HTMLElement).style.setProperty("--link", `${links[i]}`);
    });
  };
  return (
    <Section id="how-i-work" label={howIWork.label} split="53.39%">
      <div className="grid grid-cols-1 lg:min-h-[678px] lg:grid-cols-[756fr_660fr]">
        <div aria-hidden className="flex items-center justify-center overflow-clip px-[27px] pt-20 pb-12 lg:py-12">
          <div className="relative w-full max-w-[512px]">
            <div className="absolute top-1/2 left-1/2 aspect-square w-[150%] -translate-1/2">
              <div data-appear="fade" className="size-full" style={{ background: glow }} />
            </div>
            <div data-appear="rise" className="relative">
              <ProcessDrawing onProgress={follow} />
            </div>
          </div>
        </div>

        <div className="relative border-transparent px-[27px] pt-12 pb-20 max-lg:border-t lg:border-l lg:pt-16 lg:pb-12">
          <Line dir="x" className="inset-x-0 -top-px bg-line-strong lg:hidden" />
          <Line dir="y" className="inset-y-0 -left-px bg-line-strong max-lg:hidden" />
          <SectionTitle>{howIWork.title}</SectionTitle>
          <ol ref={list} className="mt-[68px]">
            {howIWork.steps.map((step, i) => {
              const next = howIWork.steps[i + 1];
              return (
                <li key={step.no} className={`group relative pl-10 ${next ? "pb-11" : ""}`}>
                  {/* Đường nối sang bước sau: nền xám mờ, màu chạy dần xuống. Sau bước cuối là nét đứt: còn cải tiến tiếp */}
                  {next ? (
                    <span aria-hidden data-appear="line-y" className="absolute top-2 -bottom-2 left-1.5 w-0.5 bg-line">
                      <span
                        className="absolute inset-0 lg:[clip-path:inset(0_0_calc(100%-var(--link,1)*100%)_0)]"
                        style={{ background: `linear-gradient(${step.color}, ${next.color})` }}
                      />
                    </span>
                  ) : (
                    <span aria-hidden data-appear="line-y" className="absolute top-2 left-1.5">
                      <img
                        src="/images/how-i-work/flow-next.svg"
                        width={2}
                        height={117}
                        alt=""
                        className="lg:[clip-path:inset(0_0_calc(100%-var(--link,1)*100%)_0)]"
                      />
                    </span>
                  )}
                  <span aria-hidden data-appear="pop" className="absolute top-px left-0 size-3.5 bg-bg shadow-[0_0_0_4px_var(--color-bg)]">
                    <span
                      className="absolute inset-0 border transition-[background-color] duration-500 lg:group-data-waiting:bg-transparent!"
                      style={{ borderColor: step.color, background: step.color }}
                    />
                  </span>
                  <div className="transition-opacity duration-700 lg:group-data-waiting:opacity-45">
                    <p className="font-mono text-[11px]/[15px] tracking-[.04em] text-muted">
                      <Reveal>{step.no}</Reveal>
                    </p>
                    <h3 className="mt-[11px] font-display text-[24px]/[26px] font-semibold tracking-[-.02em]">
                      <Reveal>{step.title}</Reveal>
                    </h3>
                    <p className="mt-2.5 max-w-[520px] text-pretty font-display text-[17px]/[26px] text-body">
                      <Reveal>{step.text}</Reveal>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
