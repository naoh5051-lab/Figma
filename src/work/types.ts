/** Khuôn chung cho nội dung một trang case. Mỗi phần (section) gồm tiêu đề, đoạn mở và các khối bên dưới. */

export type Shot = { src: string; width: number; height: number; alt: string };

/** Trích dẫn nghiên cứu, hiện nhạt hơn đoạn chính. */
export type Quote = { text: string; link?: { label: string; href: string } };

/** Ghi chú dưới màn hình trước/sau: một đoạn, hoặc danh sách gạch đầu dòng. */
export type Note = { text?: string; list?: string[]; quote?: Quote };
export type Side = { shots: Shot[]; notes: Note[] };

export type ProblemRow = {
  problem: string;
  quote?: Quote;
  consequence: string;
  /** Ý tưởng dùng chung cho mấy hàng thì ghi ở hàng cuối, covers = số hàng nó bao trùm. */
  idea?: { text: string; covers?: number };
};

export type ScreenStep = {
  shot: Shot;
  name: string;
  /** Việc cần làm để sang màn tiếp theo. */
  action?: string;
  /** Khung quanh chỗ cần bấm, tính bằng % của ảnh: trái, trên, phải, dưới. Bỏ trống thì mũi tên đi ra từ mép màn hình. */
  target?: [left: number, top: number, right: number, bottom: number];
};

/** Một chỉ số tăng hoặc giảm, kèm đường biểu diễn (khung 100 × 100, y tính từ trên xuống) hoặc ảnh. */
export type Trend = { name: string; change: string; up: boolean; line?: [x: number, y: number][]; image?: Shot };

export type Block =
  /** Các bước nối nhau bằng một đường kẻ. big: chữ cỡ tiêu đề thẻ. detail: đoạn mô tả bên dưới. */
  | { kind: "steps"; big?: boolean; items: { text: string; detail?: string; color?: string }[] }
  /** Ảnh trên nền panel. Nhiều ảnh thì đứng cạnh nhau. max: bề ngang lớn nhất (px), bỏ trống thì rộng hết cột. */
  | { kind: "images"; max?: number; shots: Shot[] }
  /** Lưới ô chữ, các ý ngang hàng nên không đánh số (số trong ngoặc vuông dành cho section và các bước có thứ tự). source: dòng nguồn số liệu, đứng dưới tên khối. */
  | { kind: "cells"; columns: 2 | 3; label?: string; source?: string; items: { title?: string; text: string }[] }
  /** Hai mũi tên xuống: khối bên dưới được rút ra từ khối bên trên. */
  | { kind: "leads-to" }
  /** Mở đầu một phần nhỏ trong section. */
  | { kind: "part"; step?: string; title: string; text?: string }
  /** Câu kết luận lớn, chữ giữa hai dấu ** mang màu của dự án. */
  | { kind: "statement"; label: string; text: string }
  | { kind: "trends"; items: { title: string; text: string; trends: Trend[] }[] }
  | { kind: "life-cycle"; title: string; alt: string }
  | { kind: "double-diamond"; steps: [string, string, string, string]; alt: string }
  /** Nhiều màn hình đứng cạnh nhau, không có thứ tự. */
  | { kind: "gallery"; shots: Shot[] }
  /** Màn hình máy tính cao thấp khác nhau, xếp so le hai cột: ảnh lẻ bên trái, ảnh chẵn bên phải. */
  | { kind: "staggered"; shots: Shot[] }
  | { kind: "cards"; columns: 2 | 3; items: { image?: Shot; title?: string; text: string }[] }
  | { kind: "shift"; columns: [string, string]; rows: [string, string][] }
  | { kind: "personas"; items: { image: Shot; name: string; type: string; tags: string[]; text: string; facts: { label: string; text: string }[] }[] }
  /** Dãy màn hình nối nhau bằng mũi tên đi ra từ chỗ cần bấm. */
  | { kind: "screens"; items: ScreenStep[] }
  | { kind: "text"; text: string }
  | { kind: "problems"; columns: [string, string, string]; groups: { step: string; rows: ProblemRow[] }[] }
  /** Bao nhiêu trên tổng số sản phẩm làm được điều này. */
  | { kind: "tally"; label: string; total: number; items: { count: number; text: string }[] }
  | { kind: "new-flow"; alt: string }
  | { kind: "compare"; step: string; title: string; pairs: { before: Side; after: Side }[] };

export type CaseSection = {
  id: string;
  /** Tên trong mục lục, bỏ trống thì dùng luôn tiêu đề. */
  nav?: string;
  title: string;
  /** Đoạn mở đầu, nhiều đoạn thì đặt trong ngoặc vuông. */
  intro?: string | string[];
  blocks: Block[];
};

export type CaseStudy = {
  /** Tiêu đề đầu trang: luôn đúng hai vế, mỗi vế tối đa 45 ký tự, cùng cỡ chữ. Chữ giữa hai dấu ** mang màu của dự án. */
  heading: { lines: [string, string] };
  color: string;
  meta: { tag: string; items: string[] };
  /** Ảnh bìa, tỉ lệ 1432 × 700. */
  cover: Shot;
  /** Bài trưng bày: chữ và ảnh trong một mục đứng liền nhau, chỉ kẻ đường chia giữa các mục. */
  showcase?: boolean;
  sections: CaseSection[];
};
