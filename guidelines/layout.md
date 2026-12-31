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

## Trang bài viết (case study)
Quy định chung cho mọi bài, kể cả bài thêm sau (Hoàn chốt 31/12/2026). Chỉnh một bài là chỉnh ở khuôn chung, không canh riêng cho bài nào.

| Phần | Máy tính (từ 1024) | Điện thoại (dưới 640) |
|---|---|---|
| Thông tin đầu bài | Một hàng: loại bài, thời gian, phút đọc | Không hiện, sau "All projects" là tới tiêu đề luôn |
| Tiêu đề bài | 48 / 58 ở khổ 1440, màn hẹp hơn thì bằng 3,4% bề ngang, mỗi vế một dòng | Bề ngang chữ chia 13,8, một dòng chứa khoảng 25 ký tự, mỗi vế tối đa hai dòng |
| Lề hai bên tiêu đề bài | 28 | 16 |
| Ảnh bìa | Tỉ lệ 1432 × 700, rộng hết khung | Như máy tính |
| Tiêu đề section | Cách đường kẻ trên 96 | Cách đường kẻ trên 80 |
| Đoạn mở đầu section | Cách tiêu đề 24, rộng tối đa 720 | Cách tiêu đề 24, rộng hết khung |
| Nguồn số liệu của một khối (vd Key insight) | Dưới tên khối 8, trong cùng ô, chữ 16 / 24 màu Body | Như máy tính |
| Lề chữ hai bên | 28 | 28 |

Màn từ 640 đến 1023: thông tin một hàng (chỉ hiện từ 768), tiêu đề cỡ 30–35, mỗi vế một dòng (vế dài gần 45 ký tự thì hai dòng), còn lại như điện thoại.

**Viết tiêu đề bài:** đúng hai vế, vế đầu nói làm gì, vế sau nói kết quả hoặc mục đích. Mỗi vế tối đa **45 ký tự** tính cả dấu cách. Dài hơn thì rút câu, không hạ cỡ chữ và không tự thêm chỗ xuống dòng. Trong mỗi vế máy tự chia dòng cho đều, không để rớt một chữ lẻ.

**Thêm bài mới, kiểm tra trước khi báo xong:** xem ở bề ngang 360, 390, 768, 1440, đặt cạnh các bài cũ. Cỡ chữ, vị trí tiêu đề, hàng thông tin (từ 768), lề và ảnh bìa phải trùng nhau.

## Nên / Không nên
- ✅ Căn các hàng cùng loại thẳng nhau giữa các thẻ (tiêu đề, số, "View case").
- ❌ Canh cỡ chữ, lề hay chỗ xuống dòng riêng cho một bài viết.
- ❌ Section dài lê thê; hai section dính liền không có quãng thở; dấu cộng quanh ảnh dự án.

## Prompt cho AI provider
> Blueprint-style layout, thin hairline frames, bordered grid cells, small plus marks at frame corners, generous spacing. Negative: floating cards with heavy shadows, large rounded corners, cramped layout.

## Áp dụng trong code
Khung section: `Section` và `Spacer` trong `src/components/ui.tsx`. Khuôn trang bài viết: `src/work/CasePage.tsx`, bài nào cũng dùng chung file này.
