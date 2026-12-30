import type { CSSProperties } from "react";
import { useAppear } from "../components/appear";
import { useStartAtHash } from "../components/hash";
import { Reveal } from "../components/reveal";
import { Frame, Line, Screen, SectionTitle, Spacer, TopCross } from "../components/ui";
import { Footer } from "../sections/Footer";
import { Header, HeaderSpace } from "../sections/Header";
import { BackLink } from "./BackLink";
import { CaseBlock } from "./blocks";
import { Contents } from "./Contents";
import { minutesToRead, ReadingBar } from "./reading";
import type { CaseSection, CaseStudy } from "./types";

/** Trang case: đường về, thông tin, tiêu đề và ảnh lớn ở đầu, bên dưới là mục lục đi theo khi cuộn và nội dung bài. */
export function CasePage({ study }: { study: CaseStudy }) {
  useAppear();
  useStartAtHash();
  return (
    <div className="overflow-x-clip">
      <Header />
      <ReadingBar />
      <div className="mx-auto max-w-[1440px] px-3">
        <div className="full:pt-3">
          <HeaderSpace />
        </div>
        <main className="relative border border-transparent">
          <Frame color="bg-line" />
          <div data-appear="fade" className="grid gap-y-2 px-[27px] pt-3 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:pt-5">
            <BackLink className="justify-self-start max-lg:py-[13px]" />
            <Meta tag={study.meta.tag} items={[...study.meta.items, `${minutesToRead(study.sections)} min read`]} />
          </div>
          <Heading {...study.heading} color={study.color} />
          {/* brightness-90 = phủ đen 10%, cho ảnh sáng đỡ chói trên nền tối */}
          <img
            data-appear="fade"
            src={study.cover.src}
            width={study.cover.width}
            height={study.cover.height}
            alt={study.cover.alt}
            className="h-auto w-full brightness-90"
          />
          <div className="relative lg:grid lg:grid-cols-[354fr_1062fr]">
            <div className="max-lg:contents">
              <Contents sections={study.sections} />
            </div>
            <div className="relative min-w-0 lg:border-l lg:border-transparent" style={{ "--toc": `${study.sections.length * 36 + 226}px` } as CSSProperties}>
              <Line dir="y" className="inset-y-0 -left-px bg-line-strong max-lg:hidden" />
              {study.sections.map((section, i) => (
                <Section key={section.id} section={section} no={i + 1} color={study.color} open={study.showcase} />
              ))}
            </div>
            <TopCross className="-left-1.5" />
            <TopCross className="left-1/4 -ml-[5px] max-lg:hidden" />
            <TopCross className="-right-[7px]" />
          </div>
        </main>
        <Spacer />
        <Screen className="full:h-[calc(100svh-83px)]">
          <Footer />
        </Screen>
      </div>
    </div>
  );
}

/** Tiêu đề bài: dòng nhỏ (nếu có) rồi các dòng lớn, đứng giữa. */
function Heading({ lead, lines, color }: CaseStudy["heading"] & { color: string }) {
  return (
    <h1 className="px-[27px] pt-9 pb-11 text-center font-semibold text-balance lg:pt-12 lg:pb-16" style={{ "--accent": color } as CSSProperties}>
      {lead && (
        <span className="mb-1.5 block text-[clamp(20px,2vw,28px)]/[1.3] tracking-[-.02em] lg:mb-2.5">
          <Reveal>{lead}</Reveal>
        </span>
      )}
      {lines.map((line) => (
        <span key={line} className="block text-[clamp(30px,3.4vw,48px)]/[1.2] tracking-[-.03em]">
          <Reveal mark="font-semibold text-(--accent)">{line}</Reveal>
        </span>
      ))}
    </h1>
  );
}

/** Hàng thông tin nhỏ phía trên tiêu đề. */
function Meta({ tag, items }: CaseStudy["meta"]) {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px]/[16.5px] tracking-[.03em] text-body uppercase lg:text-[12px]/[18px]">
      <li className="border border-line px-2.5 py-1 font-semibold text-title">{tag}</li>
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-4">
          {i > 0 && <span aria-hidden className="size-1 bg-sub max-sm:hidden" />}
          {item}
        </li>
      ))}
    </ul>
  );
}

function Section({ section: { id, title, intro, blocks }, no, color, open }: { section: CaseSection; no: number; color: string; open?: boolean }) {
  /* Phần cuối cao ít nhất bằng mục lục, để đọc tới cuối mục lục vẫn đứng yên */
  const last = "lg:last:grid lg:last:min-h-(--toc) lg:last:grid-rows-[auto_1fr]";
  return (
    <section id={id} className={`relative scroll-mt-[72px] border-t border-transparent px-[27px] lg:scroll-mt-0 ${last}`}>
      <Line dir="x" className="inset-x-0 -top-px bg-line-strong" />
      <p className="absolute top-[15px] left-[11px] text-[10px]/[13px] tracking-[.04em] text-sub max-lg:hidden">
        <Reveal>{`[${String(no).padStart(2, "0")}]`}</Reveal>
      </p>
      <div className={`max-w-[720px] pt-20 lg:pt-24 ${blocks.length ? "pb-12" : "pb-20 lg:pb-24"}`}>
        <SectionTitle>{title.toUpperCase()}</SectionTitle>
        {intro &&
          [intro].flat().map((text) => (
            <p key={text} className="mt-6 text-[16px]/[24px] text-pretty text-body">
              <Reveal>{text}</Reveal>
            </p>
          ))}
      </div>
      {open ? (
        <div className="grid content-start gap-8 pb-20 lg:pb-24">
          {blocks.map((block, i) => (
            <CaseBlock key={i} block={block} color={color} open />
          ))}
        </div>
      ) : (
        blocks.map((block, i) => <CaseBlock key={i} block={block} color={color} />)
      )}
    </section>
  );
}
