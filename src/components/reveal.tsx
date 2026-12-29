import { useRef, useState } from "react";
import { reducedMotion, useSeen } from "./appear";

/** Dòng sau trồi lên chậm hơn dòng trước bấy nhiêu giây, đo từ video mẫu. Mỗi dòng chạy 0,8 giây, xem `reveal-rise` trong index.css. */
const LINE_GAP = 0.1;

type Run = { text: string; marked: boolean };

/** Tách "a **clear** b" thành các mẩu thường và mẩu nhấn. */
const parse = (text: string): Run[] =>
  text
    .split("**")
    .map((part, i) => ({ text: part, marked: i % 2 === 1 }))
    .filter((run) => run.text);

/** Chữ có phần nhấn, dùng trong khung đã có chuyển động riêng. */
export const Marked = ({ children }: { children: string }) =>
  parse(children).map(({ text, marked }, i) =>
    marked ? (
      <strong key={i} className="font-semibold">
        {text}
      </strong>
    ) : (
      text
    ),
  );

/** Xem trình duyệt đang ngắt dòng ở đâu, để mỗi dòng chuyển động riêng mà chữ không nhảy chỗ. */
function measureLines(el: HTMLElement, runs: Run[]): Run[][] {
  const lines: Run[][] = [[]];
  const range = document.createRange();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let left = -Infinity;
  for (const { text, marked } of runs) {
    const node = walker.nextNode();
    if (!node) break;
    let run: Run | undefined;
    for (let i = 0; i < text.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const box = range.getClientRects()[0];
      if (box && box.width > 0) {
        if (box.left < left) {
          lines.push([]);
          run = undefined;
        }
        left = box.left;
      }
      if (!run) {
        run = { text: "", marked };
        lines[lines.length - 1].push(run);
      }
      run.text += text[i];
    }
  }
  return lines;
}

/**
 * Chữ đứng riêng xuất hiện khi cuộn tới: cả dòng cùng trồi lên từ dưới mép dòng.
 * Chữ nằm trong nút hoặc khung thì không dùng cái này, để cả khối hiện cùng nhau (data-appear).
 * Phần nằm giữa hai dấu ** được nhấn bằng class `mark`.
 */
export function Reveal({ children, mark = "font-semibold" }: { children: string; mark?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"wait" | "done" | { lines: Run[][]; delay: number }>(reducedMotion ? "done" : "wait");
  const runs = parse(children);

  useSeen(ref, (delay) => ref.current && setState({ lines: measureLines(ref.current, runs), delay }));

  const render = (line: Run[]) =>
    line.map(({ text, marked }, i) =>
      marked ? (
        <strong key={i} className={mark}>
          {text}
        </strong>
      ) : (
        text
      ),
    );

  if (typeof state === "string") {
    return (
      <span ref={ref} style={state === "wait" ? { opacity: 0 } : undefined}>
        {render(runs)}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      onAnimationEnd={(e) => {
        const running = e.currentTarget.getAnimations({ subtree: true }).some((a) => a.playState !== "finished");
        if (!running) setState("done");
      }}
    >
      {state.lines.map((line, i) => (
        <span key={i} className="reveal-line">
          <span className="reveal-rise" style={{ animationDelay: `${state.delay + i * LINE_GAP}s` }}>
            {render(line)}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Tên lớn dạng hình ở cuối trang, xuất hiện cùng kiểu với chữ. */
export function RevealName({ src, width, height }: { src: string; width: number; height: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [delay, setDelay] = useState<number | "wait" | "done">(reducedMotion ? "done" : "wait");
  useSeen(ref, setDelay);
  const running = typeof delay === "number";
  return (
    // Chữ chỉ chiếm khoảng giữa hình (34,4% – 65,6% chiều cao), nên khung cắt cũng nằm ở đó
    <span
      ref={ref}
      className={`absolute inset-0 block ${running ? "[--rise:32%] [clip-path:inset(34.4%_0)]" : ""}`}
      style={delay === "wait" ? { opacity: 0 } : undefined}
      onAnimationEnd={() => setDelay("done")}
    >
      <img
        src={src}
        width={width}
        height={height}
        alt=""
        className={`line-art h-auto w-full ${running ? "reveal-rise" : ""}`}
        style={running ? { animationDelay: `${delay}s`, animationDuration: "1.2s" } : undefined}
      />
    </span>
  );
}
