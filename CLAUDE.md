# CLAUDE.md

Người dùng: Hoàn – UI/UX designer. Giao tiếp bằng tiếng Việt. Ưu tiên giải thích theo góc nhìn designer, tránh thuật ngữ dev không cần thiết.

## Mục đích repo
Thiết kế UI trên Figma (qua Figma MCP) và chuyển thiết kế thành website.

## Cấu trúc
- `projects/<YYYY-MM-ten-du-an>/` – mỗi dự án copy từ `projects/_template/`
  - `01-brief/README.md` luôn chứa link Figma file + trạng thái → đọc file này trước khi làm việc với dự án.
  - `05-web/` – code web của dự án.
- `design-system/` – tokens & component dùng chung giữa các dự án.
- `shared/` – assets và references dùng chung.

## Quy trình & skill cần dùng
| Việc | Skill |
|---|---|
| Tạo file Figma mới | `figma:figma-create-new-file` |
| Vẽ / sửa bất kỳ thứ gì trong Figma | `figma:figma-use` (bắt buộc trước `use_figma`) |
| Dựng màn hình / landing page trong Figma | `figma:figma-generate-design` + `figma-use` |
| Dựng design system (variables, components) | `figma:figma-generate-library` + `figma-use` |
| Figma → code web | `figma:figma-design-to-code` (bắt buộc trước `get_design_context`) |
| Animation từ Figma | `figma:figma-implement-motion` |
| Map component Figma ↔ code | `figma:figma-code-connect` |
| Diagram / user flow trên FigJam | `figma:figma-generate-diagram` |
| Tránh UI "AI generic" | `ai-design-studio:ai-design-studio` |
| Review UX | `ux-heuristics:ux-heuristics` |

## Quy ước code web (mặc định, trừ khi dự án nói khác)
- Vite + React + TypeScript + Tailwind CSS.
- Design tokens lấy từ Figma variables → `design-system/tokens/` → CSS variables / Tailwind theme.
- Deploy: Vercel hoặc GitHub Pages.
