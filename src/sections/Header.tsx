import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Frame, Link, press, roll } from "../components/ui";
import { header } from "../content";
import { Drawer, MenuButton, useDrawer } from "./MobileMenu";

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

/** Cuộn xuống quá chừng này px thì thu gọn, về lại đầu trang thì bung ra. */
const COMPACT_AFTER = 24;
/** Mọi phần của thanh nav cùng co giãn theo một nhịp này nên trông như một khối. */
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

/** --pad là khoảng trống hai bên chữ. */
const tabWidth = (label: number) => `(${label}px + 2 * var(--pad))`;
const navWidth = (labels: number[]) => `calc(${labels.map(tabWidth).join(" + ")} + ${(labels.length - 1) * 4}px)`;

/** Đã cuộn khỏi đầu trang chưa. */
function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(scrollY > COMPACT_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}

/** Chỗ của header ở đầu trang. Header thật nằm cố định phía trên để còn theo xuống các section dưới. */
export function HeaderSpace() {
  return <div id="top" className="h-[68px] shrink-0 scroll-mt-3 full:h-14" />;
}

/** Ở đầu trang là thanh ngang hết khung; cuộn xuống thì thu lại thành thanh nav nhỏ ở giữa mép trên. Điện thoại chỉ có logo và nút ☰, cuộn xuống vẫn ngang hết khung. current: tên tab của trang đang mở. */
export function Header({ current }: { current?: string }) {
  const compact = useScrolled();
  const [nav, widths] = useLabelWidths();
  const drawer = useDrawer();
  return (
    <>
      {/* Điện thoại: bóng đổ nằm riêng một lớp, thấp hơn mục lục của trang case, để hai thanh dính liền thành một khối */}
      <span aria-hidden data-cover className={`pointer-events-none fixed inset-x-3 top-3 z-30 h-[52px] shadow-[0_6px_20px_rgb(0_0_0/.4)] light:shadow-[0_6px_20px_rgb(0_0_0/.12)] transition-opacity md:hidden ${compact ? "" : "opacity-0"} ${morph}`} />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        {/* Dải nền che hết bề ngang phía sau menu: mới cuộn một chút thì viền khung và chữ bên dưới không lộ ra giữa các tab. Thu gọn thì tan đi */}
        <span aria-hidden data-cover className={`absolute inset-0 bg-bg transition-opacity ${compact ? "opacity-0" : ""} ${morph}`} />
        <div className="mx-auto max-w-[1440px] px-3 pt-3">
          <div
            data-compact={compact || undefined}
            className={`group/bar pointer-events-auto relative [--pad:20px] mx-auto h-14 w-full border border-transparent transition-[width,height,translate] data-compact:h-[52px] md:data-compact:w-[calc(var(--nav)+56px)] full:data-compact:translate-y-1 ${morph}`}
            style={{ "--nav": navWidth(widths) } as CSSProperties}
          >
            {/* Nền luôn đặc để nội dung chạy bên dưới không lọt qua. Thu gọn thì sáng hơn trang một chút và có bóng đổ, để thanh nav tách khỏi nội dung */}
            <span
              aria-hidden
              data-cover
              className={`absolute -inset-px bg-bg transition-[background-color,box-shadow] group-data-compact/bar:bg-panel md:group-data-compact/bar:shadow-[0_6px_20px_rgb(0_0_0/.4)] md:light:group-data-compact/bar:shadow-[0_6px_20px_rgb(0_0_0/.12)] ${morph}`}
            />
            <Frame color="bg-line-soft" />
            <Logo />
            <nav
              ref={nav}
              className={`absolute -right-px -bottom-px flex h-14 w-[450px] gap-0 transition-[width,height,right,bottom,gap] group-data-compact/bar:right-[3px] group-data-compact/bar:bottom-[3px] group-data-compact/bar:h-11 group-data-compact/bar:w-(--nav) group-data-compact/bar:gap-1 max-md:hidden ${morph}`}
            >
              {header.tabs.map((tab, i) => (
                <Tab key={tab.label} {...tab} active={tab.label === current} width={widths[i]} />
              ))}
            </nav>
            <MenuButton onClick={drawer.show} />
          </div>
        </div>
      </header>
      <Drawer drawer={drawer} current={current} />
      <ToTop />
    </>
  );
}

/** Còn cách cuối trang chừng này px thì nút ↑ ẩn đi, vì chân trang đã có sẵn "Back to top". */
const NEAR_END = 72;

/** Đã cuộn quá một màn hình và chưa tới cuối trang. */
function useFarFromTop() {
  const [far, setFar] = useState(false);
  useEffect(() => {
    const update = () => setFar(scrollY > innerHeight && document.documentElement.scrollHeight - innerHeight - scrollY > NEAR_END);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return far;
}

/**
 * Nút ↑ ở góc dưới bên phải màn hình. Nằm ở lề ngoài khung nội dung 1416: lề rộng thì cách mép 12px,
 * lề hẹp thì sát dần vào mép màn hình, để không đè lên chữ và ảnh.
 */
function ToTop() {
  const far = useFarFromTop();
  return (
    <div
      className={`fixed right-[clamp(0px,calc((100%-1416px)/4-20px),12px)] bottom-3 z-30 transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none ${far ? "" : "invisible translate-y-4 opacity-0"}`}
    >
      <a
        href="#top"
        aria-label={header.backToTop}
        className={`group relative grid size-10 place-items-center border border-line-soft bg-raised text-title shadow-[0_6px_20px_rgb(0_0_0/.4)] active:scale-94 light:shadow-[0_6px_20px_rgb(0_0_0/.12)] ${press}`}
      >
        <PixelFill color="bg-tab-hover" />
        <span aria-hidden className="relative overflow-hidden text-[16px]/[18px] font-semibold">
          <span className={`${roll} group-hover:-translate-y-[18px]`}>
            ↑<span className="absolute top-[18px] left-0">↑</span>
          </span>
        </span>
      </a>
    </div>
  );
}

/** Chỉ hiện khối logo. Ở đầu trang, rê chuột vào thì ô nở sang phải và tên lộ ra từ trái sang; thanh thu gọn thì không hiện tên. */
function Logo() {
  return (
    <a
      href="/#top"
      className={`absolute top-0 left-0 h-[54px] w-[51px] overflow-hidden text-title transition-[width,height,top,left] group-data-compact/bar:top-[3px] group-data-compact/bar:left-[3px] group-data-compact/bar:h-11 group-data-compact/bar:w-11 hover:w-[233px] group-data-compact/bar:hover:w-11 focus-visible:w-[233px] group-data-compact/bar:focus-visible:w-11 ${morph}`}
    >
      <Outline />
      <img
        data-appear="fade"
        src="/images/brand/monogram-header.svg"
        width={31.27}
        height={36}
        alt=""
        className={`line-art absolute top-0 left-0 origin-top-left translate-x-[11.78px] translate-y-[9px] transition-[translate,scale] group-data-compact/bar:translate-x-[9.87px] group-data-compact/bar:translate-y-[8.03px] group-data-compact/bar:scale-[.776] ${morph}`}
      />
      <span className="absolute top-4 left-[54px] text-[22px]/[22px] font-semibold tracking-[-.022em] whitespace-nowrap uppercase">{header.name}</span>
    </a>
  );
}

/** Viền riêng của từng ô, chỉ có khi thanh đã thu gọn. Điện thoại thì không có. */
function Outline() {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 border border-line-soft opacity-0 transition-opacity group-data-compact/bar:opacity-100 max-md:hidden ${morph}`}
    />
  );
}

type TabProps = { label: string; href: string; highlight?: boolean; active?: boolean; width: number };

function Tab({ label, href, highlight, active, width }: TabProps) {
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
        <PixelFill color={highlight ? "bg-brand group-data-compact/bar:bg-white/30 light:group-data-compact/bar:bg-black/20" : "bg-tab-hover"} />
        <span
          aria-hidden
          className={`absolute inset-y-0 left-0 w-px bg-line-soft transition-opacity group-data-compact/bar:opacity-0 ${morph}`}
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
