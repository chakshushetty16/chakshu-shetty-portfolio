import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useTabVisibility } from '../../hooks/useTabVisibility';
import { ShaderBackdrop } from './ShaderBackdrop';

interface GlobalScene3DProps {
  routeKey: string;
}

function routeTargetOffset(routeKey: string): [number, number, number] {
  if (routeKey === '/') return [2.15, 0.15, -0.4];
  if (routeKey.startsWith('/projects/campus')) return [2.55, 0.55, -1.2];
  if (routeKey === '/skills') return [-2.35, 0.25, -1.0];
  if (routeKey === '/about') return [2.4, -0.1, -0.9];
  return [2.25, 0.3, -1.1];
}

function AtmosphericParticles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.346) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 16;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 10;
      arr[i * 3 + 2] = ((s3 - Math.floor(s3)) - 0.5) * 7 - 2;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.025;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, state.pointer.y * 0.06, 0.03);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.042}
        color="#4f46e5"
        transparent
        opacity={0.38}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function LiquidChromeSculpture({ routeKey }: { routeKey: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const knotRef = useRef<THREE.Mesh>(null);
  const orbitARef = useRef<THREE.Mesh>(null);
  const orbitBRef = useRef<THREE.Mesh>(null);

  const targetPos = useMemo(() => routeTargetOffset(routeKey), [routeKey]);

  useFrame((state, delta) => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (groupRef.current) {
      const desiredX = targetPos[0] + state.pointer.x * 0.35 - scrollProgress * 0.65;
      const desiredY = targetPos[1] + state.pointer.y * 0.25 + Math.sin(scrollProgress * Math.PI) * 0.35;
      const desiredZ = targetPos[2] - scrollProgress * 0.5;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, desiredX, 0.045);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, desiredY, 0.045);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, desiredZ, 0.045);

      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.24 + scrollProgress * 0.85,
        0.04
      );
    }

    if (knotRef.current) {
      knotRef.current.rotation.z += delta * 0.08;
    }
    if (orbitARef.current) {
      orbitARef.current.rotation.z += delta * 0.24;
    }
    if (orbitBRef.current) {
      orbitBRef.current.rotation.z -= delta * 0.18;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.45}>
      <group ref={groupRef} position={targetPos}>
        {/* Primary liquid chrome procedural torus knot */}
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.88, 0.27, 140, 24, 2, 3]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            metalness={0.94}
            roughness={0.12}
            iridescence={1}
            iridescenceIOR={1.42}
            iridescenceThicknessRange={[180, 620]}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>

        {/* Precision cobalt wireframe cage */}
        <mesh scale={1.38}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Ultraviolet & cyan orbital satellites */}
        <mesh ref={orbitARef} rotation={[Math.PI / 2.5, 0.4, 0]}>
          <torusGeometry args={[1.68, 0.016, 12, 84]} />
          <meshStandardMaterial color="#6d28d9" emissive="#6d28d9" emissiveIntensity={0.45} />
        </mesh>

        <mesh ref={orbitBRef} rotation={[-Math.PI / 3.1, 0.5, 0]}>
          <torusGeometry args={[2.02, 0.012, 12, 96]} />
          <meshStandardMaterial color="#0891b2" emissive="#0891b2" emissiveIntensity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

export default function GlobalScene3D({ routeKey }: GlobalScene3DProps) {
  const reducedMotion = usePrefersReducedMotion();
  const tabVisible = useTabVisibility();
  const particleCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 220 : 480;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 45 }}
      frameloop={reducedMotion || !tabVisible ? 'demand' : 'always'}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      style={{ width: '100%', height: '100%' }}
    >
      <ShaderBackdrop />
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 5, 5]} intensity={2.1} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={1.8} color="#3b82f6" />
      <pointLight position={[3, -3, 2]} intensity={1.6} color="#ec4899" />

      <Environment resolution={128}>
        <Lightformer intensity={2.2} rotation-x={Math.PI / 2} position={[0, 4, -2]} scale={[10, 4, 1]} color="#e0f2fe" />
        <Lightformer intensity={1.8} rotation-y={Math.PI / 2} position={[-5, 1, 1]} scale={[6, 4, 1]} color="#ddd6fe" />
        <Lightformer intensity={1.5} rotation-y={-Math.PI / 2} position={[5, -1, 1]} scale={[6, 4, 1]} color="#fbcfe8" />
      </Environment>

      <AtmosphericParticles count={particleCount} />
      <LiquidChromeSculpture routeKey={routeKey} />

      {!reducedMotion ? (
        <Sparkles count={28} scale={[10, 6, 4]} size={1.6} speed={0.28} color="#2563eb" opacity={0.45} />
      ) : null}
    </Canvas>
  );
}
