import { Params } from "./store";

export const PRESETS: Record<string, Partial<Params>> = {
  "Main-belt (1 km)": { a_AU: 2.6, e: 0.1, D_m: 1000, rho: 2500, Prot_h: 6, theta: 1.0, obliquityDeg: 30, prograde: true },
  "Small (100 m)":    { a_AU: 2.3, e: 0.15, D_m: 100,  rho: 2000, Prot_h: 3, theta: 0.6, obliquityDeg: 20, prograde: true },
  "NEO (retrograde)": { a_AU: 1.5, e: 0.25, D_m: 500,  rho: 2500, Prot_h: 8, theta: 1.2, obliquityDeg: 170, prograde: false },
};
