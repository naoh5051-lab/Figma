type Stop = [hex: string, position: number];

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/**
 * Viền nhiều màu xoay quanh khung, giống "Angular gradient" của Figma.
 * Figma kéo giãn vòng màu theo tỉ lệ khung, CSS thì không, nên phải tính lại góc.
 * start: điểm bắt đầu trên vòng (0 = cạnh phải, 0.25 = cạnh dưới), chạy theo chiều kim đồng hồ.
 */
export function angularGradient(width: number, height: number, stops: Stop[], start = 0) {
  const steps = 8;
  const angle = (p: number) => {
    const a = 2 * Math.PI * (p + start);
    const turns = Math.ceil(p + start - 0.5);
    return (Math.atan2(Math.sin(a) * height, Math.cos(a) * width) / Math.PI) * 180 + 360 * turns;
  };
  const from = angle(0);
  const out: string[] = [];
  stops.slice(0, -1).forEach(([hexA, a], i) => {
    const [hexB, b] = stops[i + 1];
    const [ca, cb] = [rgb(hexA), rgb(hexB)];
    for (let k = i === 0 ? 0 : 1; k <= steps; k++) {
      const t = k / steps;
      const color = ca.map((v, j) => Math.round(v + (cb[j] - v) * t)).join(" ");
      out.push(`rgb(${color}) ${(angle(a + (b - a) * t) - from).toFixed(2)}deg`);
    }
  });
  return `conic-gradient(from ${(from + 90).toFixed(2)}deg, ${out.join(", ")})`;
}
