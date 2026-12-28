import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Frame, Link } from "../components/ui";
import { header } from "../content";

const COLUMNS = 15;
const ROWS = 6;

/** Mỗi ô hiện trễ dần từ trái sang phải (0,22 giây), cộng thêm một chút ngẫu nhiên (tối đa 0,1 giây). */
const randomPixels = () =>
  Array.from({ length: COLUMNS * ROWS }, (_, i) => Math.round(((i % COLUMNS) / (COLUMNS - 1)) * 220 + Math.random() * 100));

/** Nền tab lan ra thành từng ô pixel khi rê chuột, rời chuột thì tan đi cũng từ trái sang phải. */
function PixelFill({ color }: { color: string }) {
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

/** Chữ và mũi tên trượt đi, bản thứ hai trượt vào thế chỗ. Chỉ chạy lúc rê vào, rời chuột thì về chỗ ngay. */
const roll =
  "relative block group-hover:transition-[translate] group-hover:duration-250 group-hover:ease-in-out motion-reduce:transition-none!";

/** Thanh nav nhỏ gọn. Mọi phần cùng co giãn theo một nhịp `morph` nên trông như một khối. */
const COMPACT = {
  after: 24, // cuộn xuống quá chừng này px thì thu gọn, về lại đầu trang thì bung ra
  name: 130, // rê vào logo thì thanh dài thêm chừng này px để hiện tên
};
const morph = "duration-600 ease-[cubic-bezier(.45,0,.1,1)] motion-reduce:transition-none";

/** Đo bề rộng chữ của từng tab để thanh thu gọn ôm vừa khít, font tải xong thì đo lại. */
function useLabelWidths() {
  const nav = useRef<HTMLElement>(null);
  const [widths, setWidths] = useState<number[]>(() => header.tabs.map(() => 0));
  useLayoutEffect(() => {
    const labels = [...nav.current!.querySelectorAll<HTMLElement>("[data-label]")];
    const measure = () => setWidths(labels.map((label) => label.getBoundingClientRect().width));
    const observer = new ResizeObserver(measure);
    labels.forEach((label) => observer.observe(label));
    measure();
    return () => observer.disconnect();
  }, []);
  return [nav, widths] as const;
}

/** --pad là khoảng trống hai bên chữ, điện thoại thì hẹp hơn. */
const tabWidth = (label: number) => `(${label}px + 2 * var(--pad))`;
const navWidth = (labels: number[]) => `calc(${labels.map(tabWidth).join(" + ")} + ${(labels.length - 1) * 4}px)`;

/** Đã cuộn khỏi đầu trang chưa. */
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(scrollY > COMPACT.after);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}

/** Chỗ của header ở đầu trang. Header thật nằm cố định phía trên để còn theo xuống các section dưới. */
export function HeaderSpace() {
  return <div id="top" className="h-[124px] shrink-0 scroll-mt-3 md:h-[68px] full:h-14" />;
}

/** Ở đầu trang là thanh ngang hết khung; cuộn xuống thì thu lại thành thanh nav nhỏ ở giữa mép trên. */
export function Header() {
  const compact = useScrolled();
  const [nav, widths] = useLabelWidths();
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-[1440px] px-3 pt-3">
        <div
          data-compact={compact || undefined}
          className={`group/bar pointer-events-auto relative [--pad:14px] sm:[--pad:20px] mx-auto h-28 w-full border border-transparent transition-[width,height,translate] has-[[data-logo]:focus-visible]:[--open:var(--name)] data-compact:h-[52px] data-compact:w-[calc(var(--nav)+56px+var(--open,0px))] md:h-14 md:data-compact:h-[52px] full:data-compact:translate-y-1 [@media(hover:hover)]:has-[[data-logo]:hover]:[--open:var(--name)] ${morph}`}
          style={{ "--nav": navWidth(widths), "--name": `${COMPACT.name}px` } as CSSProperties}
        >
          {/* Nền sáng hơn trang một chút và bóng đổ, để thanh nav tách khỏi nội dung chạy bên dưới */}
          <span aria-hidden className={`absolute -inset-px bg-panel opacity-0 shadow-[0_6px_20px_rgb(0_0_0/.4)] transition-opacity group-data-compact/bar:opacity-100 ${morph}`} />
          <Frame color="bg-line-soft" />
          <Logo />
          <nav
            ref={nav}
            className={`absolute right-0 bottom-0 flex h-14 w-full gap-0 transition-[width,height,right,bottom,gap] group-data-compact/bar:right-[3px]! group-data-compact/bar:bottom-[3px]! group-data-compact/bar:h-11 group-data-compact/bar:w-(--nav)! group-data-compact/bar:gap-1 md:-right-px md:-bottom-px md:w-[450px] ${morph}`}
          >
            <span aria-hidden className={`absolute inset-x-0 -top-px h-px bg-line-soft transition-opacity group-data-compact/bar:opacity-0 md:hidden ${morph}`} />
            {header.tabs.map((tab, i) => (
              <Tab key={tab.label} {...tab} width={widths[i]} first={i === 0} />
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

/** Chỉ hiện khối logo; rê chuột vào thì ô nở sang phải và tên lộ ra từ trái sang. */
function Logo() {
  return (
    <a
      data-logo
      href="#top"
      className={`absolute top-0 left-0 h-[54px] w-15 overflow-hidden text-title transition-[width,height,top,left] group-data-compact/bar:top-[3px] group-data-compact/bar:left-[3px] group-data-compact/bar:h-11 group-data-compact/bar:w-11 hover:w-[242px] group-data-compact/bar:hover:w-[calc(44px+var(--name))] focus-visible:w-[242px] group-data-compact/bar:focus-visible:w-[calc(44px+var(--name))] ${morph}`}
    >
      <Outline />
      <img
        data-appear="fade"
        src="/images/brand/monogram-header.svg"
        width={40.432}
        height={46.55}
        alt=""
        className={`absolute top-0 left-0 origin-top-left translate-x-[11.78px] translate-y-[3.49px] transition-[translate,scale] group-data-compact/bar:translate-x-[9.87px] group-data-compact/bar:translate-y-[8.03px] group-data-compact/bar:scale-60 ${morph}`}
      />
      <span
        className={`absolute top-0 left-0 origin-top-left translate-x-[63px] translate-y-4 text-[22px]/[22px] font-semibold tracking-[-.022em] whitespace-nowrap uppercase transition-[translate,scale] group-data-compact/bar:translate-x-11 group-data-compact/bar:translate-y-[14.3px] group-data-compact/bar:scale-70 ${morph}`}
      >
        {header.name}
      </span>
    </a>
  );
}

/** Viền riêng của từng ô, chỉ có khi thanh đã thu gọn. */
function Outline() {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 border border-line-soft opacity-0 transition-opacity group-data-compact/bar:opacity-100 ${morph}`}
    />
  );
}

type TabProps = { label: string; href: string; highlight?: boolean; active?: boolean; width: number; first: boolean };

function Tab({ label, href, highlight, active, width, first }: TabProps) {
  const color = highlight
    ? "text-brand group-hover:text-bg group-data-compact/bar:text-bg"
    : active
      ? "bg-tab text-title"
      : "text-body group-hover:text-title";
  /* Dấu ở góc dưới của tab, thu gọn thì không cần */
  const corner = `absolute transition-opacity group-data-compact/bar:opacity-0 ${morph}`;
  return (
    <Link
      href={href}
      data-appear="fade"
      aria-current={active ? "page" : undefined}
      className={`group relative min-w-0 flex-[1_1_0px] text-[11px]/[16.5px] font-semibold tracking-[.03em] uppercase transition-[flex-basis] group-data-compact/bar:basis-(--tab) ${morph}`}
      style={{ "--tab": `calc${tabWidth(width)}` } as CSSProperties}
    >
      <span className={`absolute inset-0 overflow-hidden transition-colors duration-150 group-hover:delay-100 ${color}`}>
        {highlight && (
          <span aria-hidden className={`absolute inset-0 bg-brand opacity-0 transition-opacity group-data-compact/bar:opacity-100 ${morph}`} />
        )}
        <PixelFill color={highlight ? "bg-brand group-data-compact/bar:bg-white/30" : "bg-tab-hover"} />
        <span
          aria-hidden
          className={`absolute inset-y-0 left-0 w-px bg-line-soft transition-opacity group-data-compact/bar:opacity-0 ${first ? "max-md:hidden" : ""} ${morph}`}
        />
        <Outline />
        <span
          data-label
          className={`absolute top-2 left-3 block overflow-hidden whitespace-nowrap transition-[translate] group-data-compact/bar:translate-x-[calc(var(--pad)-12px)] group-data-compact/bar:translate-y-[5.75px] ${morph}`}
        >
          <span className={`${roll} group-hover:-translate-y-[17px]`}>
            {label}
            <span aria-hidden className="absolute top-[17px] left-0">
              {label}
            </span>
          </span>
        </span>
        {active ? (
          <span aria-hidden className={`${corner} bottom-[13px] left-3 size-2 bg-brand`} />
        ) : (
          <span aria-hidden className={`${corner} right-[8.5px] bottom-2 overflow-hidden px-1 text-[12px]/[18px]`}>
            <span className={`${roll} group-hover:translate-x-4`}>
              →
              <span className="absolute top-0 right-4">→</span>
            </span>
          </span>
        )}
      </span>
    </Link>
  );
}
