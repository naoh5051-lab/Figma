# CLAUDE.md

Người dùng: Hoàn – UI/UX designer. Giao tiếp bằng tiếng Việt. Giải thích theo góc nhìn designer, tránh thuật ngữ dev không cần thiết.

## Repo
Dự án mới, trống. Chỉ cài sẵn thư viện (xem `package.json`).

## Nguyên tắc
Chỉ làm đúng những gì Hoàn mô tả. Không tự thêm code, file, thư mục, hiệu ứng, màu, font, layout hay nội dung chưa được yêu cầu; cần gì thêm thì hỏi trước.

## Quy tắc style (bắt buộc cho toàn dự án)
- `guidelines/` là **nguồn style duy nhất**. Đọc `guidelines/README.md` và file guideline liên quan **trước khi** tạo bất cứ thứ gì có hình thức: code giao diện, icon, ảnh, minh hoạ, animation, hoặc gọi AI provider (Higgsfield, Figma generate…).
- Khi gọi AI provider: dùng phần "Prompt cho AI provider" của guideline tương ứng, không tự chế style.
- Khi Hoàn đưa nguồn tham khảo / moodboard và bảo phân tích: viết vào **nháp** trong `drafts/` (mỗi element 1 file theo mẫu trong `guidelines/README.md`). Chỉ vào `guidelines/` khi Hoàn xác nhận chuyển (xem mục "Nháp & bản thật").
- Khi chuyển lên `guidelines/` mà chủ đề **đã có** guideline (vd đưa nút kiểu Duolingo trong khi đã có `buttons.md`) → **dừng lại, hỏi Hoàn xác nhận trước khi sửa**: nêu tên file đang có, tóm tắt style hiện tại vs style mới, và hỏi muốn **thay thế hẳn**, **gộp/bổ sung**, hay **giữ nguyên**. Chưa được xác nhận thì không ghi đè.
- Chưa có guideline cho chủ đề cần làm → hỏi Hoàn trước, không tự đặt style.
- Hoàn yêu cầu khác với guideline → làm theo Hoàn và hỏi có cập nhật guideline không.

## Nháp & bản thật
- `drafts/` là nháp chung: bản build thử, moodboard, phân tích style… (xem `drafts/README.md`). Tự nhận biết khi Hoàn nói "build thử", "thử bản này/bản kia", đưa moodboard… → làm trong `drafts/`.
- Bản thật: `src/`, `public/` (code) và `guidelines/` (style). Chuyển từ nháp lên chỉ theo 2 cách: (1) bản nháp **vừa làm xong** → Hoàn chọn trong câu hỏi xác nhận, không cần `/gg`; (2) bản nháp **cũ** → Hoàn gọi tên bản nháp kèm `/gg` (vd "chuyển hero-kinh-mo thành section hero /gg").
- Trong nháp được dùng style Hoàn yêu cầu kể cả khi khác `guidelines/`; khác biệt sẽ được hỏi lại lúc chuyển lên bản thật.
- Hoàn mô tả sửa thẳng bản thật (không phải thử) → sửa trực tiếp. Không rõ là thử hay thật → hỏi.
- **Sau mỗi lần làm xong một bản nháp** (build thử, hoặc đọc/phân tích moodboard), luôn kết thúc bằng câu hỏi xác nhận (dùng AskUserQuestion), nêu rõ tên bản nháp và đúng 3 lựa chọn:
  1. **Chuyển vào code** (`src/`, `public/`)
  2. **Chuyển vào moodboard** (`guidelines/`)
  3. **Không làm gì** – giữ nguyên trong nháp
  Hoàn chọn 1 hoặc 2 = xác nhận như `/gg` → làm theo quy trình của skill `gg` (vẫn hỏi vị trí cụ thể nếu chưa rõ, và hỏi thay thế/gộp/giữ nguyên nếu trùng). Chọn 3 → không đụng gì.

## Đồng bộ Figma (tự động)
- Mỗi lần bản thật (`src/`, `public/`) thay đổi – dù là chuyển từ nháp lên hay Hoàn bảo sửa thẳng – và build thành công → **tự động** cập nhật bản web tĩnh trong Figma, không cần hỏi lại.
- Cách làm: dùng skill `figma:figma-generate-design` + `figma:figma-use` (bắt buộc trước `use_figma`). Mỗi trang = 1 frame; trang đã có frame thì **cập nhật/thay frame đó**, không tạo bản trùng. 3D/animation chỉ vào Figma dưới dạng ảnh tĩnh.
- File Figma: xem mục "Figma" trong `README.md`. Chưa có file → lần đầu hỏi Hoàn tạo trong team nào (`figma:figma-create-new-file`), rồi ghi link vào `README.md`.
- Đồng bộ lỗi → báo Hoàn, không ảnh hưởng code đã chuyển.
