# Chữ

## Nguồn
- Trang portfolio Hoàn chốt trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122 – chốt ngày 27/12/2026.

## Tóm tắt
Tiêu đề gọn, chữ hơi khít. Nhãn kỹ thuật dùng chữ đơn cách (mono) nhỏ, viết hoa.

## Thông số chi tiết
| Loại | Font | Cỡ / dòng | Giãn chữ |
|---|---|---|---|
| Tên ở Hero | Host Grotesk Bold | 90 / 98 | -3% |
| Tiêu đề section | Host Grotesk SemiBold | 40 / 38, viết hoa | -2.5% |
| Tiêu đề dự án | Host Grotesk SemiBold | 28 / 30, viết thường | -2% |
| Con số thông số | Host Grotesk SemiBold | 28 / 30 | -2% |
| Tiêu đề thẻ, bước | Host Grotesk SemiBold | 24 / 26, viết hoa | -2% |
| Đoạn văn | Host Grotesk Regular | 17 / 26 | 0 |
| Giới thiệu ở Hero, link footer | Instrument Sans Regular | 16 / 23 | -0.5% |
| Logo chữ, tagline footer | Instrument Sans SemiBold | 22 / 22, viết hoa | -2.2% |
| Nút | JetBrains Mono Medium | 12 / 18, viết hoa | 3% |
| Nhãn, menu | JetBrains Mono Regular | 11, viết hoa | 3–4% |
| Nhãn góc section | JetBrains Mono Regular | 10, viết hoa | 4% |

## Nên / Không nên
- ✅ Nhấn ý trong đoạn văn bằng SemiBold + `#ECEBF0`.
- ✅ Tiêu đề dự án chạy hết bề ngang thẻ rồi mới xuống dòng.
- ❌ Tự ngắt dòng giữa câu; tiêu đề section lớn hơn 40.
- ⚠️ Host Grotesk và Instrument Sans tải từ Google Fonts **không có bộ dấu tiếng Việt riêng**. Trang hiện toàn tiếng Anh nên không sao; muốn có bản tiếng Việt thì phải thử font hoặc đổi font trước.

## Prompt cho AI provider
> Modern grotesque sans-serif headings with tight tracking, small uppercase monospace technical labels. Negative: serif, script, rounded playful fonts.

## Áp dụng trong code
Biến font ở đầu `src/index.css`: `font-display`, `font-body`, `font-mono`.
