# Thành phần

## Nguồn
- Trang portfolio Hoàn chốt trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122 – chốt ngày 27/12/2026, cập nhật 28/12/2026.
- Ánh sáng của nút chính khi rê chuột: dựa theo Specular Button của React Bits, https://reactbits.dev/components/specular-button – Hoàn chốt ngày 29/12/2026.

## Tóm tắt
Góc vuông, viền mảnh 1px, không đổ bóng (trừ thanh nav thu gọn). Điểm nhấn là viền chuyển màu.

## Thông số chi tiết
- **Phản hồi khi tương tác**: nút chính và link có mũi tên đều phải có đủ hai trạng thái *rê chuột vào* và *khi bấm*. Khi bấm thì lún xuống trong 0,25 giây, thả ra thì về chỗ cùng nhịp (Hoàn yêu cầu 30/12/2026).
- **Nút chính** (Download CV, View more projects): cao 44, góc vuông, viền 1px nhiều màu hồng → vàng → cyan → brand xoay quanh nút; ô mũi tên bên phải ngăn bằng một vạch mờ; đệm ngang 18 và 15.
  - *Rê chuột vào*: viền giữ nguyên, thêm một vệt trắng 1px nằm trên viền và quầng nhẹ cùng màu với đoạn viền đó. Vệt trượt theo con trỏ, con trỏ dừng thì vệt dừng, không tự chạy. Phía đối diện có vệt phụ mờ hơn. Hiện dần 0,4 giây, rời chuột thì tắt dần 0,6 giây. Mũi tên trượt ra mép phải của ô, mũi tên mới đi vào từ phía vạch ngăn, một lượt 0,25 giây như mọi mũi tên khác trên trang. Chữ đứng yên, không gạch chân.
  - *Khi bấm*: vệt loé sáng, nút thu còn 97%.
- **Mọi link chữ, quy chuẩn chung** (Hoàn yêu cầu 01/01/2027): rê chuột vào link nào cũng phải có phản hồi cùng kiểu với View case, tức gạch chân 1px chạy từ trái sang phải và mũi tên (nếu có) trượt. Màu chữ giữ nguyên. Chạy một lượt mỗi lần rê vào, rời chuột thì về chỗ ngay. Link mới thêm thì chọn một trong ba loại:
  - *Bình thường không gạch chân* (link ở footer, mục lục trang case): gạch chân chạy ra từ trái sang phải trong 0,3 giây.
  - *Đã có sẵn gạch chân* (View case, All projects, Copy và Visit ở popup Contact, link nguồn trích dẫn): gạch chân rút hết về bên phải rồi chạy lại từ trái, cả lượt 0,5 giây.
  - *Có mũi tên* (thêm vào một trong hai loại trên, kể cả Back to top ↑): mũi tên trượt theo hướng nó chỉ trong 0,25 giây; khi bấm thì thu còn 94%.
  - Không áp dụng cho tab trên menu, nút và logo: các phần này có hiệu ứng riêng. Điện thoại không có rê chuột nên không chạy.
- **Link có mũi tên** (View case trong thẻ dự án, All projects ở trang case, Visit ở popup Contact): không viền, gạch chân 1px cách chữ 4px, mũi tên đứng riêng cách 8px. Link quay về thì mũi tên đứng trước chữ và chỉ sang trái.
  - *Rê chuột vào*: gạch chân rút hết về bên phải rồi chạy lại từ trái sang phải, cả lượt 0,5 giây. Mũi tên trượt ra theo hướng nó chỉ, mũi tên mới trượt vào thế chỗ, 0,25 giây, cùng nhịp với Contact me trên menu. Màu giữ nguyên.
  - *Khi bấm*: chữ, gạch chân và mũi tên cùng thu còn 94%. Link nhỏ hơn nút nên thu nhiều hơn, để mắt thấy lún ngang nút chính. Không loé sáng.
  - Chạy một lượt mỗi lần rê vào, rời chuột thì về chỗ ngay. Rê vào thẻ mà chưa tới link thì link đứng yên.
- **Hành động phụ, quy chuẩn chung** (Hoàn chốt 01/01/2027): cả trang chỉ có hai bậc, nút chính viền nhiều màu và chữ gạch chân kiểu View case. Không có nút phụ đóng khung. Hành động phụ có chữ thì chọn một trong hai:
  - *Đi tới chỗ khác* (View case, Visit): dùng link có mũi tên ở trên.
  - *Làm ngay tại chỗ* (Copy ở popup Contact): cùng cỡ chữ, gạch chân, nhịp rê chuột và nhịp bấm với View case; thay mũi tên bằng icon 14px nét 1,5. Chép xong thì icon thành dấu ✓, chữ thành "Copied" trong 1,6 giây.
  - *Icon Copy khi rê chuột* (popup Contact và footer): cùng nhịp với gạch chân, cả lượt 0,5 giây. Ô vuông phía trước trượt chéo xuống phải ra hết khỏi icon (0,2 giây), rồi ô mới tách ra từ ô phía sau vào thế chỗ (0,3 giây). Hai ô không chạy cùng lúc, nếu không nét chồng nhau rối mắt. Rời chuột thì về chỗ ngay.
  - *Vị trí icon*: icon và mũi tên luôn đứng **bên phải** chữ, cách 8 (trừ link quay về). Nhiều hành động xếp thành cột thì mũi tên cũng nằm giữa ô rộng 14 như icon, để chữ và icon các dòng thẳng cột.
  - *Ở cuối một dòng thông tin* (popup Contact): căn sát mép phải, vùng bấm cao 44. Điện thoại (dưới 640) thì nằm cùng hàng với nhãn, nội dung xuống hàng dưới, vẫn giữ đủ chữ chứ không rút còn icon.
- **Thẻ Philosophy**: 472×504, viền trắng 12% cộng viền màu sáng ở góc trên trái rồi tan dần; ô vuông màu 8px trước nhãn; vạch đứt 4–4 chia ba phần.
- **Thẻ dự án**: ảnh 432×212 → tiêu đề → số (nhãn nằm dưới số) + "View case" cùng hàng với số. Không có số thì bỏ trống, không chế số.
- **Thanh nav thu gọn**: cao 52, nền `#1F1D29`, có bóng đổ nhẹ (đen 40%, lệch xuống 6, nhoè 20) để tách khỏi nội dung chạy bên dưới. Contact me tô đặc màu brand, chữ tối `#181620`.
- **Trạng thái chờ**: trang tải quá **1,5 giây** mà chưa xong thì hiện ở giữa màn hình, nội dung bắt đầu hiện thì tắt ngay. Tải nhanh hơn thì không hiện gì (Hoàn chốt 30/12/2026). Gồm 5 ô vuông 8px màu brand cách nhau 4px, sáng dần từ trái sang phải, một lượt 1,2 giây; bên dưới 16px là chữ "Still loading…" 12/18 in hoa, màu body. Áp dụng cho mọi trang.
- **Toast, quy chuẩn chung** (Hoàn chốt 01/01/2027): mọi thông báo ngắn sau một thao tác đều dùng một kiểu này, chỉ khác chữ và màu ô vuông.
  - *Hình thức*: khung góc vuông cao 46, rộng theo chữ, nền `#1F1D29`, viền trắng 12%, bóng như thanh nav thu gọn. Ô vuông 8px ở đầu, cách chữ 12, đệm ngang 18. Chữ 16/24 Regular màu Title, một câu ngắn.
  - *Màu ô vuông*: thành công xanh lá `#5EC386`, thất bại đỏ `#E17174`. Chữ phải tự nói rõ kết quả, không để người xem đoán qua màu. Thất bại thì nói thêm nên làm gì tiếp, vd "Download failed. Please try again".
  - *Vị trí*: góc trái dưới màn hình, cách mép trái và đáy 20. Điện thoại (dưới 640) cách mép trái 20, cách đáy 72 để nằm trên nút ↑. Luôn nổi trên popup.
  - *Chuyển động*: trồi lên 16px và hiện dần trong 0,3 giây, đứng 4 giây rồi tự tắt theo chiều ngược lại. Mỗi lúc chỉ một toast, toast mới thay toast cũ. Không có nút đóng, bấm xuyên qua được.
- **Các bước**: ô vuông 14px nối bằng đường 2px chuyển brand → cyan → vàng, bước cuối nối tiếp bằng nét đứt.

## Nên / Không nên
- ✅ Nút chính dùng viền nhiều màu; link có mũi tên chỉ gạch chân.
- ✅ Link chữ nào cũng có gạch chân chạy khi rê chuột, theo quy chuẩn chung ở trên.
- ✅ Ánh sáng trên viền chỉ có ở nút chính và chỉ khi rê chuột vào. Bình thường nút không có quầng sáng.
- ❌ Đóng khung viền cho hành động phụ có chữ (kiểu nút Copy, Visit cũ).
- ❌ Link đổi màu, phát sáng hoặc có viền nhiều màu khi rê chuột: để dành cho nút chính.
- ❌ Bo góc, đổ bóng, nút tô đặc. Chỉ Contact me trên menu được tô đặc. Chỉ phần nổi trên nội dung (thanh nav thu gọn, nút ↑, toast) được có bóng nhẹ.
- ❌ Tô màu cả toast, thêm icon, hoặc đặt toast ở chỗ khác cho riêng một thông báo.

## Prompt cho AI provider
> Square-cornered UI, 1px hairline borders, primary button outlined with a conic gradient of pink, amber, cyan and periwinkle #767EE3. Negative: filled pill buttons, drop shadows, glassmorphism.

## Áp dụng trong code
`Button`, `CaseLink`, `GradientRing` trong `src/components/ui.tsx`. Ánh sáng của nút chính: `RimLight` trong `src/components/rim-light.tsx`, độ sáng và tốc độ chỉnh ở `LIGHT` và `MOTION` đầu file.

Link có mũi tên: đặt `ArrowText` (cùng file `ui.tsx`) trong link có class `group`, dùng ở `CaseLink`, `src/work/BackLink.tsx` và Visit trong `src/sections/Contact.tsx`. Copy: `CopyButton` trong `src/components/copy.tsx`, icon ở `CopyIcon` cùng file, chuyển động `copy-redraw` trong `src/index.css`, gạch chân lấy từ `Underlined` trong `ui.tsx`. Nhịp gạch chân: `underline-redraw` trong `src/index.css`. Nhịp lún khi bấm: `press` trong `ui.tsx`, chung cho nút chính và link.

Link chữ: đặt class `link-line` (bình thường không gạch chân) hoặc `link-redraw` (đã có gạch chân, nằm trong đoạn văn) lên link hoặc phần chữ trong link, đều ở `src/index.css`.

Toast: `useToast` trong `src/components/toast.tsx`, gọi `show("success" hoặc "error", chữ)`. Chữ đặt ở `src/content.ts`. Mẫu đang dùng: nút Download CV, `src/components/download.tsx`.

Trạng thái chờ: `src/loading.html`, tự chèn vào mọi trang qua `vite.config.ts`.
