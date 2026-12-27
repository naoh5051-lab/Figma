# Màu

## Nguồn
- Trang portfolio Hoàn chốt trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122 – chốt ngày 27/12/2026.

## Tóm tắt
Nền gần đen ngả tím, chữ trắng xám, đường kẻ trắng rất mờ. Màu nhấn dùng ít: con số, mốc, viền chuyển màu, chi tiết trong hình.

## Thông số chi tiết
| Vai trò | Mã | Dùng cho |
|---|---|---|
| Nền | `#0E0C15` | Cả trang |
| Nền ô nổi | `#15131D` 82% | Khung hình lớn (How I Work) |
| Nền thẻ giữa | `#252134` 38% | Thẻ Philosophy ở giữa |
| Nền tab đang chọn | `#2E2A41` | Menu |
| Chữ chính | `#ECEBF0` | Tiêu đề, chữ in đậm |
| Chữ đoạn văn | `#CAC6DD` | Mô tả |
| Chữ phụ | `#ADA8C3` | Nhãn, số thứ tự |
| Chữ mờ | `#757185` | Nhãn góc section |
| Đường kẻ | trắng 10% / 12% / 14% | Footer, menu / khung section / đường chia ô |
| Tím | `#AC6AFF` | Nhấn chính, bước 01, HeyJapan |
| Cyan | `#79FFF7` | Bước 02 |
| Vàng | `#FFC876` | Bước 03, Learn Through Video |
| Xanh tím | `#858DFF` | Dự án Viettel Tammi |
| Tím xanh | `#767EE3` | Chữ "LEON" |
| Xanh dương | `#33CEFF` | Thẻ Intent |
| Hồng | `#FF98E2`, `#FF2E7E` | Chỉ nằm trong viền chuyển màu |

- Ánh sáng nền: chỉ ở Hero và How I Work, luôn mờ và nhoè rộng.

## Nên / Không nên
- ✅ Mỗi dự án một màu nhấn, mọi con số trong cùng thẻ dùng chung màu đó.
- ❌ Trắng tinh cho chữ lớn (tương phản gắt) – dùng `#ECEBF0`.
- ❌ Ánh sáng nền chói; tô màu nhấn cho chữ tiêu đề dự án.

## Prompt cho AI provider
> Near-black violet background #0E0C15, off-white #ECEBF0 linework, very faint white grid lines, sparse accents in violet #AC6AFF, cyan #79FFF7 and amber #FFC876, soft low-intensity blurred glow. Negative: pure white background, neon overload, strong bloom, saturated full-bleed color.

## Áp dụng trong code
Biến màu ở đầu `src/index.css` (mục `@theme`).
