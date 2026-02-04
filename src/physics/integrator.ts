import { daDt_AU_per_Myr } from "./yarkovsky";
import { domegaDt_rad_per_yr, omegaFromProtHours, protHoursFromOmega } from "./yorp";
import type { Params } from "../app/store";

export function step(p: Params, dt_years: number): Params {
  // ---- Yarkovsky: update a ----
  const da_Myr = daDt_AU_per_Myr({
    a_AU: p.a_AU,
    D_m: p.D_m,
    rho: p.rho,
    A: p.A,
    eps: p.eps,
    theta: p.theta,
    obliquityDeg: p.obliquityDeg,
    prograde: p.prograde,
    mode: p.mode,
  });

  const da = da_Myr * (dt_years / 1e6);
  const aNew = Math.max(0.2, Math.min(6.0, p.a_AU + da));

  // ---- YORP: update spin rate -> Prot ----
  let ProtNew = p.Prot_h;
  if (p.yorpOn) {
    const omega = omegaFromProtHours(p.Prot_h);
    const domega_yr = domegaDt_rad_per_yr({ D_m: p.D_m, rho: p.rho, yorpC: p.yorpC });
    // domega_yr 是 (rad/s)/yr
    const omegaNew = Math.max(1e-7, omega + domega_yr * dt_years);
    ProtNew = Math.max(0.2, Math.min(200, protHoursFromOmega(omegaNew)));
  }

  return {
    ...p,
    a_AU: aNew,
    Prot_h: ProtNew,
    time_kyr: p.time_kyr + dt_years / 1e3,
  };
}
