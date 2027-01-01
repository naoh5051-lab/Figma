/**
 * Toàn bộ chữ và đường dẫn trên trang. Sửa nội dung ở đây.
 * - Chữ muốn in đậm: đặt giữa hai dấu sao, vd "a **clear reason**".
 * - href để trống ("") = chưa có đường dẫn, bấm vào thì tới trang "đang phát triển" (notFound ở cuối file).
 * - href bắt đầu bằng "/#" = một phần của trang chủ, "#" = một phần của trang đang mở.
 * Nội dung các trang case nằm trong src/work/.
 */

/** Chỉ hiện để chép, không tự mở ứng dụng mail hay gọi. Dùng ở chân trang và popup Contact. */
const email = "hoan15051998@gmail.com";
const phone = "+84 964 979 075";

export const links = {
  notReady: "/404.html", // nơi mọi nút chưa có đường dẫn dẫn tới
  projectPage: "/projects/", // trang Project riêng: tab Project trên thanh menu, nút View more projects, link All projects ở trang case
  downloadCv: "/Resume.pdf", // file nằm trong public/. Đổi CV thì chép đè file mới, giữ nguyên tên
  linkedin: "https://www.linkedin.com/in/ho%C3%A0n-nguy%E1%BB%85n-ph%C6%B0%C6%A1ng-5256aa234/",
  behance: "https://www.behance.net/naoh1505",
};

export const header = {
  name: "Hoan Nguyen",
  /** highlight: nút nổi bật, bấm thì mở popup Contact (nội dung ở `contact` bên dưới) chứ không sang trang khác. */
  tabs: [
    { label: "Home", href: "/#top" },
    { label: "Project", href: links.projectPage },
    { label: "Contact me", highlight: true },
  ] as { label: string; href?: string; highlight?: boolean }[],
  menu: "Menu", // ba tên này chỉ máy đọc màn hình đọc: ngăn kéo menu, nút ☰ và nút ✕ trên điện thoại
  openMenu: "Open menu",
  closeMenu: "Close menu",
  backToTop: "Back to top", // tên của nút ↑ ở góc dưới bên phải, chỉ máy đọc màn hình đọc
};

export const hero = {
  name: "HOAN NGUYEN",
  nickname: "LEON",
  prompts: ["UX Research", "UX Design", "Design System", "UI Design"], // chữ trong ô loading trước ngực nhân vật, lần lượt gõ ra rồi xoá đi
  intro:
    "I'm a Product Designer with 4 years of experience, working across web platforms, mobile apps and complex CMS/ERP systems. Some of my work is for consumers, and some is for internal teams handling heavy data every day.",
  cta: { label: "Download CV", href: links.downloadCv },
  facts: [
    { label: "Role", value: "Product Designer" },
    { label: "Experience", value: "4 yrs" },
    { label: "Location", value: "Hanoi, VN" },
  ],
};

/** Popup mở ra khi bấm Contact me. Dòng có href thì cuối dòng là nút đi tới đó, không có thì là nút chép. */
export const contact = {
  name: "Contact", // tên này và `close` chỉ máy đọc màn hình đọc
  label: "// CONTACT",
  title: "LET'S",
  accent: "TALK", // phần màu brand
  rows: [
    { label: "Email", value: email },
    { label: "Phone", value: phone },
    { label: "LinkedIn", value: "Hoan Nguyen Phuong", href: links.linkedin },
  ] as { label: string; value: string; href?: string }[],
  visit: "Visit",
  cta: hero.cta,
  close: "Close",
};

/** Chữ trên nút chép. */
export const copy = { label: "Copy", done: "Copied" };

/** Toast hiện ra sau khi bấm Download CV. */
export const download = { done: "CV downloaded", failed: "Download failed. Please try again" };

export const philosophy = {
  label: "[831,0] // S1 — PHILOSOPHY",
  title: "MY PHILOSOPHY",
  cards: [
    {
      tag: "INTENT",
      no: "[01]",
      title: "Decisions with intent",
      text: "Every design choice needs **a clear reason**. I put users first while balancing business goals and technical limits to build **results that scale**.",
      image: { src: "/images/philosophy/intent.svg#icon/intent", color: "/images/philosophy/intent-color.svg", width: 229.624, height: 174.8 },
      color: "var(--color-blue)",
      fade: "var(--color-brand)",
    },
    {
      tag: "ROOT",
      no: "[02]",
      title: "Root before surface",
      text: "I start from the **root cause**, not the interface. A good design fixes the **real problem** underneath, not just how things look on screen.",
      image: { src: "/images/philosophy/root.svg#icon/root", color: "/images/philosophy/root-color.svg", width: 229.624, height: 196.36 },
      color: "var(--color-cyan)",
      fade: "var(--color-pink)",
    },
    {
      tag: "EVOLVING",
      no: "[03]",
      title: "Always evolving",
      text: "I stay open and **keep learning**. I keep sharpening my process and mindset to find the **smartest way** to reach the goal.",
      image: { src: "/images/philosophy/evolving.svg#icon/evolving", color: "/images/philosophy/evolving-color.svg", width: 229.624, height: 196.36 },
      color: "var(--color-yellow)",
      fade: "#ff2e7e",
    },
  ],
};

export const howIWork = {
  label: "[831,0] // S2 — HOW I WORK",
  title: "HOW I WORK",
  steps: [
    {
      no: "[01]",
      title: "Dig into the root",
      text: "Go beyond the surface with **data** and **user insights** to find what’s really causing the problem.",
      color: "var(--color-brand)",
    },
    {
      no: "[02]",
      title: "Design the solution",
      text: "Turn insights into **clear solutions** and **refined designs** that are ready to build.",
      color: "var(--color-cyan)",
    },
    {
      no: "[03]",
      title: "Measure the impact",
      text: "Track **key metrics** after launch to prove what works and **keep improving**.",
      color: "var(--color-yellow)",
    },
  ],
};

export type Project = {
  title: string;
  image?: string; // bỏ trống = chưa có ảnh, dùng defaultImage
  color: string;
  metrics: { value: string; label: string }[];
  href: string;
};

export const projects = {
  label: "[2303,0] // S3 — PROJECTS",
  pageLabel: "[68,0] // PROJECTS", // nhãn góc ở trang Project riêng
  title: "PROJECTS",
  more: { label: "View more projects", href: links.projectPage },
  caseLabel: "VIEW CASE",
  defaultImage: "/images/projects/default.svg", // hộp dấu "?" cho dự án chưa có ảnh
  /** 4 dự án chủ đạo, có ở cả trang chủ và trang Project. */
  items: [
    {
      title: "Turning strong acquisition into lasting retention for HeyJapan",
      image: "/images/projects/heyjapan.webp",
      color: "var(--color-brand)",
      metrics: [
        { value: "+7.32%", label: "D1 RETENTION" },
        { value: "+27%", label: "%CR" },
      ],
      href: "/work/heyjapan/",
    },
    {
      title: "Designing the experience for the Viettel ZTE smart speaker",
      color: "var(--color-cyan)",
      metrics: [],
      href: "",
    },
    {
      title: "Optimizing “Learn Through Video” to cut feature drop-off",
      image: "/images/projects/learn-through-video.webp",
      color: "var(--color-yellow)",
      metrics: [
        { value: "64.85% → 31.53%", label: "TOP-FUNNEL DROP-OFF" },
        { value: "+15%", label: "FEATURE ADOPTION" },
      ],
      href: "/work/learn-through-video/",
    },
    {
      title: "Structuring the workspace and refreshing the design system for Viettel Tammi",
      color: "var(--color-cyan)",
      metrics: [{ value: "3X", label: "DESIGN SPEED" }],
      href: "",
    },
  ] satisfies Project[],
  /** Các dự án chỉ có ở trang Project, đứng sau 4 dự án chủ đạo. */
  others: [
    {
      title: "UniChat, the online chat platform connecting schools with students",
      image: "/images/projects/unichat.webp",
      color: "var(--color-brand)",
      metrics: [],
      href: "/work/unichat/",
    },
  ] satisfies Project[],
};

export const footer = {
  tagline: "Product designer building clear, measurable experiences",
  columns: [
    {
      title: "Site index",
      items: [
        { label: "Intro", href: "/#top" },
        { label: "Philosophy", href: "/#philosophy" },
        { label: "How I work", href: "/#how-i-work" },
        { label: "Projects", href: "/#projects" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: email, copy: "email" }, // copy: không phải link, cuối dòng có nút chép
        { label: phone, copy: "phone" },
      ],
    },
    {
      title: "Social",
      items: [
        { label: "LinkedIn", href: links.linkedin },
        { label: "Behance", href: links.behance },
      ],
    },
  ] as { title: string; items: { label: string; href?: string; copy?: string }[] }[],
  copyright: "©2026 Hoan Nguyen Phuong. All rights reserved.",
  backToTop: "Back to top", // mũi tên ↑ nằm ở Footer.tsx
};

/** Trang "đang phát triển", hiện khi bấm vào nút chưa có đường dẫn. */
export const notFound = {
  title: "This page is under development",
  text: "Come back later, bestie",
  cta: { label: "Back to home", href: "/#top" },
};
