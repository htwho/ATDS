export type YorpInput = {
  D_m: number;
  rho: number;
  yorpC: number;   // [-1..1]
};

export function domegaDt_rad_per_yr(p: YorpInput) {
  const D = Math.max(10, p.D_m);
  const rho = Math.max(500, p.rho);
  const C = Math.max(-1, Math.min(1, p.yorpC));

  // 展示用量級：dω/dt ∝ C / (rho * D^2)
  // 讓 100m 等級能看得到變化，1km 則慢很多
  const k = 2.5e-15; // rad/s^2 的等效量級（示意常數）
  const domega_dt_rad_per_s2 = k * C / (rho * (D * D));

  // 轉成年尺度：rad/s per year
  const secPerYr = 365.25 * 24 * 3600;
  return domega_dt_rad_per_s2 * secPerYr;
}

// rotation period (hours) <-> omega (rad/s)
export function omegaFromProtHours(Prot_h: number) {
  const P = Math.max(0.05, Prot_h) * 3600;
  return (2 * Math.PI) / P;
}
export function protHoursFromOmega(omega: number) {
  const w = Math.max(1e-9, omega);
  const P = (2 * Math.PI) / w;
  return P / 3600;
}
