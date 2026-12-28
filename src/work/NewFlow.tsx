/**
 * Sơ đồ luồng mới, vẽ lại từ ảnh trong Figma. Cột trái x=92, giữa x=368, phải x=644.
 * Màn rộng: hàng đầu chạy ngang như bản gốc. Điện thoại: hai ô đầu xếp dọc để sơ đồ hẹp lại, chữ còn đọc được.
 */

type Node = { x: number; y: number; text: string[]; shape?: "start" | "end" | "question" };
const BOX = { w: 182, h: 68 };
const QUESTION = { w: 220, h: 128 };
const ROUND = 44;

const start: Node = { x: 0, y: 0, text: ["Start"], shape: "start" };
const pick: Node = { x: 0, y: 0, text: ["Pick a video", "from the list"] };
/** view: vùng nhìn thấy (trái, trên, rộng, cao). */
const layouts = {
  wide: {
    view: [-149, 234, 886, 916],
    nodes: [
      { ...start, x: -103, y: 300 },
      { ...pick, x: 92, y: 300 },
    ],
    arrows: ["M-59 300H-1", "M183 300H256"], // bắt đầu → chọn video → có video hợp không
  },
  narrow: {
    view: [0, 0, 736, 1150],
    nodes: [
      { ...start, x: 368, y: 46 },
      { ...pick, x: 368, y: 160 },
    ],
    arrows: ["M368 90V124", "M368 194V234"],
  },
};

const nodes: Node[] = [
  { x: 368, y: 300, text: ["Found a", "suitable video?"], shape: "question" },
  { x: 644, y: 300, text: ["Search, filter", "or upload one"] },
  { x: 368, y: 444, text: ["Start learning"] },
  { x: 368, y: 588, text: ["Just", "watching?"], shape: "question" },
  { x: 92, y: 588, text: ["View subtitles"] },
  { x: 368, y: 730, text: ["Switch to the", "speaking tab"] },
  { x: 368, y: 836, text: ["Practice", "speaking"] },
  { x: 368, y: 942, text: ["Read pronunciation", "feedback"] },
  { x: 368, y: 1084, text: ["Want to", "improve?"], shape: "question" },
  { x: 92, y: 1084, text: ["End"], shape: "end" },
];

const arrows = [
  "M478 300H551", // không có video hợp → tìm, lọc, tự tải lên
  "M644 334V444H461",
  "M368 364V408", // có → vào học
  "M368 478V522",
  "M258 588H185", // chỉ xem → xem phụ đề
  "M92 622V1038", // xem phụ đề → kết thúc
  "M368 652V694", // không → sang tab luyện nói
  "M368 764V800",
  "M368 870V906",
  "M368 976V1018",
  "M258 1084H138", // không cải thiện nữa → kết thúc
  "M478 1084H568V836H461", // muốn cải thiện → luyện nói lại
];

const answers: [text: "Yes" | "No", x: number, y: number][] = [
  ["No", 514, 278],
  ["Yes", 336, 386],
  ["Yes", 222, 566],
  ["No", 400, 672],
  ["No", 198, 1062],
  ["Yes", 523, 1062],
];
const ANSWER = { Yes: { w: 40, color: "var(--color-cyan)" }, No: { w: 34, color: "var(--color-yellow)" } };

export function NewFlow({ alt }: { alt: string }) {
  return (
    // Điện thoại: sơ đồ giữ cỡ đọc được, vuốt ngang để xem hết
    <div data-appear="fade" tabIndex={0} role="group" aria-label={alt} className="-mx-[27px] overflow-x-auto px-[27px]">
      <Diagram layout="wide" className="w-full max-w-[886px] max-md:hidden" />
      <Diagram layout="narrow" className="w-full min-w-[560px] md:hidden" />
    </div>
  );
}

function Diagram({ layout, className }: { layout: keyof typeof layouts; className: string }) {
  const { view, nodes: first, arrows: firstArrows } = layouts[layout];
  return (
    <svg viewBox={view.join(" ")} aria-hidden className={`mx-auto h-auto ${className}`}>
      <defs>
        <marker id={`arrow-${layout}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M2 1l6 4-6 4" fill="none" stroke="var(--color-sub)" strokeWidth="1.2" />
        </marker>
      </defs>
      {[...firstArrows, ...arrows].map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--color-sub)" markerEnd={`url(#arrow-${layout})`} />
      ))}
      {[...first, ...nodes].map(({ x, y, text, shape }) => (
        <g key={text.join()}>
          <Shape x={x} y={y} shape={shape} />
          <text textAnchor="middle" className="fill-title text-[16px]">
            {text.map((line, i) => (
              <tspan key={line} x={x} y={y + 5.5 + (i - (text.length - 1) / 2) * 22}>
                {line}
              </tspan>
            ))}
          </text>
        </g>
      ))}
      {answers.map(([text, x, y]) => {
        const { w, color } = ANSWER[text];
        return (
          <g key={`${x},${y}`} fill={color}>
            <rect x={x - w / 2} y={y - 11} width={w} height={22} fillOpacity={0.14} />
            <text x={x} y={y + 4.2} textAnchor="middle" className="text-[12px] font-semibold tracking-[.03em] uppercase">
              {text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Shape({ x, y, shape }: Pick<Node, "x" | "y" | "shape">) {
  if (shape === "question") {
    const { w, h } = QUESTION;
    return <path d={`M${x - w / 2} ${y}L${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}Z`} fill="var(--color-panel)" stroke="var(--color-brand)" />;
  }
  if (shape) return <circle cx={x} cy={y} r={ROUND} fill="var(--color-panel)" stroke={shape === "start" ? "var(--color-cyan)" : "var(--color-yellow)"} />;
  return <rect x={x - BOX.w / 2} y={y - BOX.h / 2} width={BOX.w} height={BOX.h} fill="var(--color-panel)" stroke="var(--color-sub)" />;
}
