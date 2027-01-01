import type { ReactNode } from "react";
import { CopyButton, rowButton } from "../components/copy";
import { slide, type useDialog } from "../components/dialog";
import { Button, Link, PixelFill, press, roll } from "../components/ui";
import { contact } from "../content";

/** Popup mở ra khi bấm Contact me. Đóng bằng nút ✕, phím Esc hoặc bấm ra vùng tối. */
export function Contact({ popup }: { popup: ReturnType<typeof useDialog> }) {
  const { dialog, open, hide, closed } = popup;
  return (
    <dialog
      ref={dialog}
      data-open={open || undefined}
      aria-label={contact.name}
      onCancel={(e) => {
        e.preventDefault();
        hide();
      }}
      onClose={closed}
      /* Nghe lúc nhấn xuống chứ không phải lúc thả: bôi đen email rồi thả chuột ngoài khung thì popup không bị đóng */
      onPointerDown={(e) => !(e.target as Element).closest("[data-panel]") && hide()}
      className={`fixed inset-0 h-lvh max-h-none w-full max-w-none overflow-y-auto bg-black/0 text-title transition-colors backdrop:bg-transparent data-open:bg-black/60 ${slide}`}
    >
      <div className="grid min-h-svh place-items-center p-3">
        <div
          data-panel
          className={`w-full max-w-[720px] border border-line bg-panel p-5 transition-[opacity,translate] sm:p-7 ${open ? "" : "translate-y-4 opacity-0"} ${slide}`}
        >
          <div className="flex items-start justify-between">
            <p className="text-[10px]/[13px] tracking-[.04em] text-sub">{contact.label}</p>
            <button type="button" aria-label={contact.close} onClick={hide} className={`group relative grid size-11 place-items-center border border-line active:scale-94 ${press}`}>
              <PixelFill color="bg-tab-hover" />
              <svg aria-hidden width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} className="relative">
                <path d="M1 1l12 12M13 1L1 13" />
              </svg>
            </button>
          </div>
          <h2 className="text-[clamp(32px,9.2vw,40px)]/[.95] font-semibold tracking-[-.025em]">
            {contact.title} <span className="text-brand">{contact.accent}</span>
          </h2>
          <dl className="mt-7 border-b border-line">
            {contact.rows.map(({ label, value, href }) => (
              <Row key={label} label={label} value={value} copy={!href}>
                {href ? (
                  <Link href={href} aria-label={`${contact.visit} ${label}`} className={`${rowButton} ${press}`}>
                    <PixelFill color="bg-tab-hover" />
                    <span className="relative flex items-center gap-2">
                      <span className="max-sm:hidden">{contact.visit}</span>
                      <span aria-hidden className="-mx-1 overflow-hidden px-1">
                        <span className={`${roll} group-hover:translate-x-5`}>
                          →<span className="absolute top-0 right-5">→</span>
                        </span>
                      </span>
                    </span>
                  </Link>
                ) : (
                  <CopyButton text={value} name={label} />
                )}
              </Row>
            ))}
          </dl>
          <div className="mt-7">
            <Button href={contact.cta.href} width={180}>
              {contact.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/** Một dòng: nhãn, nội dung, nút ở cuối. Điện thoại thì nhãn nằm trên nội dung. copy: cho phép bôi đen để chép. */
function Row({ label, value, copy, children }: { label: string; value: string; copy: boolean; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-3 border-t border-line py-3.5 sm:grid-cols-[104px_1fr_auto]">
      <dt className="text-[11px]/[16.5px] tracking-[.03em] text-sub uppercase">{label}</dt>
      <dd className="contents">
        <span data-copyable={copy || undefined} className="text-[16px]/[24px] font-semibold tracking-[-.02em] max-sm:row-start-2 sm:text-[22px]/[26px]">
          {value}
        </span>
        <span className="max-sm:row-span-2 max-sm:row-start-1 max-sm:col-start-2">{children}</span>
      </dd>
    </div>
  );
}
