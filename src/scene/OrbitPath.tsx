import { Line } from "@react-three/drei";
import * as THREE from "three";

function orbitPoints(a: number, e: number, n = 256) {
  // Scale: 1 AU -> 1 unit (you can change to 2 units for bigger)
  const pts: THREE.Vector3[] = [];
  const b = a * Math.sqrt(1 - e * e);
  const focus = a * e; // focus offset along x for ellipse

  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI * 2;
    const x = a * Math.cos(t) - focus;
    const z = b * Math.sin(t);
    pts.push(new THREE.Vector3(x, 0, z));
  }
  return pts;
}

export function OrbitPath({ a_AU, e }: { a_AU: number; e: number }) {
  const pts = orbitPoints(a_AU, e);
  return (
    <group>
      <Line points={pts} lineWidth={1} />
    </group>
  );
}
