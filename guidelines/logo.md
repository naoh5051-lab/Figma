# Logo

## Nguồn
- Hoàn chọn bản **A – Khối đặc** ngày 28/12/2026, tham khảo cách gập chữ của logo G2 Esports.
- Figma: component `logo/HN` (`337:2246`) trong frame "Logo HN – A Khối đặc": https://www.figma.com/design/9rzmgMPmkNFukFTOvbjOyI/Untitled?node-id=337-2246

## Tóm tắt
Chữ H và N gập thành hai mặt của một khối lập phương isometric, mặt trên là nắp khối. Mảng đặc một màu, các mặt tách nhau bằng khe hở.

## Thông số chi tiết
- Tỉ lệ rộng : cao khoảng 0,86. Phối cảnh isometric 30°, góc nhọn, không bo.
- Luôn một màu phẳng, chọn theo chỗ đặt:

| Chỗ dùng | Màu | Cỡ (cao) |
|---|---|---|
| Header | Title `#E7E6EA` | 36, cách mép trên và dưới của thanh menu 9 |
| Thanh nav thu gọn | Title `#E7E6EA` | 28 |
| Footer | Body `#A1A0A3` | 136 |
| Favicon | Title `#E7E6EA` trên ô vuông nền `#181620` | 28 trong ô 32 |

- Favicon nới khe giữa chữ H và N để không bị dính khi thu nhỏ.
- Tên "HOAN NGUYEN" chỉ hiện khi rê chuột vào logo, đứng bên phải logo.
- Con trỏ của trang: mũi tên kiểu Figma, ruột brand `#767EE3`, viền trắng 2px, cao khoảng 22px.

## Nên / Không nên
- ✅ Đặt trên nền tối của trang.
- ❌ Tô mỗi mặt một màu, chuyển màu, đổ bóng, vẽ viền, xoay nghiêng, kéo méo.
- ❌ Dùng lại logo nét mảnh cũ.

## Prompt cho AI provider
Không tạo lại logo bằng AI. Luôn dùng file có sẵn.

## Áp dụng trong code
`public/images/brand/monogram-header.svg`, `monogram-footer.svg`, `cursor.png`, `cursor@2x.png`; `public/favicon.svg`, `favicon.png`.
