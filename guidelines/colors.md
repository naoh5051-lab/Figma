# Màu

## Nguồn
- Trang portfolio trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122
- Hoàn chốt lại ngày 28/12/2026: cả trang chỉ có một màu tím là màu brand, lấy theo chữ "LEON".

## Tóm tắt
Nền tối dịu ngả tím, chữ xám sáng ba bậc, đường kẻ rất mờ. Một màu brand `#767EE3`, thêm vài màu phụ chỉ dùng để phân biệt.

## Thông số chi tiết

### Brand
| Vai trò | Mã | Dùng cho |
|---|---|---|
| **Brand** | `#767EE3` | "LEON", Contact me, ô vuông ở tab đang chọn, bước 01, số của HeyJapan, chi tiết nhấn trong hình dự án, con trỏ |
| Brand vừa | `#585EA9` | Mặt trái của khối isometric |
| Brand đậm | `#3E4277` | Mặt phải của khối isometric |

Chữ đặt trên nền brand luôn là chữ tối `#181620` (tương phản 5,0). Chữ sáng trên nền brand chỉ đạt 2,6, không đủ đọc.

### Chữ: đúng ba bậc
| Bậc | Mã | Dùng cho |
|---|---|---|
| Title | `#E7E6EA` | Tiêu đề, nút, tab đang chọn, logo ở header |
| Body | `#A1A0A3` | Đoạn văn (kể cả chữ in đậm bên trong), link, tab, logo ở footer |
| Sub | `#8C8C8F` | Nhãn nhỏ, số thứ tự, chú thích |

### Nền và đường kẻ
| Vai trò | Mã | Dùng cho |
|---|---|---|
| Nền | `#181620` | Cả trang |
| Nền nổi | `#1F1D29` | Thanh nav thu gọn, mặt trên của khối chưa nhấn |
| Nền thẻ khi rê chuột | `#221F2D` | Thẻ Philosophy, thẻ dự án |
| Tab đang chọn / khi rê chuột | `#38344C` / `#494465` | Menu |
| Đường kẻ | trắng 10% / 12% / 14% | Menu, footer / khung section / đường chia ô |
| Viền khối | `#9C9B9E` | Nét khối trong hình How I Work |

### Màu phụ
| Màu | Mã | Chỉ dùng cho |
|---|---|---|
| Teal (cyan) | `#79FFF7` (vừa `#5BBBB8`, đậm `#418281`) | Bước 02, thẻ Root, số của Viettel Tammi |
| Vàng | `#FFC876` (vừa `#BC935B`, đậm `#826644`) | Bước 03, thẻ Evolving, số của Learn Through Video |
| Xanh dương | `#33CEFF` | Thẻ Intent |
| Hồng | `#FF98E2` | Chỉ nằm trong viền chuyển màu |

### Màu báo kết quả
| Vai trò | Mã | Chỉ dùng cho |
|---|---|---|
| Thành công | `#5EC386` (xanh lá) | Ô vuông 8px ở đầu toast |
| Thất bại | `#E17174` (đỏ) | Ô vuông 8px ở đầu toast |

Hoàn chốt 01/01/2027. Hai màu dịu ngang nhau để không chói trên nền tối, không dùng để trang trí. Cách dùng toast: xem [components.md](components.md).

### Quy tắc chung
- Thứ tự màu khi có các bước nối tiếp: brand → cyan → vàng.
- Viền chuyển màu (nút chính, khung màn hình ở Hero): hồng → vàng → cyan → brand → hồng.
- Ánh sáng nền: chỉ ở Hero và How I Work, luôn mờ và nhoè rộng; How I Work nhẹ hơn Hero.
- Ngoại lệ: quầng sáng ở Hero, How I Work và ba hình màu hiện ra khi rê chuột ở Philosophy giữ bộ màu riêng.
- Ngoại lệ: nút chính khi rê chuột có vệt trắng `#FFFFFF` 1px và quầng nhẹ trên viền, xem [components.md](components.md).

## Nên / Không nên
- ✅ Cần nhấn thì dùng brand trước. Màu phụ chỉ khi phải phân biệt nhiều thứ đứng cạnh nhau.
- ✅ Mọi con số trong cùng một thẻ dùng chung một màu.
- ❌ Thêm sắc tím khác. Các mã cũ `#AC6AFF`, `#BE8BFF`, `#9F53FF`, `#985DF6`, `#858DFF` đã bỏ.
- ❌ Trắng tinh cho chữ hoặc nét lớn; nền gần đen `#0E0C15` (đen quá, nhức mắt).
- ❌ Tô màu cả khối lớn, tô màu nhấn cho tiêu đề dự án, ánh sáng nền chói.

## Prompt cho AI provider
> Soft dark violet-grey background #181620, light grey linework #9C9B9E, very faint white grid lines, a single periwinkle brand accent #767EE3 used sparingly, small secondary accents in cyan #79FFF7 and amber #FFC876 only where items must be told apart, soft low-intensity blurred glow. Negative: magenta or pinkish purple, pure black or pure white areas, neon overload, strong bloom, saturated full-bleed color.

## Áp dụng trong code
Biến màu ở đầu `src/index.css` (mục `@theme`): `brand`, `title`, `body`, `sub`, `cyan`, `yellow`, `blue`, `success`, `error`. Hai sắc brand vừa và đậm nằm trong `src/components/process.tsx`.
