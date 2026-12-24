# Drafts – nháp

> Thiết kế giao diện giờ vẽ **trong Figma trước** (trang "Des"), Hoàn chọn xong mới code. Thư mục này chỉ dùng cho moodboard/phân tích style và bản code thử khi Hoàn yêu cầu rõ.

Mọi thứ **thử nghiệm** vào đây trước: bản build thử, moodboard, phân tích style… Không ảnh hưởng tới bản thật (`src/`, `public/`, `guidelines/`).

- Mỗi bản nháp 1 thư mục, tên ngắn theo nội dung + ngày, vd `hero-kinh-mo-23-12-2026/`, `moodboard-nut-23-12-2026/`.
- Nguồn Hoàn đưa (ảnh, video quay màn hình, link) để trong `refs/` của thư mục đó.
- Mỗi bản build thử có bảng **⚙ Chỉnh thông số** ngay trên trang (góc phải): kéo/chọn là hiệu ứng chạy lại với giá trị mới. Giá trị đã chỉnh có dấu ●, được nhớ trong trình duyệt. Ưng rồi thì bấm **📋 Copy thông số** và dán vào chat cho Claude → ghi vào `config.ts`.
- `config.ts` là giá trị gốc (có chú thích), sửa tay trong code cũng được.
- `_tools/` là công cụ dùng chung, không phải bản nháp.
- Bản build thử xem bằng: `npm run dev` → `http://localhost:5173/drafts/<ten-thu-muc>/`

## Chuyển lên bản thật
- **Nháp vừa làm xong** → Claude hỏi ngay với 3 lựa chọn: **Chuyển vào code** · **Chuyển vào moodboard** · **Không làm gì**. Bấm chọn là xong, không cần `/gg`.
- **Nháp cũ** → gọi tên thư mục nháp + chuyển thành gì + **`/gg`**.
  Vd: *"chuyển hero-kinh-mo-23-12-2026 thành section hero /gg"*, *"lấy style nút trong moodboard-nut-23-12-2026 làm chuẩn /gg"*.
