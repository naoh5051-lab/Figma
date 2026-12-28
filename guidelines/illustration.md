# Minh hoạ

## Nguồn
- Trang portfolio Hoàn chốt trong Figma, frame **Template** (`119:4122`): https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=119-4122 – chốt ngày 27/12/2026, cập nhật 28/12/2026.

## Tóm tắt
Hình khối vẽ nét theo phối cảnh isometric như bản vẽ kỹ thuật. Riêng Hero dùng nhân vật 3D.

## Thông số chi tiết
- Phối cảnh isometric 30°, không điểm tụ.
- Nét trắng xám (khối ở How I Work dùng `#9C9B9E` cho dịu), dày khoảng 1–1.35px, góc nối tròn; mặt khối tô nền tối để che nét phía sau.
- Nét đứt cho phần ẩn, phần đang di chuyển hoặc vị trí tương lai.
- Màu nhấn chỉ ở 1–2 khối quan trọng, ưu tiên brand; ba mặt của khối đậm nhạt khác nhau: trên `#767EE3`, trái `#585EA9`, phải `#3E4277`.
- Nền lưới ô vuông trắng rất mờ. Chú thích gắn đường kẻ mảnh và nhãn 10px.
- Ảnh dự án: khung 472×232, hiện trên trang ở cỡ 432×212.
- Hero: nhân vật 3D kiểu chibi, áo hoodie vàng, kính tròn, đứng sau khung màn hình.

## Nên / Không nên
- ✅ Mỗi hình nói đúng một ý, ít khối, dễ đọc.
- ❌ Hình rối nhiều nét chồng nhau; tô màu kín cả hình; bóng đổ.

## Prompt cho AI provider
> Isometric technical line drawing, 30-degree projection, thin light grey strokes #9C9B9E on soft dark violet-grey background #181620, dark filled faces hiding back lines, dashed lines for hidden parts, faint square grid, one or two solid blocks in periwinkle #767EE3 (left face #585EA9, right face #3E4277), or in cyan #79FFF7 or amber #FFC876 when steps must be told apart. Negative: magenta or pinkish purple, photorealism, perspective distortion, gradients on every face, drop shadows, clutter, text.

## Áp dụng trong code
File hình ở `public/images/` (hero, philosophy, how-i-work, projects, brand).
