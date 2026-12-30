import { useAppear } from "../components/appear";
import { Head } from "../components/head";
import { Reveal } from "../components/reveal";
import { Button, Line, Screen, Section } from "../components/ui";
import { notFound } from "../content";
import { Header, HeaderSpace } from "../sections/Header";

/** Trang "đang phát triển": mọi nút chưa có đường dẫn đều dẫn về đây, xem `Link` trong components/ui.tsx. */
export function NotFound() {
  useAppear();
  return (
    <div className="overflow-x-clip">
      <Header noFooter />
      <main className="mx-auto max-w-[1440px] px-3">
        <Screen className="full:h-[calc(100svh-12px)] full:pt-3">
          <HeaderSpace />
          <Section id="not-found">
            <Scene />
            {/* Sora thiếu dấu tiếng Việt nên phần chữ ở đây dùng font-vi */}
            <div className="relative grid border-t border-transparent font-vi lg:min-h-40 lg:grid-cols-[1062fr_354fr]">
              <Line dir="x" className="inset-x-0 -top-px bg-line-strong" />
              <div className="flex flex-col justify-center gap-2.5 px-[27px] pt-7 pb-6 lg:py-5">
                <h1 className="text-[clamp(24px,7.2vw,40px)]/[1.25] font-semibold tracking-[-.025em] text-balance">
                  <Reveal>{notFound.title}</Reveal>
                </h1>
                <p className="text-[16px]/[24px] text-body">
                  <Reveal>{notFound.text}</Reveal>
                </p>
              </div>
              <div className="relative flex items-center px-[27px] pb-8 lg:justify-center lg:pb-0">
                <Line dir="y" className="inset-y-0 left-0 bg-line-strong max-lg:hidden" />
                <Button href={notFound.cta.href} width={215}>
                  {notFound.cta.label}
                </Button>
              </div>
            </div>
          </Section>
        </Screen>
      </main>
    </div>
  );
}

/**
 * Leon đứng sau rào chắn. Sàn, bóng và rào vẽ sẵn theo đúng góc nhìn ngang tầm mắt của ảnh Leon, nên ba hình phải giữ nguyên vị trí với nhau.
 * Vẽ theo khung gốc 1416×660, luôn canh giữa. Vừa một màn hình thì phóng theo chiều cao, tối đa 1,1 lần.
 */
function Scene() {
  return (
    <div
      aria-hidden
      className="relative h-[409px] overflow-hidden sm:h-[594px] full:h-auto full:min-h-0 full:flex-1 full:[container-type:size]"
    >
      <div className="absolute top-1/2 left-1/2 h-[660px] w-[1416px] -translate-1/2 scale-90 max-sm:scale-62 full:[scale:min(1.1,tan(atan2(100cqh,660px)))]">
        <img data-appear="fade" src="/images/not-found/floor.svg" width={1416} height={760} alt="" className="absolute top-0 left-0" />
        <div data-appear="rise" className="absolute inset-0">
          <img src="/images/not-found/shadow.svg" width={1416} height={760} alt="" className="absolute top-0 left-0" />
          <div className="absolute top-[86.48px] left-[596.56px] h-[792.66px] w-[405.6px] origin-top-left scale-56">
            <img src="/images/hero/01-body.png" alt="" className="absolute inset-0 size-full object-cover" />
            <Head />
          </div>
          <img src="/images/not-found/barrier.svg" width={1416} height={760} alt="" className="absolute top-0 left-0" />
        </div>
      </div>
    </div>
  );
}
