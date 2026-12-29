import { useEffect, useState, type CSSProperties } from "react";
import { reducedMotion } from "../components/appear";
import { angularGradient } from "../components/conic";
import { Head } from "../components/head";
import { Reveal } from "../components/reveal";
import { Button, GradientRing, Line, rainbow, Section, TopCross } from "../components/ui";
import { hero } from "../content";

/* Viền màn hình phía sau nhân vật */
const screenRing = angularGradient(
  552.24,
  265.2,
  [
    ["#ff98e2", 0],
    ["#ffc876", 0.099],
    ["#79fff7", 0.427],
    ["#767ee3", 0.719],
    ["#ff98e2", 1],
  ],
  0.25,
);

/* Vòng loading: cùng dải màu với nút chính */
const loadingRing = angularGradient(1, 1, rainbow);

export function Hero() {
  return (
    <Section id="intro">
      <div className="relative h-[379px] overflow-hidden sm:h-[591px] full:h-auto full:min-h-0 full:flex-1 full:[container-type:size]">
        {/* Sân khấu vẽ theo toạ độ gốc 1440×592 trong Figma, luôn canh giữa. Vừa một màn hình thì phóng theo chiều cao, tối đa 1,1 lần */}
        <div
          aria-hidden
          className="absolute -top-px left-1/2 h-[592px] w-[1440px] origin-top -translate-x-1/2 max-sm:scale-[.62] full:top-1/2 full:origin-center full:-translate-y-1/2 full:[scale:min(1.1,tan(atan2(100cqh,592px)))]"
        >
          {/* Nền kéo dài lên xuống để quầng sáng không bị cắt khi màn hình cao hơn sân khấu */}
          <div className="absolute inset-x-0 -inset-y-96 bg-bg" />
          <Glow />
          <img
            data-appear="fade"
            src="/images/hero/rings.svg"
            width={1294.22}
            height={1294.22}
            alt=""
            className="line-art absolute top-[-351.11px] left-[72.89px]"
          />
          <Character />
          <Planet src="/images/hero/planet-blue.svg" size={18} angle={192} start={33.6} startTall={46.35} />
          <Planet src="/images/hero/planet-pink.svg" size={22} angle={10} start={12} startTall={16.5} />
        </div>
      </div>

      <div className="relative grid border-t border-transparent lg:min-h-[219px] lg:grid-cols-2">
        <Line dir="x" className="inset-x-0 -top-px bg-line-strong" />
        <h1 className="px-[22px] pt-3.5 pb-2 text-[clamp(36px,10.5vw,48px)]/[calc(98/80)] lg:text-[min(5.56vw,80px)]/[calc(98/80)] font-semibold tracking-[-.03em] whitespace-nowrap">
          <Reveal>{hero.name}</Reveal>
          <span className="block text-brand">
            <Reveal>{hero.nickname}</Reveal>
          </span>
        </h1>
        <div className="relative flex flex-col justify-between gap-8 border-transparent pt-[25px] pr-[27px] pb-[25px] pl-[22px] max-lg:border-t lg:border-l lg:pl-[27px]">
          <Line dir="x" className="inset-x-0 -top-px bg-line-strong lg:hidden" />
          <Line dir="y" className="inset-y-0 -left-px bg-line-strong max-lg:hidden" />
          <p className="max-w-[632px] text-[16px]/[1.45] tracking-[-.005em] text-body">
            <Reveal>{hero.intro}</Reveal>
          </p>
          <div className="flex items-end justify-between gap-6 max-sm:flex-col max-sm:items-start">
            <Button href={hero.cta.href} width={180}>
              {hero.cta.label}
            </Button>
            <dl className="flex flex-col gap-1.5 text-[11px]/[17px] tracking-[.03em] uppercase lg:w-[298px]">
              {hero.facts.map((fact) => (
                <div key={fact.label} className="flex">
                  <dt className="w-[100px] shrink-0 text-sub">
                    <Reveal>{fact.label}</Reveal>
                  </dt>
                  <dd className="whitespace-nowrap text-body">
                    <Reveal>{`: ${fact.value}`}</Reveal>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <TopCross className="left-[calc(25%-5.5px)] max-lg:hidden" />
      <TopCross className="left-[calc(75%-4.5px)] max-lg:hidden" />

      {/* Vạch thước hai bên khung */}
      <img
        data-appear="fade"
        src="/images/hero/ruler.svg"
        width={1440}
        height={812}
        alt=""
        className="line-art pointer-events-none absolute -top-px -left-[13px] h-[calc(100%+2px)] w-[calc(100%+26px)]"
      />
    </Section>
  );
}

/** Quầng sáng xanh – đỏ – hồng phía sau nhân vật. Độ nhoè chỉnh theo mắt để khớp cách Figma vẽ. Nền trang sáng lên thì quầng cũng gắt lên theo, nên phải hạ opacity. */
function Glow() {
  return (
    <div data-appear="fade" className="absolute top-[50.93px] left-[472.93px] size-[494.13px] overflow-hidden opacity-58 mix-blend-color-dodge blur-[60px]">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-[#907cff63]" />
      <div className="absolute top-[16.93px] left-[31.67px] h-[478.3px] w-[578.21px] blur-[66px]">
        <div className="absolute top-[66.07px] left-0 h-[306.85px] w-[386.02px] bg-[#18a0fb]" />
        <div className="absolute top-0 left-[96.64px] h-[264.26px] w-[343.98px] bg-[#f2371f]" />
        <div className="absolute top-[28.94px] left-[197.11px] h-[289.38px] w-[381.11px] bg-[#ee46d3]" />
        <div className="absolute top-[221.13px] left-[139.23px] h-[257.71px] w-[270.82px] bg-[#00c5df]" />
      </div>
      <div className="absolute inset-0 bg-[#808080] mix-blend-overlay" />
    </div>
  );
}

/** Nhân vật đứng sau khung màn hình. Khung màn hình là hình minh hoạ nên luôn tối, bản sáng cũng vậy; riêng bóng dưới khung nhẹ đi trên nền sáng. */
function Character() {
  return (
    <div data-appear="rise" className="absolute top-[218px] left-[443.88px] h-[293.28px] w-[552.24px]">
      <div className="absolute top-[265.2px] left-[35.88px] h-[34.32px] w-[480.48px] bg-black blur-[22.62px] light:opacity-22" />
      <div className="absolute top-[279.24px] left-[40.56px] h-[14.04px] w-[471.12px] rounded-b-[15.6px] bg-[#262639] opacity-50" />
      <div className="absolute top-[265.2px] left-[17.16px] h-[14.04px] w-[517.92px] rounded-b-[15.6px] bg-[#262639]" />

      <div className="absolute top-0 left-0 h-[265.2px] w-[552.24px] overflow-hidden rounded-[14px] light:bg-[#181620]">
        <div
          className="absolute top-[14.04px] left-0 h-[251.16px] w-[552.24px] overflow-hidden rounded-b-[9.36px]"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(12,20,40,0) 30%, rgba(12,20,40,.55) 100%), linear-gradient(90deg, #10192e 0%, #1a1e36 12%, #211f38 35%, #2c2540 66%, #382d47 84%, #25253d 100%)",
          }}
        >
          <img src="/images/hero/backlight.svg" width={592.8} height={446.159} alt="" className="absolute top-[-195px] left-[-20.28px]" />
        </div>
        <div className="absolute top-0 left-0 h-[14.04px] w-[552.24px] rounded-t-[9.36px] bg-white/20 backdrop-blur-[6.24px]" />
      </div>
      <GradientRing background={screenRing} width={2} className="-top-0.5 -left-0.5 h-[269.2px] w-[556.24px] rounded-2xl" />

      <div className="absolute top-[-177.84px] left-0 h-[443.04px] w-[552.24px] overflow-hidden rounded-b-[12px]">
        <div className="absolute top-[3.9px] left-[77.22px] h-[792.66px] w-[405.6px]">
          <img src="/images/hero/01-body.png" alt="" className="absolute inset-0 size-full object-cover" />
          <Head />
        </div>
        <div className="absolute top-[177.84px] left-0 h-[265.2px] w-[552.24px] rounded-b-[10.92px] bg-linear-to-b from-[#17163a00] via-[#17163a00] via-68% to-[#17163a80] mix-blend-multiply" />
      </div>

      <div
        data-appear="fade"
        data-after="0.4"
        className="absolute top-[212.16px] left-[127.92px] flex h-[37.44px] w-[296.4px] items-center gap-[10.92px] rounded-[18.72px] bg-[#0e0c17d9] px-[17.16px] backdrop-blur-[1.56px]"
      >
        <span className="relative size-[15.6px] animate-spin motion-reduce:animate-none">
          <GradientRing background={loadingRing} width={2} className="inset-0 rounded-full" />
        </span>
        <p className="text-[14.04px]/[24.96px] whitespace-nowrap text-[#e7e6ea]">
          <Typing words={hero.prompts} />
        </p>
      </div>
    </div>
  );
}

/** Gõ từng chữ, dừng lại cho đọc, xoá đi rồi gõ từ tiếp theo. Máy tắt hiệu ứng chuyển động thì đổi cả từ một lần. */
function Typing({ words }: { words: string[] }) {
  const [{ index, length, deleting }, setStep] = useState({ index: 0, length: words[0].length, deleting: false });

  useEffect(() => {
    const word = words[index];
    const next = (index + 1) % words.length;
    let step = { index, length: length + 1, deleting: false }; // gõ thêm một chữ
    let delay = 75;
    if (reducedMotion) {
      step = { index: next, length: words[next].length, deleting: false };
      delay = 2400;
    } else if (deleting && length === 0) {
      step = { index: next, length: 1, deleting: false }; // xoá hết thì sang từ tiếp theo
      delay = 300;
    } else if (deleting || length === word.length) {
      step = { index, length: length - 1, deleting: true };
      delay = deleting ? 35 : 1600; // gõ xong thì dừng cho đọc rồi mới xoá
    }
    const timer = setTimeout(() => setStep(step), delay);
    return () => clearTimeout(timer);
  }, [words, index, length, deleting]);

  return <>{words[index].slice(0, length)}|</>;
}

/**
 * Hành tinh chạy quanh vòng tròn đứt nét lớn (tâm 720, 296, bán kính 624), xem `orbit` trong index.css.
 * angle: vị trí trong thiết kế (độ). start, startTall: giây thứ mấy của vòng quay thì ở đúng vị trí đó (màn hình thường, màn hình cao).
 */
function Planet({ src, size, angle, start, startTall }: { src: string; size: number; angle: number; start: number; startTall: number }) {
  return (
    <div
      className="orbit absolute top-[296px] left-[720px]"
      style={{ transform: `rotate(${angle}deg) translateX(624px) rotate(-${angle}deg)`, "--start": `-${start}s`, "--start-tall": `-${startTall}s` } as CSSProperties}
    >
      <img data-appear="pop" data-after="0.6" src={src} width={size} height={size} alt="" className="absolute" style={{ top: -size / 2, left: -size / 2 }} />
    </div>
  );
}
