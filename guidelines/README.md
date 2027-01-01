# Guidelines – nguồn style duy nhất của dự án

Mọi thứ có hình thức (code giao diện, icon, ảnh, minh hoạ, animation, nội dung tạo bằng AI provider…) **phải tuân theo các file trong thư mục này**.

## Cách hoạt động
1. Hoàn đưa nguồn tham khảo / moodboard: ảnh, link web, file… → Claude lưu vào **nháp** trong `drafts/` (nguồn để trong `refs/`).
2. Claude phân tích **từng thành phần** và viết mỗi element thành 1 file trong thư mục nháp đó, vd `icons.md`, `colors.md`, `typography.md`, `layout.md`, `motion.md`, `illustration.md`, `photography.md`, `components.md`…
3. Hoàn xác nhận chuyển (chọn ngay sau khi Claude làm xong nháp, hoặc gọi tên nháp cũ kèm **`/gg`**) → chuyển sang thư mục này: file vào `guidelines/`, nguồn vào `references/<chu-de>/`, thêm dòng vào bảng **Danh sách guideline** bên dưới.
   - Chủ đề **đã có** guideline → Claude hỏi Hoàn xác nhận (thay thế / gộp / giữ nguyên) trước khi ghi đè.
4. Từ đó, mỗi lần tạo bất cứ thứ gì thuộc chủ đề đó → đọc guideline trước và làm đúng theo.

## Danh sách guideline
| File | Chủ đề | Nguồn | Cập nhật |
|---|---|---|---|
| [colors.md](colors.md) | Màu | [Figma – Template](https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122) | 01/01/2027 |
| [logo.md](logo.md) | Logo, favicon, con trỏ | [Figma – logo/HN](https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=337-2246) | 29/12/2026 |
| [typography.md](typography.md) | Chữ | [Figma – Template](https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122) | 01/01/2027 |
| [layout.md](layout.md) | Bố cục | [Figma – Template](https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122) | 31/12/2026 |
| [components.md](components.md) | Nút, thẻ, link, các bước, toast | [Figma – Template](https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122) | 01/01/2027 |
| [illustration.md](illustration.md) | Minh hoạ | [Figma – Template](https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122) | 30/12/2026 |

## Mẫu một file guideline
```markdown
# <Chủ đề>

## Nguồn
- references/<chu-de>/... , link web..., ngày phân tích

## Tóm tắt (1–3 câu)
Cảm giác tổng thể, từ khoá style.

## Thông số chi tiết
Đo/đếm cụ thể, không mô tả chung chung. Ví dụ với icon:
lưới, kích thước, độ dày nét, kiểu đầu nét & góc nối, bo góc, fill/outline,
màu, phối cảnh, mức chi tiết, khoảng đệm…

## Nên / Không nên
- ✅ ...
- ❌ ...

## Prompt cho AI provider
Đoạn prompt (tiếng Anh) dán thẳng vào công cụ tạo ảnh/icon/video
để ra đúng style, kèm negative prompt nếu cần.

## Áp dụng trong code
Token / class / thông số tương ứng (nếu có).
```
