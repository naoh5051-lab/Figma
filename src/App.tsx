import { useAppear } from "./components/appear";
import { useStartAtHash } from "./components/hash";
import { Screen, Spacer } from "./components/ui";
import { Footer } from "./sections/Footer";
import { Header, HeaderSpace } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { HowIWork } from "./sections/HowIWork";
import { Philosophy } from "./sections/Philosophy";
import { Projects } from "./sections/Projects";

export function App() {
  useAppear();
  useStartAtHash();
  return (
    <div className="overflow-x-clip">
      <Header current="Home" />
      <div className="mx-auto max-w-[1440px] px-3">
        {/* Thấp hơn màn hình 12px để lúc mở trang thấy được cạnh dưới của Hero */}
        <Screen className="full:h-[calc(100svh-12px)] full:pt-3">
          <HeaderSpace />
          <Hero />
        </Screen>
        <Spacer />
        <Philosophy />
        <Spacer />
        <HowIWork />
        <Spacer />
        <Projects />
        <Spacer />
        {/* Thấp hơn màn hình 83px: cuộn hết trang vẫn thấy một phần ô trống phía trên, vừa chỗ cho thanh nav */}
        <Screen className="full:h-[calc(100svh-83px)]">
          <Footer />
        </Screen>
      </div>
    </div>
  );
}
