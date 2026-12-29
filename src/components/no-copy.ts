/*
 * Chặn chép nội dung trên cả trang. Bôi đen chữ vẫn được.
 * Chỉ cần import file này ở đầu mỗi trang. Muốn cho chép lại thì bỏ dòng import đó.
 */
const block = (e: Event) => e.preventDefault();

/*
 * copy, cut: phím Ctrl/Cmd + C, X, và mục Copy trong mọi menu, cả trên điện thoại
 * dragstart: kéo chữ, ảnh thả ra chỗ khác
 * contextmenu: menu chuột phải, vì "Copy image" và "Save image" không đi qua lệnh copy
 */
for (const way of ["copy", "cut", "dragstart", "contextmenu"]) window.addEventListener(way, block, true);
