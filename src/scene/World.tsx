import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useStore } from "../app/store";
import { step } from "../physics/integrator";
import { Asteroid } from "./Asteroid";
import { OrbitPath } from "./OrbitPath";
import { Vectors } from "./Vectors";
import * as THREE from "three";

function SimulationLoop() {
  const { p, set } = useStore();
  const accRef = { current: 0 };

  useFrame((_, delta) => {
    if (p.paused) return;
    // delta is seconds; map to "years" for display
    // 1 real second ~ 200 years * speed (tweak as needed)
    const dtYears = delta * 200 * p.speed;
    const next = step(p, dtYears);
    set(next);

    // keep stable
    accRef.current += dtYears;
  });

  return null;
}

export function World() {
  const { p } = useStore();

  return (
    <Canvas style={{ width: "100%", height: "100%" }} camera={{ position: [0, 2.2, 6.0], fov: 50 }}>
      <color attach="background" args={["#05060a"]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 3, 2]} intensity={1.2} />

      <Stars radius={80} depth={50} count={3000} factor={2} fade />

      {/* Sun */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.35, 48, 48]} />
        <meshStandardMaterial emissive={new THREE.Color("#ffb300")} emissiveIntensity={2.5} color={"#111"} />
      </mesh>

      <OrbitPath a_AU={p.a_AU} e={p.e} />
      <Asteroid />
      <Vectors />

      <OrbitControls enablePan={false} />
      <SimulationLoop />
    </Canvas>
  );
}
