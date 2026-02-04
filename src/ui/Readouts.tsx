import { useStore } from "../app/store";
import { daDt_AU_per_Myr } from "../physics/yarkovsky";

export function Readouts() {
  const { p } = useStore();
  const da = daDt_AU_per_Myr({
    a_AU: p.a_AU, D_m: p.D_m, rho: p.rho, A: p.A, eps: p.eps, theta: p.theta,
    obliquityDeg: p.obliquityDeg, prograde: p.prograde, mode: p.mode,
  });

  return (
    <div className="text-sm space-y-1">
      <div className="opacity-80">t = <span className="font-mono">{p.time_kyr.toFixed(2)}</span> kyr</div>
      <div>a = <span className="font-mono">{p.a_AU.toFixed(4)}</span> AU</div>
      <div>P<sub>rot</sub> = <span className="font-mono">{p.Prot_h.toFixed(2)}</span> h</div>
      <div>da/dt = <span className="font-mono">{da.toExponential(2)}</span> AU/Myr</div>
    </div>
  );
}
