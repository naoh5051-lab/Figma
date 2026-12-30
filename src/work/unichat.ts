/**
 * Toàn bộ chữ và ảnh của trang case "UniChat". Sửa nội dung ở đây.
 * Nguồn: Figma "Showcase Unichat", frame Behance.
 */
import type { CaseStudy, Shot } from "./types";

const shot = (name: string, alt: string, width: number, height: number): Shot => ({ src: `/images/work/unichat/${name}.webp`, width, height, alt });
/** Màn hình điện thoại, mọi ảnh cùng khung 298×645. */
const phone = (name: string, alt: string) => shot(`phone-${name}`, alt, 298, 645);
/** Màn hình trang quản trị, bề ngang 1000, cao tuỳ màn. */
const admin = (name: string, alt: string, height = 562) => shot(`admin-${name}`, alt, 1000, height);

export const unichat: CaseStudy = {
  heading: { lines: ["UniChat, the online chat platform", "connecting schools with students"] },
  color: "var(--color-brand)",
  meta: { tag: "Project showcase", items: ["2024"] },
  cover: shot("cover", "UniChat logo above the home page of the website in a browser window", 1432, 701),
  showcase: true,

  sections: [
    {
      id: "about",
      title: "About project",
      intro:
        "Welcome to Unichat - the pioneering online chat platform dedicated to admissions and connecting schools with students. The platform started with National Economics University (NEU). Unichat not only helps you find detailed information about training programs, admission requirements, and scholarship opportunities, but also creates a direct communication channel with lecturers, counselors, and alumni.",
      blocks: [{ kind: "images", shots: [shot("about", "A student chatting with a counselor on a desktop computer", 1741, 822)] }],
    },
    {
      id: "color-palette",
      title: "Color palette",
      intro: [
        "**Orange** is a warm, inviting color that can make users feel welcome and enthusiastic about using the platform. This can be particularly important in a chat setting where engagement and positive interaction are key.",
        "**Purple** can inspire students and create a stimulating environment for communication and learning. While still vibrant, purple has a calming effect that can help balance the energy of orange. This combination can create a visually pleasing and emotionally balanced user experience.",
      ],
      blocks: [
        {
          kind: "images",
          shots: [
            shot(
              "colors",
              "Color palette: primary FA943C, secondary 7175F5, info 437BF0, success 2EB553, error FF5151, white, black 3A3C6D and four neutral greys",
              1557,
              609,
            ),
          ],
        },
      ],
    },
    {
      id: "typography",
      title: "Typography",
      intro: [
        "**Open Sans** is known for its clean and modern design, which enhances readability. This is crucial for a chat platform where users need to quickly read and respond to messages. The font's letterforms are designed to be highly legible even at small sizes, making it easy for users to read messages without straining their eyes.",
        "**Open Sans** has a friendly and approachable appearance, which can make the chat environment more welcoming for students and educators.",
      ],
      blocks: [{ kind: "images", max: 720, shots: [shot("typography", "Open Sans type sample in regular and semibold, with the alphabet and numbers", 1280, 931)] }],
    },
    {
      id: "grid-system",
      title: "Grid system",
      blocks: [
        { kind: "images", shots: [shot("grid", "Column grid of the desktop layout next to the mobile layout", 1547, 730)] },
        {
          kind: "cells",
          columns: 2,
          items: [
            { title: "12 columns", text: "Desktop. Margin 200, gutter 32." },
            { title: "4 columns", text: "Mobile. Margin 16, gutter 16." },
          ],
        },
      ],
    },
    {
      id: "home",
      title: "Home",
      blocks: [{ kind: "images", shots: [shot("home", "Home page with school rankings, mission, chat features, partners and news", 1501, 4096)] }],
    },
    {
      id: "chat",
      title: "Chat",
      blocks: [{ kind: "images", shots: [shot("chat", "Chat page with the conversation list, pinned messages and the counselor's profile", 1800, 1013)] }],
    },
    {
      id: "login",
      title: "Login",
      blocks: [{ kind: "images", shots: [shot("login", "Login form over a wall of university photos", 1800, 1013)] }],
    },
    {
      id: "university-detail",
      title: "University detail",
      blocks: [
        {
          kind: "images",
          shots: [shot("university-detail", "University page with training programs, admission score chart, tuition chart, contact details and news", 1600, 3227)],
        },
      ],
    },
    {
      id: "university-list",
      title: "University list",
      blocks: [{ kind: "images", shots: [shot("university-list", "List of universities with filters by area, city, major and training type", 1800, 2153)] }],
    },
    {
      id: "counselor-list",
      title: "Counselor list",
      blocks: [{ kind: "images", shots: [shot("counselor-list", "List of counselors of one university, each with a rating and a chat button", 1800, 1581)] }],
    },
    {
      id: "404-page",
      title: "404 page",
      blocks: [{ kind: "images", shots: [shot("not-found", "404 page with orange numbers standing on the moon", 1800, 1012)] }],
    },
    {
      id: "responsive",
      title: "Responsive",
      blocks: [
        {
          kind: "gallery",
          shots: [
            phone("home", "Home page on mobile"),
            phone("mission", "Goal and mission on the mobile home page"),
            phone("features", "Chat features on the mobile home page"),
            phone("list", "University list on mobile"),
            phone("detail", "University page on mobile"),
            phone("charts", "Admission score and tuition charts on mobile"),
            phone("login", "Login on mobile"),
            phone("signed-up", "Message shown after signing up on mobile"),
          ],
        },
      ],
    },
    {
      id: "admin-dashboard",
      title: "Admin dashboard",
      blocks: [
        {
          kind: "staggered",
          shots: [
            admin("chats", "Conversation list with channels and labels"),
            admin("label", "Dialog to create a conversation label with a color picker"),
            admin("plan", "Account plan limits and payment methods"),
            admin("admission", "Admission methods of a school", 517),
            admin("upgrade", "Dialog comparing the free, VIP and premium plans"),
            admin("profile", "Personal profile form", 1251),
            admin("school", "School profile form with cover image and map", 1316),
            admin("pinned", "Group chat with pinned messages"),
            admin("group", "Group chat settings with the counselor table", 690),
            admin("stats", "Overview statistics with bar, gauge and area charts", 845),
            admin("settings", "General settings for language and message shortcuts"),
            admin("ranking", "Counselor and school rankings", 517),
          ],
        },
      ],
    },
  ],
};
