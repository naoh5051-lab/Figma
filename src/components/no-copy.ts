/*
 * Chặn chép nội dung trên cả trang. Bôi đen chữ vẫn được.
 * Chỉ cần import file này ở đầu mỗi trang. Muốn cho chép lại thì bỏ dòng import đó.
 * Riêng email và số điện thoại (phần tử có data-copyable) thì vẫn chép được.
 */
const copyable = (node: Node | null) => !!(node instanceof Element ? node : node?.parentElement)?.closest("[data-copyable]");

/** Đoạn đang bôi đen nằm trọn trong một dòng được phép chép. */
function selectionCopyable() {
  const selection = getSelection();
  return !!selection?.rangeCount && copyable(selection.getRangeAt(0).commonAncestorContainer);
}

const block = (e: Event) => {
  const allowed = e.type === "contextmenu" ? copyable(e.target as Node) : e.type === "copy" && selectionCopyable();
  if (!allowed) e.preventDefault();
};

/*
 * copy, cut: phím Ctrl/Cmd + C, X, và mục Copy trong mọi menu, cả trên điện thoại
 * dragstart: kéo chữ, ảnh thả ra chỗ khác
 * contextmenu: menu chuột phải, vì "Copy image" và "Save image" không đi qua lệnh copy
 */
for (const way of ["copy", "cut", "dragstart", "contextmenu"]) window.addEventListener(way, block, true);
