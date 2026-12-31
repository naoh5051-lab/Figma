# CLAUDE.md

Người dùng: Hoàn – UI/UX designer. Giao tiếp bằng tiếng Việt. Giải thích theo góc nhìn designer, tránh thuật ngữ dev không cần thiết.

## Repo
Dự án mới, trống. Chỉ cài sẵn thư viện (xem `package.json`).

## Nguyên tắc
Chỉ làm đúng những gì Hoàn mô tả. Không tự thêm code, file, thư mục, hiệu ứng, màu, font, layout hay nội dung chưa được yêu cầu; cần gì thêm thì hỏi trước.

## Tiêu đề tab trình duyệt (mọi trang, kể cả trang thêm sau này)
- `<title>` chỉ ghi **tên trang**, không thêm đuôi "– Hoan Nguyen" hay tên web. Vd: `Projects`, `UniChat`, `Under development`.
- Ngoại lệ duy nhất: trang chủ giữ `Hoan Nguyen – Product Designer`.
- Tạo trang mới (thường là chép từ trang cũ) → kiểm tra lại `<title>` trước khi báo xong.

## Trang bài viết (mọi bài, kể cả bài thêm sau)
- Chỉnh gì ở một bài thì đặt thành **quy định chung có số đo** và áp cho tất cả bài, không canh theo cảm tính hay theo nội dung của một bài. Sửa ở khuôn chung (`src/work/CasePage.tsx`), không thêm ngoại lệ riêng cho từng bài.
- Quy định nằm ở `guidelines/layout.md`, mục "Trang bài viết". Đổi khuôn chung thì cập nhật mục đó luôn. Thêm bài mới thì làm theo danh sách kiểm tra ở cuối mục.

## Quy tắc style (bắt buộc cho toàn dự án)
- `guidelines/` là **nguồn style duy nhất**. Đọc `guidelines/README.md` và file guideline liên quan **trước khi** tạo bất cứ thứ gì có hình thức: code giao diện, icon, ảnh, minh hoạ, animation, hoặc gọi AI provider (Higgsfield, Figma generate…).
- Khi gọi AI provider: dùng phần "Prompt cho AI provider" của guideline tương ứng, không tự chế style.
- Khi Hoàn đưa nguồn tham khảo / moodboard và bảo phân tích: viết vào **nháp** trong `drafts/` (mỗi element 1 file theo mẫu trong `guidelines/README.md`). Chỉ vào `guidelines/` khi Hoàn xác nhận chuyển (xem mục "Nháp & bản thật").
- Khi chuyển lên `guidelines/` mà chủ đề **đã có** guideline (vd đưa nút kiểu Duolingo trong khi đã có `buttons.md`) → **dừng lại, hỏi Hoàn xác nhận trước khi sửa**: nêu tên file đang có, tóm tắt style hiện tại vs style mới, và hỏi muốn **thay thế hẳn**, **gộp/bổ sung**, hay **giữ nguyên**. Chưa được xác nhận thì không ghi đè.
- Chưa có guideline cho chủ đề cần làm → hỏi Hoàn trước, không tự đặt style.
- Hoàn yêu cầu khác với guideline → làm theo Hoàn và hỏi có cập nhật guideline không.

## Thiết kế trong Figma trước, chọn xong mới code (tiết kiệm token)
- Khi Hoàn bảo dựng/thử thiết kế (giao diện, section, trang, nhiều hướng/option…) → **không code**. Vẽ các phương án thẳng vào Figma (file ở mục "Đồng bộ Figma", trang **"Des"**), mỗi phương án 1 frame, đặt tên `[Thử] <tên> – <A/B/…>`. Dùng skill `figma:figma-generate-design` + `figma:figma-use`.
- **Bước 0 – nạp skill trước khi vẽ** (bắt buộc, mỗi lần gen vào Figma):
  1. Kiểm tra skill đã cài (plugin `figma`, `ai-design-studio`, `ux-heuristics`). Thiếu → cài lại trước khi làm.
  2. Nạp `figma:figma-use` + `figma:figma-generate-design` (bắt buộc trước mọi lệnh vẽ `use_figma`).
  3. Nạp `ai-design-studio:ai-design-studio` để thiết kế không bị chung chung/cổ điển; vẽ xong soát lại bằng `ux-heuristics:ux-heuristics` (độ thoáng, phân cấp thông tin, dễ đọc).
  4. Font có chữ tiếng Việt → chỉ dùng font đã kiểm chứng đủ dấu (Geist/Geist Mono **không** đủ dấu); font mới thì test 1 câu có dấu trước.
- Vẽ xong → gửi Hoàn link frame, rồi hỏi bằng AskUserQuestion: chọn phương án nào để code (kèm lựa chọn "Chưa chọn").
- Hoàn chọn → mới code phương án đó vào bản thật (`src/`, `public/`), build, mở demo, rồi đồng bộ: frame đã chọn được cập nhật theo code và đổi tên bỏ `[Thử]`. Frame không chọn giữ nguyên cho tới khi Hoàn bảo xoá.
- Chỉ build thử **bằng code** trong `drafts/` khi Hoàn nói rõ (vd hiệu ứng/animation cần xem chạy thật). Khi đó áp dụng các quy tắc nháp bên dưới.

## Nháp & bản thật
- `drafts/` là nháp chung: bản build thử, moodboard, phân tích style… (xem `drafts/README.md`). Tự nhận biết khi Hoàn nói "build thử", "thử bản này/bản kia", đưa moodboard… → làm trong `drafts/`.
- Bản thật: `src/`, `public/` (code) và `guidelines/` (style). Chuyển từ nháp lên chỉ theo 2 cách: (1) bản nháp **vừa làm xong** → Hoàn chọn trong câu hỏi xác nhận, không cần `/gg`; (2) bản nháp **cũ** → Hoàn gọi tên bản nháp kèm `/gg` (vd "chuyển hero-kinh-mo thành section hero /gg").
- Trong nháp được dùng style Hoàn yêu cầu kể cả khi khác `guidelines/`; khác biệt sẽ được hỏi lại lúc chuyển lên bản thật.
- Hoàn mô tả sửa thẳng bản thật (không phải thử) → sửa trực tiếp. Không rõ là thử hay thật → hỏi.
- **Mỗi bản nháp build thử phải có file `config.ts`** gom **toàn bộ** thông số chỉnh được (màu, chữ, kích thước, số lượng, thời lượng, easing, thứ tự các bước…), mỗi dòng có chú thích tiếng Việt dễ hiểu. Code chính chỉ đọc từ `config.ts`, không để số "cứng" rải rác.
- **Mỗi bản nháp phải hiện bảng "⚙ Chỉnh thông số" trên trang** (dùng `drafts/_tools/tweak-panel.ts`: gọi `tweak(CONFIG, configSource)` ngay sau import trong `main.ts`). Bảng tự dựng từ `config.ts`; Hoàn chỉnh trực tiếp trên web. Khi Hoàn dán thông số từ nút "📋 Copy thông số" → ghi các giá trị đó vào `config.ts`, giữ nguyên chú thích (Claude không đọc được giá trị lưu trong trình duyệt của Hoàn).
- **Build xong (nháp hay bản thật) luôn mở demo trên web cho Hoàn xem**: chạy `npm run dev` nền (nếu chưa chạy) rồi `open` đúng đường dẫn trong trình duyệt (nháp: `http://localhost:5173/drafts/<ten-thu-muc>/`, bản thật: `http://localhost:5173/`). Làm trước câu hỏi xác nhận bên dưới.
- **Sau mỗi lần làm xong một bản nháp** (build thử, hoặc đọc/phân tích moodboard), luôn kết thúc bằng câu hỏi xác nhận (dùng AskUserQuestion), nêu rõ tên bản nháp và đúng 3 lựa chọn:
  1. **Chuyển vào code** (`src/`, `public/`)
  2. **Chuyển vào moodboard** (`guidelines/`)
  3. **Không làm gì** – giữ nguyên trong nháp
  Hoàn chọn 1 hoặc 2 = xác nhận như `/gg` → làm theo quy trình của skill `gg` (vẫn hỏi vị trí cụ thể nếu chưa rõ, và hỏi thay thế/gộp/giữ nguyên nếu trùng). Chọn 3 → không đụng gì.

## Đồng bộ Figma (tự động)
- Mỗi lần bản thật (`src/`, `public/`) thay đổi – dù là chuyển từ nháp lên hay Hoàn bảo sửa thẳng – và build thành công → **tự động** cập nhật bản web tĩnh trong Figma, không cần hỏi lại.
- Cách làm: dùng skill `figma:figma-generate-design` + `figma:figma-use` (bắt buộc trước `use_figma`). Mỗi trang = 1 frame; trang đã có frame thì **cập nhật/thay frame đó**, không tạo bản trùng. 3D/animation chỉ vào Figma dưới dạng ảnh tĩnh.
- File Figma đích (cố định): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=1-4 (fileKey `9rzmgMPmkNFukFTOvbjOyI`, trang "Des" – node `1:4`). Mọi thiết kế tĩnh sau khi chốt & code xong đều chuyển vào đây, **không tạo file Figma mới**. Link cũng ghi trong mục "Figma" của `README.md`.
- Đồng bộ lỗi → báo Hoàn, không ảnh hưởng code đã chuyển.
