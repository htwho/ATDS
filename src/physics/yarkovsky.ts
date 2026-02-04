export type YarkInput = {
  a_AU: number;
  D_m: number;
  rho: number;
  A: number;
  eps: number;
  theta: number;
  obliquityDeg: number;
  prograde: boolean;
  mode: "diurnal" | "seasonal";
};

// 回傳 da/dt (AU / Myr) —— 展示用的量級模型
export function daDt_AU_per_Myr(p: YarkInput) {
  const Dkm = Math.max(0.01, p.D_m / 1000);
  const gamma = (p.obliquityDeg * Math.PI) / 180;

  // 自轉方向控制符號（一般日間 Yarkovsky：prograde outward）
  const spinSign = p.prograde ? 1 : -1;

  // obliquity：日間 ~ cos(gamma)；季節 ~ -sin^2(gamma)（示意）
  const obFactor =
    p.mode === "diurnal"
      ? Math.cos(gamma)
      : -Math.sin(gamma) * Math.sin(gamma);

  // Theta（熱慣性/相位延遲）效率：0..1
  // 用一個單峰函數：theta 太小/太大都較弱，中間最強
  const th = Math.max(0, p.theta);
  const eff = (th / (1 + th)) * (1 / (1 + 0.5 * th)); // ~0..~0.3
  const eff01 = Math.min(1, eff * 3.2);

  // 反照率/放射率做個弱調制（示意）
  const radFactor = (1 - Math.max(0, Math.min(0.9, p.A))) * (0.7 + 0.3 * Math.max(0.2, Math.min(1, p.eps)));

  // 量級基準（展示用）：1 km 主帶 ~ 1e-4 AU/Myr 等級
  const base = 1.2e-4;

  const drift = base * radFactor * eff01 * obFactor * spinSign / Dkm;

  // 避免數值爆炸
  const clamp = 5e-3; // AU/Myr
  return Math.max(-clamp, Math.min(clamp, drift));
}
