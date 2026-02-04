export function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

// 將 theta slider 映射到 [0..~60deg] 的熱相位延遲
export function lagAngleRad(theta: number) {
  // theta 小 → lag 小；theta 中 → lag 最大；theta 大 → lag 回落一些（示意）
  const t = Math.max(0, theta);
  const peak = (t / (1 + t));           // 0..1
  const deg = 8 + 52 * peak * (1 - 0.25 * peak);
  return (deg * Math.PI) / 180;
}

// 給 shader 用：輸出一個 0..1 的溫度強度（不是絕對溫度）
// lonLocalRad: 當地經度相對於 subsolar（0=正午，±π=午夜）
// lagRad: 熱峰值延遲
export function thermalIntensity(lonLocalRad: number, lagRad: number) {
  // 熱峰值偏到午後（lon 正向為自轉方向）
  const x = Math.cos(lonLocalRad - lagRad);
  // 背陽面也有餘熱（用較低基底）
  const base = 0.15;
  const day = Math.max(0, x);
  return clamp01(base + 0.85 * day);
}
