/**
 * Bảng chỉnh thông số hiện trên trang cho mọi bản nháp.
 * Tự đọc CONFIG (config.ts) → dựng thanh trượt / chọn màu / ô chữ / danh sách easing.
 * - Đổi xong 1 giá trị → tự lưu trong trình duyệt và chạy lại hiệu ứng.
 * - "Copy thông số": chép toàn bộ giá trị hiện tại (để gửi Claude ghi vào config.ts).
 * - "Về mặc định": bỏ hết chỉnh sửa, quay về giá trị trong config.ts.
 *
 * Dùng: trong main.ts, ngay sau các dòng import:  tweak(CONFIG, configSource)
 */
import GUI from "lil-gui";

type Obj = Record<string, unknown>;

const EASES = [
  "none",
  "power1.in", "power1.out", "power1.inOut",
  "power2.in", "power2.out", "power2.inOut",
  "power3.in", "power3.out", "power3.inOut",
  "power4.in", "power4.out", "power4.inOut",
  "expo.in", "expo.out", "expo.inOut",
  "circ.in", "circ.out", "circ.inOut",
  "sine.in", "sine.out", "sine.inOut",
  "back.out(1.7)", "back.out(3)", "back.inOut(1.7)",
  "elastic.out(1, 0.3)", "bounce.out",
  "steps(2)", "steps(3)", "steps(4)", "steps(6)", "steps(8)",
];

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));

/** Ghi đè giá trị đã lưu vào CONFIG (chỉ những khoá có thật, đúng kiểu) */
function merge(target: Obj, saved: Obj) {
  for (const k of Object.keys(target)) {
    if (!(k in saved)) continue;
    const t = target[k];
    const s = saved[k];
    if (t && typeof t === "object" && s && typeof s === "object") merge(t as Obj, s as Obj);
    else if (typeof t === typeof s) target[k] = s;
  }
}

/** Lấy chú thích "// ..." trong config.ts theo tên khoá → hiện khi rê chuột */
function readComments(source: string) {
  const map = new Map<string, string>();
  for (const line of source.split("\n")) {
    const m = line.match(/^\s*(\w+)\s*:.*?\/\/\s*(.+)$/);
    if (m && !map.has(m[1])) map.set(m[1], m[2].trim());
  }
  return map;
}

function sliderRange(v: number): [number, number, number] {
  if (v >= 0 && v <= 1 && !Number.isInteger(v)) return [0, 1, 0.01];
  const abs = Math.abs(v) || 1;
  const max = Math.max(abs * 4, Number.isInteger(v) ? 10 : 2);
  const min = v < 0 ? -max : 0;
  const step = Number.isInteger(v) ? 1 : abs < 1 ? 0.005 : 0.1;
  return [min, max, step];
}

export function tweak(config: Obj, configSource = "") {
  const key = `tweak:${location.pathname}`;
  const defaults = clone(config);
  const saved = localStorage.getItem(key);
  if (saved) {
    try {
      merge(config, JSON.parse(saved));
    } catch {
      localStorage.removeItem(key);
    }
  }

  const comments = readComments(configSource);
  const openKey = `${key}:open`;
  const openFolders = new Set<string>(JSON.parse(localStorage.getItem(openKey) || "[]"));

  const gui = new GUI({ title: "⚙ Chỉnh thông số" });
  gui.domElement.style.zIndex = "100000";
  if (localStorage.getItem(`${key}:closed`) === "1") gui.close();
  gui.onOpenClose((g) => {
    if (g === gui) localStorage.setItem(`${key}:closed`, gui._closed ? "1" : "0");
  });

  let timer = 0;
  const save = () => {
    localStorage.setItem(key, JSON.stringify(config));
    if (actions.autoReplay) {
      clearTimeout(timer);
      timer = window.setTimeout(() => location.reload(), 250);
    }
  };

  const actions = {
    autoReplay: localStorage.getItem(`${key}:auto`) !== "0",
    replay: () => location.reload(),
    copy: () => {
      navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      copyBtn.name("✓ Đã copy");
      setTimeout(() => copyBtn.name("📋 Copy thông số"), 1500);
    },
    reset: () => {
      localStorage.removeItem(key);
      location.reload();
    },
  };

  gui.add(actions, "replay").name("▶ Chạy lại");
  gui
    .add(actions, "autoReplay")
    .name("Tự chạy lại khi đổi")
    .onChange((v: boolean) => localStorage.setItem(`${key}:auto`, v ? "1" : "0"));
  const copyBtn = gui.add(actions, "copy").name("📋 Copy thông số");
  gui.add(actions, "reset").name("↺ Về mặc định");

  const changed = (path: string, value: unknown) => {
    const def = path.split(".").reduce<unknown>((o, k) => (o as Obj)?.[k], defaults);
    return JSON.stringify(def) !== JSON.stringify(value);
  };

  function build(folder: GUI, obj: Obj, path: string) {
    for (const [k, v] of Object.entries(obj)) {
      const p = path ? `${path}.${k}` : k;
      const label = Array.isArray(obj) ? `#${Number(k) + 1}` : k;

      if (v && typeof v === "object") {
        const name = Array.isArray(obj) ? `${path.split(".").pop()} ${Number(k) + 1}` : k;
        const sub = folder.addFolder(name);
        if (!openFolders.has(p)) sub.close();
        sub.onOpenClose((g) => {
          if (g !== sub) return;
          g._closed ? openFolders.delete(p) : openFolders.add(p);
          localStorage.setItem(openKey, JSON.stringify([...openFolders]));
        });
        build(sub, v as Obj, p);
        continue;
      }

      let c;
      if (typeof v === "number") {
        const [min, max, step] = sliderRange(v);
        c = folder.add(obj, k, Math.min(min, v), Math.max(max, v), step);
      } else if (typeof v === "string" && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) {
        c = folder.addColor(obj, k);
      } else if (typeof v === "string" && /ease/i.test(k)) {
        c = folder.add(obj, k, EASES.includes(v) ? EASES : [v, ...EASES]);
      } else {
        c = folder.add(obj, k);
      }
      c.name(changed(p, v) ? `● ${label}` : label);
      const tip = comments.get(k);
      if (tip) c.domElement.title = tip;
      c.onFinishChange(save);
    }
  }

  build(gui, config, "");
}
