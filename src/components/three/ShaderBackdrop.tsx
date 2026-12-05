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
  uniform float uScroll;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float w1 = sin(uv.x * 3.1 + uTime * 0.22 + uPointer.x * 0.45 + uScroll * 1.4) * 0.5 + 0.5;
    float w2 = cos(uv.y * 2.6 - uTime * 0.16 + uPointer.y * 0.35 - uScroll * 0.9) * 0.5 + 0.5;
    float wave = clamp(w1 * 0.55 + w2 * 0.45, 0.0, 1.0);

    vec3 warmIvory = vec3(0.980, 0.973, 0.961);
    vec3 warmSand  = vec3(0.953, 0.937, 0.910);
    vec3 softLav   = vec3(0.895, 0.880, 0.985);
    vec3 softCyan  = vec3(0.840, 0.945, 0.975);
    vec3 softRose  = vec3(0.975, 0.890, 0.935);

    vec3 color = mix(warmIvory, warmSand, smoothstep(0.15, 0.85, wave));

    float haloA = exp(-distance(uv, vec2(0.75 + uPointer.x * 0.06, 0.62 + uPointer.y * 0.06)) * 2.4);
    color = mix(color, softCyan, haloA * 0.55);

    float haloB = exp(-distance(uv, vec2(0.24 - uPointer.x * 0.05, 0.34)) * 2.2);
    color = mix(color, softLav, haloB * 0.5);

    float haloC = exp(-distance(uv, vec2(0.62, 0.22)) * 2.8);
    color = mix(color, softRose, haloC * 0.32);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export function ShaderBackdrop() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value += delta;
    materialRef.current.uniforms.uPointer.value.lerp(state.pointer, 0.04);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    materialRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uScroll.value,
      scrollProgress,
      0.06
    );
  });

  return (
    <mesh position={[0, 0, -7]} scale={[28, 18, 1]}>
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
