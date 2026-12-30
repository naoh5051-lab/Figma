import { angularGradient } from "./conic";

/* Màn hình của Leon, dùng chung cho Hero và preloader để lúc hai cái nhập vào nhau không thấy vết nối */

/** Khung viền ngoài (px, cỡ gốc trong Figma). */
export const monitor = { width: 556.24, height: 269.2, line: 2, radius: 16 };

/** Dải màu của viền, bắt đầu từ giữa cạnh dưới (0.25) rồi chạy theo chiều kim đồng hồ. */
export const ringStops: [hex: string, position: number][] = [
  ["#ff98e2", 0],
  ["#ffc876", 0.099],
  ["#79fff7", 0.427],
  ["#767ee3", 0.719],
  ["#ff98e2", 1],
];
export const ringStart = 0.25;
export const monitorRing = angularGradient(552.24, 265.2, ringStops, ringStart);

/** Nền tối bên trong màn hình. */
export const screenShade =
  "linear-gradient(180deg, rgba(12,20,40,0) 30%, rgba(12,20,40,.55) 100%), linear-gradient(90deg, #10192e 0%, #1a1e36 12%, #211f38 35%, #2c2540 66%, #382d47 84%, #25253d 100%)";
