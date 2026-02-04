import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useStore } from "../app/store";
import { lagAngleRad } from "../physics/thermal";
import * as THREE from "three";

const vtx = `
varying vec3 vNormal;
varying vec3 vPos;
void main() {
  vNormal = normalize(normalMatrix * normal);
  vPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;

const frag = `
uniform vec3 uSunDir;     // world dir FROM asteroid TO sun (normalized)
uniform float uLag;       // radians
uniform float uObliq;     // radians
uniform float uHeat;      // 0..1
varying vec3 vNormal;
varying vec3 vPos;

float clamp01(float x){ return clamp(x, 0.0, 1.0); }

void main() {
  // build a local "longitude" proxy using tangent direction around spin axis
  vec3 spinAxis = normalize(vec3(sin(uObliq), cos(uObliq), 0.0)); // tilt in X-Y plane
  vec3 n = normalize(vNormal);

  // subsolar intensity
  float mu = dot(n, normalize(uSunDir));
  float day = max(mu, 0.0);

  // approximate local longitude sign using cross products
  vec3 east = normalize(cross(spinAxis, n));
  vec3 north = normalize(cross(n, east));

  // define a reference "noon direction" in the local tangent plane
  vec3 sunProj = normalize(normalize(uSunDir) - dot(normalize(uSunDir), n) * n);
  float lon = atan(dot(sunProj, east), dot(sunProj, north)); // [-pi, pi]

  // shift by lag (afternoon peak)
  float shifted = cos(lon - uLag);
  float therm = 0.15 + 0.85 * max(shifted, 0.0);

  float intensity = mix(day, therm, uHeat);
  vec3 cold = vec3(0.08, 0.10, 0.14);
  vec3 hot  = vec3(1.00, 0.55, 0.12);
  vec3 col = mix(cold, hot, clamp01(intensity));

  gl_FragColor = vec4(col, 1.0);
}
`;

export function Asteroid() {
  const { p } = useStore();
  const meshRef = useRef<THREE.Mesh>(null!);

  const mat = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: vtx,
      fragmentShader: frag,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(1, 0, 0) },
        uLag: { value: 0 },
        uObliq: { value: 0 },
        uHeat: { value: 0.7 },
      },
    });
  }, []);

  useFrame((_, delta) => {
    // orbit position: put asteroid on +X axis of orbit for MVP (you can add mean anomaly later)
    const a = p.a_AU;
    meshRef.current.position.set(a, 0, 0);

    // spin
    const spinRate = (2 * Math.PI) / (Math.max(0.2, p.Prot_h) * 3600); // rad/s
    meshRef.current.rotateOnAxis(new THREE.Vector3(0, 1, 0), spinRate * delta);

    // update shader uniforms
    const lag = lagAngleRad(p.theta);
    (mat.uniforms.uLag.value as number) = lag;
    (mat.uniforms.uObliq.value as number) = (p.obliquityDeg * Math.PI) / 180;

    // sun direction from asteroid to sun at origin
    const sunDir = new THREE.Vector3().subVectors(new THREE.Vector3(0, 0, 0), meshRef.current.position).normalize();
    (mat.uniforms.uSunDir.value as THREE.Vector3).copy(sunDir);

    // heat blend: larger theta -> more thermal emission look
    (mat.uniforms.uHeat.value as number) = Math.min(1, 0.35 + 0.55 * (p.theta / (1 + p.theta)));
  });

  return (
    <mesh ref={meshRef} material={mat}>
      <icosahedronGeometry args={[0.18, 2]} />
    </mesh>
  );
}
