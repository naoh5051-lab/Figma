// LIGHT MODE – đang tắt, trang chỉ dùng bản tối. Cả file này là công tắc sáng / tối.
// Muốn bật lại: tìm chữ "LIGHT MODE" trong toàn dự án rồi mở chú thích ở từng chỗ.

// import { useEffect, useState, type ReactNode } from "react";
//
// /*
//  * Bản sáng / tối. Mặc định là tối; bản sáng bật khi thẻ <html> có data-theme="light".
//  * Màu của từng bản nằm ở đầu index.css. Lựa chọn được nhớ trong trình duyệt, dùng chung cho mọi trang.
//  * Đoạn script ngắn trong <head> của từng file HTML đọc lại lựa chọn này trước khi trang hiện, để không nháy màu.
//  */
// const KEY = "theme";
// const root = document.documentElement;
//
// export const isLight = () => root.dataset.theme === "light";
//
// /** Đổi cả trang cùng một lúc: tạm tắt hiệu ứng chuyển màu riêng của từng phần, nếu không mỗi chỗ đổi một nhịp. */
// function show(light: boolean) {
//   if (light === isLight()) return;
//   root.dataset.switching = "";
//   if (light) root.dataset.theme = "light";
//   else delete root.dataset.theme;
//   root.getBoundingClientRect(); // buộc trình duyệt nhận màu mới trước khi bật lại hiệu ứng
//   delete root.dataset.switching;
// }
//
// function save(light: boolean) {
//   try {
//     localStorage.setItem(KEY, light ? "light" : "dark");
//   } catch {
//     // Trình duyệt chặn lưu: vẫn đổi được, chỉ không nhớ cho lần sau
//   }
// }
//
// /** Theo lựa chọn mới nhất, khi vừa đổi ở tab khác hoặc bấm Back về trang cũ. */
// function followSaved() {
//   try {
//     show(localStorage.getItem(KEY) === "light");
//   } catch {
//     // Không đọc được thì giữ nguyên bản đang hiện
//   }
// }
//
// /** Công tắc hai ô ở cuối footer: mặt trời là bản sáng, mặt trăng là bản tối, ô đang chọn có nền. */
// export function ThemeSwitch() {
//   const [light, setLight] = useState(isLight);
//
//   useEffect(() => {
//     const sync = () => {
//       followSaved();
//       setLight(isLight());
//     };
//     window.addEventListener("pageshow", sync);
//     window.addEventListener("storage", sync);
//     return () => {
//       window.removeEventListener("pageshow", sync);
//       window.removeEventListener("storage", sync);
//     };
//   }, []);
//
//   const choose = (next: boolean) => () => {
//     show(next);
//     save(next);
//     setLight(next);
//   };
//
//   return (
//     // Lề âm để dòng cuối footer không cao thêm
//     <div role="group" aria-label="Color theme" data-appear="fade" className="-my-[7px] flex border border-line-soft">
//       <Cell label="Light mode" active={light} onClick={choose(true)}>
//         <circle cx="7" cy="7" r="2.6" />
//         <path d="M7 .5v1.75M7 11.75v1.75M.5 7h1.75M11.75 7h1.75M2.4 2.4l1.24 1.24M10.36 10.36l1.24 1.24M2.4 11.6l1.24-1.24M10.36 3.64l1.24-1.24" />
//       </Cell>
//       <Cell label="Dark mode" active={!light} onClick={choose(false)}>
//         <path d="M12.2 8.6A5.6 5.6 0 0 1 5.4 1.8a5.6 5.6 0 1 0 6.8 6.8Z" strokeLinejoin="round" />
//       </Cell>
//     </div>
//   );
// }
//
// type CellProps = { label: string; active: boolean; onClick: () => void; children: ReactNode };
//
// /** Vùng bấm cao 44px, rộng hơn ô nhìn thấy, cho dễ bấm trên điện thoại. */
// function Cell({ label, active, onClick, children }: CellProps) {
//   return (
//     <button
//       type="button"
//       aria-label={label}
//       aria-pressed={active}
//       onClick={onClick}
//       className={`relative flex h-7 w-9 items-center justify-center after:absolute after:inset-x-0 after:-inset-y-2 ${active ? "bg-tab text-title" : "text-body hover:text-title"}`}
//     >
//       <svg aria-hidden width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth={1.25}>
//         {children}
//       </svg>
//     </button>
//   );
// }
