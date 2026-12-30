import { useAppear } from "../components/appear";
import { Screen, Spacer } from "../components/ui";
import { Footer } from "../sections/Footer";
import { Header, HeaderSpace } from "../sections/Header";
import { Projects } from "../sections/Projects";

/** Trang Project: tất cả dự án, cùng bố cục với phần Projects ở trang chủ. */
export function ProjectsPage() {
  useAppear();
  return (
    <div className="overflow-x-clip">
      <Header current="Project" />
      <div className="mx-auto max-w-[1440px] px-3">
        <div className="full:pt-3">
          <HeaderSpace />
        </div>
        <main>
          <Projects page />
        </main>
        <Spacer />
        <Screen className="full:h-[calc(100svh-83px)]">
          <Footer />
        </Screen>
      </div>
    </div>
  );
}
