import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float waveA = sin(uv.x * 3.4 + uTime * 0.25 + uPointer.x * 0.6) * 0.5 + 0.5;
    float waveB = cos(uv.y * 2.8 - uTime * 0.18 + uPointer.y * 0.5) * 0.5 + 0.5;
    float blend = clamp(waveA * 0.55 + waveB * 0.45, 0.0, 1.0);

    vec3 midnight = vec3(0.024, 0.035, 0.075);
    vec3 electric = vec3(0.08, 0.22, 0.52);
    vec3 cyanGlow = vec3(0.06, 0.45, 0.58);
    vec3 violetGlow = vec3(0.28, 0.14, 0.52);

    vec3 color = mix(midnight, electric, smoothstep(0.15, 0.9, blend) * 0.35);
    float hotspot = exp(-distance(uv, vec2(0.68 + uPointer.x * 0.08, 0.52 + uPointer.y * 0.08)) * 3.1);
    color = mix(color, cyanGlow, hotspot * 0.28);

    float secondary = exp(-distance(uv, vec2(0.24 - uPointer.x * 0.05, 0.32)) * 2.6);
    color = mix(color, violetGlow, secondary * 0.26);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function ShaderBackdrop() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value += delta;
    materialRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.04);
  });

  return (
    <mesh position={[0, 0, -6]} scale={[24, 15, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}
