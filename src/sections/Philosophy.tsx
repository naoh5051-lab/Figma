import { useState, type CSSProperties } from "react";
import { InkImage } from "../components/ink";
import { Reveal } from "../components/reveal";
import { cornerGlow, Cross, GradientRing, Line, Section, SectionTitle } from "../components/ui";
import { philosophy } from "../content";

/** 7 đường ngang và 28 đường dọc, đủ cho thẻ rộng và cao nhất; phần thừa bị khung cắt đi. */
const ROWS = 7;
const COLUMNS = 28;

/** Mỗi đường bắt đầu vào một lúc ngẫu nhiên trong 0,45 giây đầu, chạy từ một đầu ngẫu nhiên. */
const randomStrokes = () =>
  Array.from({ length: ROWS + COLUMNS }, () => ({ delay: Math.random() * 450, reverse: Math.random() < 0.5 }));

/**
 * Lưới ô 36px và 4 dấu cộng sau hình. Rê chuột vào thẻ: từng đường tự vẽ ra trong 0,9 giây, nhanh lúc đầu
 * rồi chậm dần. Rời chuột: cả lưới mờ đi trong 0,2 giây rồi đổi sang thứ tự ngẫu nhiên mới cho lần sau.
 */
function DrawnGrid() {
  const [strokes, setStrokes] = useState(randomStrokes);
  return (
    <div
      aria-hidden
      className="absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      onTransitionEnd={(e) => {
        if (e.target === e.currentTarget && getComputedStyle(e.currentTarget).opacity === "0") setStrokes(randomStrokes());
      }}
    >
      {strokes.map(({ delay, reverse }, i) => {
        const row = i < ROWS;
        const offset = 35 + (row ? i : i - ROWS) * 36;
        return (
          <span
            key={i}
            className={`absolute bg-white/[.045] [transition:scale_0s_.2s] group-hover:scale-100 group-hover:[transition:scale_.9s_cubic-bezier(.33,1,.68,1)_var(--delay)] motion-reduce:[transition:none]! ${row ? "inset-x-0 h-px scale-x-0" : "inset-y-0 w-px scale-y-0"}`}
            style={
              {
                [row ? "top" : "left"]: offset,
                transformOrigin: reverse ? "100% 100%" : "0 0",
                "--delay": `${Math.round(delay)}ms`,
              } as CSSProperties
            }
          />
        );
      })}
      <Cross className="top-[13px] left-[13px]" />
      <Cross className="top-[13px] right-3" />
      <Cross className="bottom-3 left-[13px]" />
      <Cross className="right-3 bottom-3" />
    </div>
  );
}

export function Philosophy() {
  return (
    <Section id="philosophy" label={philosophy.label} bottom={false}>
      <div className="px-[27px] pt-[69px] pb-[62px]">
        <SectionTitle>{philosophy.title}</SectionTitle>
      </div>

      <div className="relative -mx-px -mb-px grid lg:grid-cols-3">
        <Line dir="x" className="inset-x-0 top-0 bg-line-strong" />
        {philosophy.cards.map((card, i) => (
          <article
            key={card.tag}
            className="group relative transition-colors duration-200 [--ring:1px] hover:bg-card-hover hover:[--ring:1.5px]"
          >
            {i > 0 && <Line dir="y" className="inset-y-0 left-0 bg-line-strong max-lg:hidden" />}
            <header className="flex h-[52px] items-start justify-between px-7 pt-5 font-mono text-[10px]/[13px] tracking-[.04em]">
              <p className="flex gap-2 text-body transition-colors duration-200 group-hover:text-white">
                <span aria-hidden data-appear="pop" className="mt-0.5 size-2" style={{ background: card.color }} />
                <Reveal>{card.tag}</Reveal>
              </p>
              <p className="text-muted">
                <Reveal>{card.no}</Reveal>
              </p>
            </header>

            <div className="relative flex h-[276px] items-center justify-center overflow-hidden">
              <DrawnGrid />
              <span aria-hidden data-appear="line-x" className="dashed-line absolute inset-x-0 top-0" />
              <div data-appear="rise" className="flex size-full items-center justify-center">
                <InkImage image={card.image} />
              </div>
            </div>

            <div className="relative px-7 pt-[30px] pb-[30px]">
              <span aria-hidden data-appear="line-x" className="dashed-line absolute inset-x-0 top-0" />
              <h3 className="font-display text-[24px]/[26px] font-semibold tracking-[-.02em]">
                <Reveal>{card.title}</Reveal>
              </h3>
              <p className="mt-3 font-display text-[17px]/[26px] text-body">
                <Reveal>{card.text}</Reveal>
              </p>
            </div>
            <GradientRing
              data-appear="fade"
              background={cornerGlow(card.color, card.fade)}
              width="var(--ring)"
              className="inset-0 transition-[padding] duration-200"
            />
          </article>
        ))}
      </div>
    </Section>
  );
}
