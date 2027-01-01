# Chữ

## Nguồn
- Trang portfolio trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122
- Hoàn chốt lại ngày 28/12/2026: cả trang dùng một font Sora.

## Tóm tắt
Một font **Sora**, hai độ đậm: SemiBold cho tiêu đề và nút, Regular cho phần còn lại. Phân cấp bằng cỡ chữ và ba bậc màu trong [colors.md](colors.md).

## Thông số chi tiết
| Loại | Độ đậm | Cỡ / dòng | Giãn chữ | Màu |
|---|---|---|---|---|
| Tên ở Hero | SemiBold | 80 / 98, viết hoa | -3% | Title, "LEON" màu brand |
| Tiêu đề section | SemiBold | 40 / 38, viết hoa | -2,5% | Title |
| Tiêu đề bài case | SemiBold | 48 / 58 mọi dòng, viết thường | -3% | Title, con số màu nhấn của bài |
| Tiêu đề thẻ, bước, dự án | SemiBold | 22 / 26, viết thường | -2% | Title |
| Con số thông số | SemiBold | 22 / 26 | -2% | Màu nhấn của thẻ |
| Tên cạnh logo, tagline footer | SemiBold | 22 / 22, viết hoa | -2,2% | Title |
| Đoạn văn ở thẻ, bước | Regular | 16 / 24 | 0 | Body |
| Giới thiệu ở Hero, link footer | Regular | 16 / 23 | -0,5% | Body |
| Toast | Regular | 16 / 24, viết thường | 0 | Title |
| Nút, View case | SemiBold | 12 / 18, viết hoa | 3–4% | Title |
| Tab menu | SemiBold | 11 / 16,5, viết hoa | 3% | Body, đang chọn thì Title |
| Nhãn, thông tin | Regular | 11, viết hoa | 3–4% | Sub (nhãn), Body (nội dung) |
| Thông tin ở đầu trang case | Regular, thẻ tag SemiBold | 12 / 18, viết hoa (màn 768–1023: 11 / 16,5, dưới 768 không hiện) | 3% | Body, thẻ tag Title |
| Nhãn góc section | Regular | 10 / 13, viết hoa | 4% | Sub |

Trên điện thoại: tên ở Hero 36–48, tiêu đề section 32–40, tiêu đề bài case bằng bề ngang chữ chia 13,8 (màn 360: 22, 390: 24, 430: 27; dòng = cỡ chữ × 1,2), các cỡ khác giữ nguyên. Cách viết và ngắt dòng tiêu đề bài case: xem mục "Trang bài viết" trong [layout.md](layout.md).

## Nên / Không nên
- ✅ Nhấn ý trong đoạn văn bằng SemiBold, giữ nguyên màu Body.
- ✅ Tiêu đề chạy hết bề ngang thẻ rồi mới xuống dòng. Các tiêu đề cùng hàng thẳng nhau ở mép trên.
- ❌ Viết hoa toàn bộ tiêu đề thẻ, bước, dự án.
- ❌ Tiêu đề bài case có dòng to dòng nhỏ. Bài nào cũng một cỡ chữ cho cả tiêu đề, lấy bài redesign HeyJapan làm chuẩn (Hoàn chốt 31/12/2026).
- ❌ Tự ngắt dòng giữa câu; tiêu đề section lớn hơn 40; thêm font thứ hai.
- ⚠️ Sora thiếu nhiều chữ tiếng Việt có dấu. Trang hiện toàn tiếng Anh nên không sao; muốn có bản tiếng Việt thì phải đổi font trước.
- ⚠️ Sora không có ký tự → và ↑, trang mượn hai mũi tên này từ Host Grotesk.

## Prompt cho AI provider
> Geometric sans-serif similar to Sora, semibold headings with slightly tight tracking, regular body text, small uppercase labels, only two weights. Negative: serif, script, monospace, rounded playful fonts, ultra-bold weights.

## Áp dụng trong code
Biến `--font-sans` ở đầu `src/index.css`. SemiBold là `font-semibold`; font nằm sẵn ở `public/fonts/sora.woff2`, khai báo ở đầu `src/index.css`.
