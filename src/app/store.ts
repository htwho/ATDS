import { create } from "zustand";

export type Mode = "diurnal" | "seasonal";

export type Params = {
  // Orbit
  a_AU: number;          // semi-major axis (AU)
  e: number;             // kept for display (not evolved in MVP)
  // Spin / thermal
  prograde: boolean;     // true: prograde, false: retrograde
  obliquityDeg: number;  // 0..180
  Prot_h: number;        // rotation period (hours)
  D_m: number;           // diameter (m)
  rho: number;           // density (kg/m^3)
  A: number;             // Bond albedo
  eps: number;           // emissivity
  theta: number;         // thermal parameter-ish (slider)
  mode: Mode;

  // YORP
  yorpC: number;         // [-1..1] effective coefficient
  yorpOn: boolean;

  // visualization/time
  time_kyr: number;      // internal time (kyr)
  speed: number;         // sim speed multiplier
  paused: boolean;
  showVectors: boolean;
};

export type State = {
  p: Params;
  set: (partial: Partial<Params>) => void;
  reset: () => void;
};

export const DEFAULT_PARAMS: Params = {
  a_AU: 2.4,
  e: 0.12,

  prograde: true,
  obliquityDeg: 30,
  Prot_h: 6,
  D_m: 1000,
  rho: 2500,
  A: 0.1,
  eps: 0.9,
  theta: 1.0,
  mode: "diurnal",

  yorpC: 0.2,
  yorpOn: true,

  time_kyr: 0,
  speed: 1.0,
  paused: false,
  showVectors: true,
};

export const useStore = create<State>((set) => ({
  p: { ...DEFAULT_PARAMS },
  set: (partial) => set((s) => ({ p: { ...s.p, ...partial } })),
  reset: () => set({ p: { ...DEFAULT_PARAMS } }),
}));
