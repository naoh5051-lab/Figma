import type { CSSProperties, ReactNode } from "react";
import { Marked } from "../components/reveal";
import { Link } from "../components/ui";
import { DoubleDiamond, LifeCycle, Trends } from "./figures";
import { NewFlow } from "./NewFlow";
import { blockHead, blockName, body, cardTitle, cell, grid, label, number, Picture, Wide } from "./parts";
import type { Of } from "./parts";
import type { Block, Note, ProblemRow, Quote, ScreenStep, Side } from "./types";

const Cite = ({ quote, className = "" }: { quote: Quote; className?: string }) => (
  <p className={`border-l border-line-strong pl-4 text-sub ${className}`}>
    {quote.text}
    {quote.link && (
      <>
        {" ("}
        <Link href={quote.link.href} className="text-body underline decoration-1 underline-offset-4">
          {quote.link.label}
        </Link>
        {")"}
      </>
    )}
  </p>
);

function Steps({ items, big }: Of<"steps">) {
  return (
    <ol className="grid pb-16 lg:auto-cols-fr lg:grid-flow-col lg:pb-24">
      {items.map(({ text, detail, color }, i) => (
        <li key={text} data-appear="fade" className="relative pb-9 pl-10 last:pb-0 lg:pt-10 lg:pr-5 lg:pb-0 lg:pl-0">
          {i < items.length - 1 && (
            <span
              aria-hidden
              className="absolute top-3 -bottom-3 left-1.5 w-0.5 bg-(image:--line) lg:top-1.5 lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-auto lg:bg-(image:--line-x)"
              style={lineColors(color, items[i + 1].color)}
            />
          )}
          <span
            aria-hidden
            className="absolute top-1.5 left-0 size-3.5 border border-sub bg-bg shadow-[0_0_0_4px_var(--color-bg)] lg:top-0"
            style={color ? { background: color, borderColor: color } : undefined}
          />
          <p className={`${label} text-sub`}>{number(i)}</p>
          <p className={big ? `mt-2 ${cardTitle}` : "mt-2 text-[16px]/[24px] text-pretty text-title"}>{text}</p>
          {detail && <p className={`mt-2.5 max-w-[440px] ${body}`}>{detail}</p>}
        </li>
      ))}
    </ol>
  );
}

/** Đường nối chuyển từ màu bước này sang màu bước sau, bước không có màu thì dùng màu đường kẻ. */
function lineColors(from = "var(--color-line)", to = "var(--color-line)") {
  return { "--line": `linear-gradient(${from}, ${to})`, "--line-x": `linear-gradient(90deg, ${from}, ${to})` } as CSSProperties;
}

/** open: khối nằm liền dưới đoạn chữ, không kẻ đường chia và không lót nền (bài trưng bày). */
type Open = { open?: boolean };
const Panel = ({ open, children }: Open & { children: ReactNode }) =>
  open ? <div data-appear="fade">{children}</div> : <Wide className="bg-panel px-[27px] py-8 lg:py-12">{children}</Wide>;

const Images = ({ shots, max, open }: Of<"images"> & Open) => (
  <Panel open={open}>
    <div className={`grid auto-cols-fr grid-flow-col gap-3 ${open ? "" : "mx-auto"}`} style={{ maxWidth: max }}>
      {shots.map((shot) => (
        <Picture key={shot.src} shot={shot} />
      ))}
    </div>
  </Panel>
);

const Cells = ({ columns, label: name, source, items }: Of<"cells">) => (
  <Wide>
    {name && (
      <div className={blockHead}>
        <h3 className={blockName}>{name}</h3>
        {source && <p className={`mt-2 ${body}`}>{source}</p>}
      </div>
    )}
    <ul className={`${grid} ${name ? "" : "h-full"} ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map(({ title, text }) => (
        <li key={text} className={cell}>
          {title && <h3 className={`mb-2.5 ${cardTitle}`}>{title}</h3>}
          <p className={name ? "text-[16px]/[24px] text-pretty text-title" : body}>
            <Marked>{text}</Marked>
          </p>
        </li>
      ))}
    </ul>
  </Wide>
);

/** Các ý ngang hàng không chia ô, dùng trong bài trưng bày. */
const Columns = ({ columns, items }: Of<"cells">) => (
  <ul data-appear="fade" className={`grid gap-6 ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
    {items.map(({ title, text }) => (
      <li key={text}>
        {title && <h3 className={`mb-2.5 ${cardTitle}`}>{title}</h3>}
        <p className={body}>
          <Marked>{text}</Marked>
        </p>
      </li>
    ))}
  </ul>
);

/** Mở đầu một phần nhỏ trong section: tên và đoạn giới thiệu. */
const Part = ({ step, title, text }: Of<"part">) => (
  <Wide className="px-[27px] py-9 lg:py-12">
    {step && <p className={`mb-2.5 text-sub ${label}`}>{step}</p>}
    <h3 className={cardTitle}>{title}</h3>
    {text && <p className={`mt-3 max-w-[720px] ${body}`}>{text}</p>}
  </Wide>
);

/** Câu kết luận, phần nhấn mang màu của dự án. */
const Statement = ({ label: name, text, color }: Of<"statement"> & { color: string }) => (
  <Wide className="px-[27px] py-9 lg:py-12">
    <p className={`mb-2.5 text-sub ${label}`}>{name}</p>
    <p className={`max-w-[820px] ${cardTitle}`}>
      {text.split("**").map((part, i) => (i % 2 ? <span key={i} style={{ color }}>{part}</span> : part))}
    </p>
  </Wide>
);

/** Dãy màn hình không có thứ tự, 4 ảnh một hàng, điện thoại 2 ảnh. */
const Gallery = ({ shots, open }: Of<"gallery"> & Open) => (
  <Panel open={open}>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-6">
      {shots.map((shot) => (
        <Picture key={shot.src} shot={shot} />
      ))}
    </div>
  </Panel>
);

/** Hai cột ảnh so le, điện thoại gộp thành một cột. */
const Staggered = ({ shots, open }: Of<"staggered"> & Open) => (
  <Panel open={open}>
    <div className="grid items-start gap-3 md:grid-cols-2 lg:gap-6">
      {[0, 1].map((column) => (
        <div key={column} className="grid gap-3 lg:gap-6">
          {shots.filter((_, i) => i % 2 === column).map((shot) => (
            <Picture key={shot.src} shot={shot} />
          ))}
        </div>
      ))}
    </div>
  </Panel>
);

/** Thẻ có ảnh ở trên, tên và mô tả ở dưới. Thẻ không có ảnh thì chỉ hiện chữ. */
const Cards = ({ columns, items }: Of<"cards">) => (
  <Wide>
    <ul className={`${grid} ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map(({ image, title, text }) => (
        <li key={text} className="bg-bg px-[27px] pt-[27px] pb-9">
          {image && <Picture shot={image} />}
          {title && <h3 className={`mt-6 mb-2.5 ${cardTitle}`}>{title}</h3>}
          <p className={body}>{text}</p>
        </li>
      ))}
    </ul>
  </Wide>
);

/** Từ hiện trạng (trái) sang hướng giải quyết (phải), mỗi hàng một cặp. */
const Shift = ({ columns, rows }: Of<"shift">) => (
  <Wide>
    <div className={`${grid} hidden md:grid md:grid-cols-2`}>
      {columns.map((column, i) => (
        <p key={column} className={`flex justify-between bg-panel px-[27px] py-4 font-semibold text-title ${label}`}>
          {column}
          {i === 0 && <span aria-hidden>→</span>}
        </p>
      ))}
    </div>
    {rows.map((row) => (
      <div key={row[0]} className={`${grid} border-t border-line-strong max-md:first:border-t-0 md:grid-cols-2`}>
        {row.map((text, i) => (
          <div key={text} className="bg-bg px-[27px] py-6 lg:py-8">
            <p className={`mb-2 text-sub md:hidden ${label}`}>{columns[i]}</p>
            <p className={`text-[16px]/[24px] text-pretty ${i ? "text-title" : "text-body"}`}>{text}</p>
          </div>
        ))}
      </div>
    ))}
  </Wide>
);

/** Hai mũi tên xuống nối khối trên với khối dưới, nét góc cạnh như các đường kẻ của trang. */
const LeadsTo = () => (
  <Wide className="py-10">
    <svg aria-hidden width={40} height={48} viewBox="0 0 40 48" fill="none" strokeWidth={3} className="mx-auto">
      <path d="M2 3 20 21 38 3" className="stroke-sub/50" />
      <path d="M2 27 20 45 38 27" className="stroke-title" />
    </svg>
  </Wide>
);

const Personas = ({ items }: Of<"personas">) => (
  <Wide>
    <div className={`${grid} md:grid-cols-2`}>
      {items.map(({ image, name, type, tags, text, facts }) => (
        <article key={name} className="bg-bg px-[27px] pt-[27px] pb-10">
          <Picture shot={image} />
          <h3 className={`mt-8 ${cardTitle}`}>
            {name} <span className="text-sub">({type})</span>
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className={`border border-line px-2.5 py-1.5 text-body ${label}`}>
                {tag}
              </li>
            ))}
          </ul>
          <p className={`mt-5 ${body}`}>{text}</p>
          <dl>
            {facts.map((fact) => (
              <div key={fact.label} className="mt-6">
                <dt className={`text-sub ${label}`}>{fact.label}</dt>
                <dd className={`mt-2 ${body}`}>{fact.text}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  </Wide>
);

/** Khung khoanh cách nút 3px, nét 2px, nên mép ngoài cách nút 5px. */
const RING = 5;

/** Chỗ rộng: 4 màn một hàng (ít hơn 4 màn thì đứng giữa), mũi tên nối từ nút sang màn kế. Chỗ hẹp: không đủ chỗ cho mũi tên, việc cần làm ghi dưới từng màn. */
const Screens = ({ items }: Of<"screens">) => (
  <div className="@container pb-16 lg:pb-20">
    <ol
      className={`grid grid-cols-2 gap-x-4 gap-y-12 [--gap:82px] lg:gap-x-6 @[900px]:gap-x-(--gap) @[900px]:gap-y-[84px] ${
        items.length < 4 ? "justify-center md:grid-cols-[repeat(var(--count),minmax(0,240px))]" : "md:grid-cols-4"
      }`}
      style={{ "--count": items.length } as CSSProperties}
    >
      {items.map(({ shot, name, action, target }, i) => {
        const turns = i % 4 === 3; // màn cuối hàng: mũi tên vòng xuống đầu hàng dưới
        const y = target ? (target[1] + target[3]) / 2 : 91.1;
        return (
          <li key={shot.src} data-appear="rise" className="relative">
            <h3 className="mb-3 flex flex-col text-[16px]/[24px] font-semibold text-title @[900px]:flex-row @[900px]:items-baseline @[900px]:gap-2">
              <span className={`font-normal text-sub ${label}`}>{number(i)}</span>
              {name}
            </h3>
            <div className="relative">
              <Picture shot={shot} />
              {target && <span aria-hidden className="absolute border-2 border-brand" style={ring(target)} />}
              {action && (turns ? <TurnArrow target={target} /> : <Arrow from={target?.[2]} y={y} />)}
            </div>
            {action && (
              <p
                className={`mt-3 text-[16px]/[24px] text-pretty text-body @[900px]:absolute @[900px]:mt-0 @[900px]:text-[11px]/[15px] @[900px]:font-semibold @[900px]:tracking-[.04em] @[900px]:text-title @[900px]:uppercase ${
                  turns
                    ? "@[900px]:top-[calc(100%+15px)] @[900px]:right-[calc(50%+300%+3*var(--gap)-16px)] @[900px]:translate-x-full @[900px]:whitespace-nowrap"
                    : "@[900px]:top-(--y) @[900px]:left-full @[900px]:w-(--gap) @[900px]:-translate-y-[calc(100%+8px)] @[900px]:px-1 @[900px]:text-center"
                }`}
                style={{ "--y": `calc(36px + (100% - 36px) * ${y / 100})` } as CSSProperties}
              >
                {action}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  </div>
);

const ring = ([left, top, right, bottom]: NonNullable<ScreenStep["target"]>) => ({
  left: `calc(${left}% - ${RING}px)`,
  top: `calc(${top}% - ${RING}px)`,
  right: `calc(${100 - right}% - ${RING}px)`,
  bottom: `calc(${100 - bottom}% - ${RING}px)`,
});

/** Mũi tên ngang: từ mép nút (hoặc mép màn hình) sang màn bên phải. */
const Arrow = ({ from, y }: { from?: number; y: number }) => (
  <span
    aria-hidden
    className="absolute right-[calc(var(--gap)*-1+1px)] -mt-px hidden h-0.5 bg-brand @[900px]:block"
    style={{ left: from === undefined ? "100%" : `calc(${from}% + ${RING}px)`, top: `${y}%` }}
  >
    <span className="absolute top-1/2 right-0 h-3 w-[9px] -translate-y-1/2 bg-brand [clip-path:polygon(0_0,100%_50%,0_100%)]" />
  </span>
);

/** Mũi tên vòng: từ đáy nút xuống khoảng trống giữa hai hàng, chạy về giữa màn đầu hàng dưới. */
const TurnArrow = ({ target }: { target?: ScreenStep["target"] }) => (
  <span
    aria-hidden
    className="absolute right-1/2 -bottom-[38px] -mr-px hidden w-[calc(300%+3*var(--gap)+2px)] border-r-2 border-b-2 border-brand @[900px]:block"
    style={{ top: `calc(${target?.[3] ?? 100}% + ${RING}px)` }}
  >
    <span className="absolute top-full left-0 h-10 w-0.5 bg-brand">
      <span className="absolute bottom-0 left-1/2 h-[9px] w-3 -translate-x-1/2 bg-brand [clip-path:polygon(0_0,100%_0,50%_100%)]" />
    </span>
  </span>
);

function Problems({ columns, groups }: Of<"problems">) {
  const row = "lg:grid-cols-[88px_1fr_1fr_1fr]";
  const box = "bg-bg px-[27px] py-6 lg:px-6";
  /* Màn hình rộng có hàng tên cột ở trên; điện thoại thì mỗi ô tự ghi tên cột */
  const name = (i: number) => <p className={`mb-2 text-sub lg:hidden ${label}`}>{columns[i]}</p>;
  /* Màn hình rộng: đặt từng ô đúng cột, đúng hàng; ý tưởng dùng chung thì cao bằng mấy hàng gộp lại */
  const spot = "lg:[grid-row:var(--row)] lg:[grid-column:var(--col)]";
  const at = (column: number, top: number, span = 1) => ({ "--col": column, "--row": `${top + 1} / span ${span}` }) as CSSProperties;
  return (
    <Wide>
      <div className={`hidden lg:grid ${row} gap-px bg-line-strong`}>
        <span className="bg-panel" />
        {columns.map((column) => (
          <p key={column} className={`bg-panel px-6 py-4 font-semibold text-title ${label}`}>
            {column}
          </p>
        ))}
      </div>
      {groups.map(({ step, rows }) => (
        <section key={step} className={`${grid} border-t border-line-strong ${row}`}>
          <h3 className={`bg-panel px-[27px] py-4 font-semibold text-title lg:px-5 lg:py-6 ${label} ${spot}`} style={at(1, 0, rows.length)}>
            {step}
          </h3>
          {rows.flatMap(({ problem, quote, consequence, idea }: ProblemRow, i) => [
            <div key={`problem-${i}`} className={`${box} ${body} ${spot}`} style={at(2, i)}>
              {name(0)}
              <p>
                <Marked>{problem}</Marked>
              </p>
              {quote && <Cite quote={quote} className="mt-4" />}
            </div>,
            <div key={`consequence-${i}`} className={`${box} ${body} ${spot}`} style={at(3, i)}>
              {name(1)}
              <p>{consequence}</p>
            </div>,
            idea && (
              <div key={`idea-${i}`} className={`${box} text-[16px]/[24px] text-pretty text-title ${spot}`} style={at(4, i + 1 - (idea.covers ?? 1), idea.covers)}>
                {name(2)}
                <p>{idea.text}</p>
              </div>
            ),
          ])}
        </section>
      ))}
    </Wide>
  );
}

const Tally = ({ label: name, total, items, color }: Of<"tally"> & { color: string }) => (
  <Wide>
    <h3 className={`${blockHead} ${blockName}`}>{name}</h3>
    <ul className={`${grid} lg:grid-cols-[repeat(var(--count),minmax(0,1fr))] ${items.length % 2 ? "" : "sm:grid-cols-2"}`} style={{ "--count": items.length } as CSSProperties}>
      {items.map(({ count, text }) => (
        <li key={text} className={`${cell} ${items.length > 4 ? "lg:px-5" : "lg:px-6"}`}>
          <p className={cardTitle} style={{ color }}>
            {count}/{total}
          </p>
          <div aria-hidden className="mt-4 mb-5 flex gap-1.5">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className="h-1.5 flex-1 bg-line" style={i < count ? { background: color } : undefined} />
            ))}
          </div>
          <p className={body}>{text}</p>
        </li>
      ))}
    </ul>
  </Wide>
);

const Compare = ({ step, title, pairs, color }: Of<"compare"> & { color: string }) => (
  <Wide>
    <div className="px-[27px] py-9 lg:py-12">
      <p className={`text-sub ${label}`}>{step}</p>
      <h3 className={`mt-2.5 ${cardTitle}`}>{title}</h3>
    </div>
    {pairs.map(({ before, after }, i) => (
      <div key={i} className={`${grid} border-t border-line-strong md:grid-cols-2`}>
        <Half name="Before" side={before} />
        <Half name="After" side={after} color={color} />
      </div>
    ))}
  </Wide>
);

function Half({ name, side, color }: { name: string; side: Side; color?: string }) {
  return (
    <div className="bg-bg px-[27px] pt-7 pb-10 lg:pb-12">
      <h4 className={`flex items-center gap-2.5 font-semibold ${color ? "text-title" : "text-body"} ${label}`}>
        <span aria-hidden className="size-2 border border-sub" style={color ? { background: color, borderColor: color } : undefined} />
        {name}
      </h4>
      <div className="mt-7 flex items-start justify-center gap-3">
        {side.shots.map((shot) => (
          <Picture key={shot.src} shot={shot} className="max-w-[260px] min-w-0" />
        ))}
      </div>
      <ol className="mt-8 flex flex-col gap-6">
        {side.notes.map((note, i) => (
          <li key={i} className={`${side.notes.length > 1 ? "grid grid-cols-[32px_1fr]" : ""} ${body}`}>
            {side.notes.length > 1 && <span className={`pt-1 text-sub ${label}`}>{number(i)}</span>}
            <NoteText {...note} />
          </li>
        ))}
      </ol>
    </div>
  );
}

const NoteText = ({ text, list, quote }: Note) => (
  <div>
    {text && <p>{text}</p>}
    {list && (
      <ul className="flex list-[square] flex-col gap-2 pl-[18px] marker:text-sub">
        {list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
    {quote && <Cite quote={quote} className="mt-4" />}
  </div>
);

export function CaseBlock({ block, color, open }: { block: Block; color: string } & Open) {
  switch (block.kind) {
    case "steps":
      return <Steps {...block} />;
    case "images":
      return <Images {...block} open={open} />;
    case "cells":
      return open ? <Columns {...block} /> : <Cells {...block} />;
    case "leads-to":
      return <LeadsTo />;
    case "part":
      return <Part {...block} />;
    case "statement":
      return <Statement {...block} color={color} />;
    case "trends":
      return <Trends {...block} />;
    case "life-cycle":
      return <LifeCycle {...block} />;
    case "double-diamond":
      return <DoubleDiamond {...block} />;
    case "gallery":
      return <Gallery {...block} open={open} />;
    case "staggered":
      return <Staggered {...block} open={open} />;
    case "cards":
      return <Cards {...block} />;
    case "shift":
      return <Shift {...block} />;
    case "personas":
      return <Personas {...block} />;
    case "screens":
      return <Screens {...block} />;
    case "text":
      return (
        <p data-appear="rise" className={`pb-9 ${cardTitle}`}>
          {block.text}
        </p>
      );
    case "problems":
      return <Problems {...block} />;
    case "tally":
      return <Tally {...block} color={color} />;
    case "new-flow":
      return (
        <div className="pb-16 lg:pb-24">
          <NewFlow alt={block.alt} />
        </div>
      );
    case "compare":
      return <Compare {...block} color={color} />;
  }
}
