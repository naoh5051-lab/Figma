# Figma → Web workspace (Hoàn)

Repo quản lý các dự án UI/UX: thiết kế trên Figma (qua Figma MCP + Claude) và code build lên web.

## Cấu trúc

```
Figma/
├── CLAUDE.md              # Quy ước làm việc cho Claude
├── projects/              # Mỗi dự án 1 folder
│   ├── _template/         # Copy folder này khi tạo dự án mới
│   │   ├── 01-brief/      # Brief, mục tiêu, link Figma, trạng thái
│   │   ├── 02-research/   # Persona, competitor, user flow, moodboard
│   │   ├── 03-design/     # Link frame Figma, ghi chú, exports/ (PNG, PDF)
│   │   ├── 04-assets/     # Ảnh, icon, logo riêng của dự án
│   │   └── 05-web/        # Source code website build từ thiết kế
│   └── 2026-xx-ten-du-an/
├── design-system/         # Design system dùng chung
│   ├── tokens/            # Màu, typography, spacing (JSON/CSS variables)
│   └── components/        # Ghi chú / mapping component Figma ↔ code
├── shared/
│   ├── assets/            # icons, images, fonts dùng chung
│   └── references/        # Tài liệu, inspiration
└── docs/                  # Hướng dẫn, quy trình
```

## Tạo dự án mới

```bash
cp -R projects/_template projects/2026-12-ten-du-an
```

Hoặc nhờ Claude: *"Tạo dự án mới tên X"*.

Quy ước đặt tên: `YYYY-MM-ten-du-an` (chữ thường, không dấu, nối bằng `-`).
