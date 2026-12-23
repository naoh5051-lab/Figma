---
name: gg
description: Chuyển nội dung từ drafts/ lên bản thật (code → src/ public/, style → guidelines/) theo lời dặn của Hoàn. Dùng khi và CHỈ khi: (a) tin nhắn của Hoàn có chữ "/gg" (ở đầu hay cuối đều được), vd "chuyển phần này thành section hero /gg"; hoặc (b) Hoàn chọn "Chuyển vào code" / "Chuyển vào moodboard" trong câu hỏi xác nhận sau bản nháp. Ngoài 2 trường hợp đó thì không bao giờ dùng.
argument-hint: "[chuyển gì thành gì, vd: phần này thành section hero]"
---

Hoàn xác nhận chuyển nháp lên bản thật. Lời dặn: $ARGUMENTS

1. **Xác định nháp & phạm vi**: từ lời dặn và ngữ cảnh hội thoại, xác định thư mục nào trong `drafts/` và **đúng phần nào** cần chuyển. Không rõ → hỏi Hoàn, không đoán. Chỉ chuyển đúng phần được dặn.
2. **Xác định đích**:
   - Code / giao diện → `src/` (ảnh, video dùng trên web → `public/`), đặt đúng vai trò Hoàn nói (vd "thành section hero").
   - Phân tích style / moodboard → `guidelines/` theo mẫu và quy trình trong `guidelines/README.md`; nguồn → `guidelines/references/<chu-de>/`; cập nhật bảng danh sách.
3. **Kiểm tra trước khi ghi**:
   - Đích đã có nội dung (vd đã có section hero, đã có `buttons.md`) → **dừng, hỏi Hoàn**: nêu cái đang có vs cái mới, hỏi **thay thế hẳn / gộp / giữ nguyên**. Nhiều chỗ trùng thì hỏi một lần.
   - Code mang style khác `guidelines/` → liệt kê điểm khác, hỏi sửa theo guideline hay cập nhật guideline.
   Chưa được trả lời thì không ghi.
4. **Chuyển**: không thêm gì ngoài nội dung nháp; sửa đường dẫn import/ảnh cho đúng. Với code: chạy `npm run build`; lỗi không sửa được thì báo Hoàn và giữ nguyên nháp.
5. **Dọn**: chuyển **hết** một thư mục nháp → xoá thư mục đó (hỏi trước nếu trong `refs/` còn nguồn chưa đưa đi đâu). Chỉ chuyển một phần → giữ phần còn lại.
6. **Đồng bộ Figma** (chỉ khi có code chuyển vào `src/`/`public/` và build thành công): tự động cập nhật bản web tĩnh trong Figma theo mục "Đồng bộ Figma" trong `CLAUDE.md`.
7. Báo lại bằng tiếng Việt, ngắn gọn: đã chuyển gì, vào đâu, còn gì trong nháp, link frame Figma đã cập nhật.
