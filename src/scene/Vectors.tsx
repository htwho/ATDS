import { useMemo } from "react";
import { useStore } from "../app/store";
import * as THREE from "three";
import { daDt_AU_per_Myr } from "../physics/yarkovsky";

function Arrow({ dir, origin, len }: { dir: THREE.Vector3; origin: THREE.Vector3; len: number }) {
  const arrow = useMemo(() => new THREE.ArrowHelper(dir.clone().normalize(), origin, len), [dir, origin, len]);
  return <primitive object={arrow} />;
}

export function Vectors() {
  const { p } = useStore();
  if (!p.showVectors) return null;

  const pos = new THREE.Vector3(p.a_AU, 0, 0);
  const toSun = new THREE.Vector3().subVectors(new THREE.Vector3(0, 0, 0), pos).normalize();
  const awaySun = toSun.clone().multiplyScalar(-1);

  // tangent direction along orbit at this point (roughly +Z for our ellipse orientation)
  const tangent = new THREE.Vector3(0, 0, 1);

  const daMyr = daDt_AU_per_Myr({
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

  const yarDir = tangent.clone().multiplyScalar(Math.sign(daMyr) || 1);

  // simple yorp torque dir (around spin axis) -> show as arrow along spin axis
  const spinAxis = new THREE.Vector3(
    Math.sin((p.obliquityDeg * Math.PI) / 180),
    Math.cos((p.obliquityDeg * Math.PI) / 180),
    0
  ).normalize();

  return (
    <group>
      {/* thermal emission (away from sun, from "afternoon" side conceptually) */}
      <Arrow dir={awaySun} origin={pos} len={0.6} />
      {/* yarkovsky along-track */}
      <Arrow dir={yarDir} origin={pos.clone().add(new THREE.Vector3(0, 0.15, 0))} len={0.7} />
      {/* yorp torque axis */}
      <Arrow dir={spinAxis.clone().multiplyScalar(Math.sign(p.yorpC) || 1)} origin={pos.clone().add(new THREE.Vector3(0, 0.35, 0))} len={0.55} />
    </group>
  );
}
