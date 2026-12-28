# Thành phần

## Nguồn
- Trang portfolio Hoàn chốt trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122 – chốt ngày 27/12/2026, cập nhật 28/12/2026.

## Tóm tắt
Góc vuông, viền mảnh 1px, không đổ bóng (trừ thanh nav thu gọn). Điểm nhấn là viền chuyển màu.

## Thông số chi tiết
- **Nút chính** (Download CV, View more projects): cao 44, góc vuông, viền 1px nhiều màu hồng → vàng → cyan → brand xoay quanh nút; ô mũi tên bên phải ngăn bằng một vạch mờ; đệm ngang 18 và 15.
- **Link trong thẻ** (View case): không viền, gạch chân 1px cách chữ 4px, mũi tên đứng riêng cách 8px.
- **Thẻ Philosophy**: 472×504, viền trắng 12% cộng viền màu sáng ở góc trên trái rồi tan dần; ô vuông màu 8px trước nhãn; vạch đứt 4–4 chia ba phần.
- **Thẻ dự án**: ảnh 432×212 → tiêu đề → số (nhãn nằm dưới số) + "View case" cùng hàng với số. Không có số thì bỏ trống, không chế số.
- **Thanh nav thu gọn**: cao 52, nền `#1F1D29`, có bóng đổ nhẹ (đen 40%, lệch xuống 6, nhoè 20) để tách khỏi nội dung chạy bên dưới. Contact me tô đặc màu brand, chữ tối `#181620`.
- **Các bước**: ô vuông 14px nối bằng đường 2px chuyển brand → cyan → vàng, bước cuối nối tiếp bằng nét đứt.

## Nên / Không nên
- ✅ Nút chính dùng viền nhiều màu; link trong thẻ chỉ gạch chân.
- ❌ Bo góc, đổ bóng, nút tô đặc. Chỉ Contact me trên menu được tô đặc.

## Prompt cho AI provider
> Square-cornered UI, 1px hairline borders, primary button outlined with a conic gradient of pink, amber, cyan and periwinkle #767EE3. Negative: filled pill buttons, drop shadows, glassmorphism.

## Áp dụng trong code
`Button`, `CaseLink`, `GradientRing` trong `src/components/ui.tsx`.
