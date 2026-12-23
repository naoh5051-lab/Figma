# Drafts – nháp

Mọi thứ **thử nghiệm** vào đây trước: bản build thử, moodboard, phân tích style… Không ảnh hưởng tới bản thật (`src/`, `public/`, `guidelines/`).

- Mỗi bản nháp 1 thư mục, tên ngắn theo nội dung + ngày, vd `hero-kinh-mo-23-12-2026/`, `moodboard-nut-23-12-2026/`.
- Nguồn Hoàn đưa (ảnh, video quay màn hình, link) để trong `refs/` của thư mục đó.
- Bản build thử xem bằng: `npm run dev` → `http://localhost:5173/drafts/<ten-thu-muc>/`

## Chuyển lên bản thật
- **Nháp vừa làm xong** → Claude hỏi ngay với 3 lựa chọn: **Chuyển vào code** · **Chuyển vào moodboard** · **Không làm gì**. Bấm chọn là xong, không cần `/gg`.
- **Nháp cũ** → gọi tên thư mục nháp + chuyển thành gì + **`/gg`**.
  Vd: *"chuyển hero-kinh-mo-23-12-2026 thành section hero /gg"*, *"lấy style nút trong moodboard-nut-23-12-2026 làm chuẩn /gg"*.
