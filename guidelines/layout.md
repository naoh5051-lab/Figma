# Bố cục

## Nguồn
- Trang portfolio Hoàn chốt trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122 – chốt ngày 27/12/2026, cập nhật 28/12/2026.

## Tóm tắt
Trang như một bản vẽ kỹ thuật: mọi section nằm trong khung kẻ mảnh, chia ô rõ ràng.

## Thông số chi tiết
- Khổ thiết kế 1440, khung nội dung 1416, lề hai bên 12.
- Mỗi section có viền 1px và dấu cộng 11px ở góc trái, giữa, phải của cạnh trên.
- Nhãn góc: cách khung 12 ngang, 16 dọc, dạng `[831,0] // S1 — PHILOSOPHY`. Đánh số từ sau Hero.
- Quãng thở giữa các section: **160**, chỗ nào cũng bằng nhau.
- Lề chữ trong ô: 28. Lề trên dưới trong thẻ: 30–32.
- Philosophy: 3 cột bằng nhau. How I Work: 2 cột 756 và 660, hình bên trái, chữ bên phải. Projects: lưới 2×2.
- Footer: hàng thông tin cao 216, tên viền nét, rồi dòng bản quyền.
- Ảnh dự án rộng tối đa 432, nằm giữa thẻ, cách mép trên thẻ 48 và cách tiêu đề 40.

## Nên / Không nên
- ✅ Căn các hàng cùng loại thẳng nhau giữa các thẻ (tiêu đề, số, "View case").
- ❌ Section dài lê thê; hai section dính liền không có quãng thở; dấu cộng quanh ảnh dự án.

## Prompt cho AI provider
> Blueprint-style layout, thin hairline frames, bordered grid cells, small plus marks at frame corners, generous spacing. Negative: floating cards with heavy shadows, large rounded corners, cramped layout.

## Áp dụng trong code
Khung section: `Section` và `Spacer` trong `src/components/ui.tsx`.
