import { useEffect } from "react";
import { slide, useDialog } from "../components/dialog";
import { Link, press } from "../components/ui";
import { header } from "../content";

/** Ngăn kéo menu. Xoay ngang điện thoại, màn hình đủ rộng cho menu đầy đủ thì đóng luôn. */
export function useDrawer() {
  const drawer = useDialog();
  const { dialog } = drawer;
  useEffect(() => {
    const wide = matchMedia("(width >= 48rem)");
    const close = () => dialog.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, [dialog]);
  return drawer;
}

/** Nút ☰ ở cuối thanh menu, chỉ có trên điện thoại. */
export function MenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      data-menu
      data-appear="fade"
      aria-label={header.openMenu}
      aria-haspopup="dialog"
      onClick={onClick}
      className="group absolute inset-y-0 -right-px grid w-14 place-items-center border-l border-line-soft md:hidden"
    >
      <Icon size={20} d="M0 4h20M0 10h20M0 16h20" />
    </button>
  );
}

function Icon({ size, d }: { size: number; d: string }) {
  return (
    <svg aria-hidden width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2} className={`group-active:scale-94 ${press}`}>
      <path d={d} />
    </svg>
  );
}

/** Ngăn kéo hẹp sát mép phải, cao kín màn hình, ba tab nhỏ nằm trên cùng. Chạm vào vùng tối thì đóng. current: tên tab của trang đang mở. */
export function Drawer({ drawer, current, openContact }: { drawer: ReturnType<typeof useDrawer>; current?: string; openContact: () => void }) {
  const { dialog, open, hide, closed } = drawer;
  return (
    <dialog
      ref={dialog}
      data-open={open || undefined}
      aria-label={header.menu}
      onCancel={(e) => {
        e.preventDefault();
        hide();
      }}
      onClose={closed}
      onClick={(e) => e.target === e.currentTarget && hide()}
      /* Cao bằng màn hình lúc thanh địa chỉ đã thu lại, để không hở đáy. Phải là overflow-clip: để hidden thì trình duyệt cuộn ngang tới nút ✕, mất chuyển động trượt */
      className={`fixed inset-0 h-lvh max-h-none w-full max-w-none overflow-clip bg-black/0 text-title transition-colors backdrop:bg-transparent data-open:bg-black/60 md:hidden ${slide}`}
    >
      <div className={`absolute inset-y-0 right-0 w-50 border-l border-line-soft bg-panel transition-[translate] ${open ? "" : "translate-x-full"} ${slide}`}>
        <div className="flex h-17 items-end justify-end border-b border-line-soft">
          <button type="button" aria-label={header.closeMenu} onClick={hide} className="group grid size-14 place-items-center">
            <Icon size={16} d="M1 1l14 14M15 1L1 15" />
          </button>
        </div>
        <nav>
          {header.tabs.map(({ label, href, highlight }) => {
            const active = label === current;
            const className = `group block w-full border-b border-line-soft text-[11px]/[16.5px] font-semibold tracking-[.03em] uppercase ${highlight ? "text-brand" : active ? "bg-tab text-title" : "text-body"}`;
            const inside = (
              <span className={`flex h-[43px] items-center justify-between px-5 group-active:scale-94 ${press}`}>
                {label}
                {active ? <span aria-hidden className="size-2 bg-brand" /> : <span aria-hidden className="text-[12px]/[18px]">→</span>}
              </span>
            );
            if (!highlight) {
              return (
                <Link key={label} href={href} aria-current={active ? "page" : undefined} onClick={hide} className={className}>
                  {inside}
                </Link>
              );
            }
            const openPopup = () => {
              hide();
              openContact();
            };
            return (
              <button key={label} type="button" aria-haspopup="dialog" onClick={openPopup} className={className}>
                {inside}
              </button>
            );
          })}
        </nav>
      </div>
    </dialog>
  );
}
