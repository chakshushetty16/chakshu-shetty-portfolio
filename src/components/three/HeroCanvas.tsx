import { Float, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useTabVisibility } from '../../hooks/useTabVisibility';
import { ShaderBackdrop } from './ShaderBackdrop';

function ParticleLattice({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const seedB = Math.sin(i * 78.233) * 43758.5453;
      const seedC = Math.sin(i * 39.346) * 43758.5453;
      const randA = seedA - Math.floor(seedA);
      const randB = seedB - Math.floor(seedB);
      const randC = seedC - Math.floor(seedC);

      arr[i * 3] = (randA - 0.5) * 14;
      arr[i * 3 + 1] = (randB - 0.5) * 9;
      arr[i * 3 + 2] = (randC - 0.5) * 7 - 1.5;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      state.pointer.y * 0.08,
      0.04
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        color="#38bdf8"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function GeometricCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.28,
        0.05
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        2.35 + state.pointer.x * 0.35,
        0.04
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= delta * 0.14;
    }
  });

  return (
    <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
      <group ref={groupRef} position={[2.35, 0.1, -0.5]}>
        <mesh>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive="#2563eb"
            emissiveIntensity={0.45}
            metalness={0.78}
            roughness={0.22}
            flatShading
          />
        </mesh>

        <mesh scale={1.18}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[1.72, 0.018, 12, 72]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.7} />
        </mesh>

        <mesh ref={outerRingRef} rotation={[-Math.PI / 3.2, 0.45, 0]}>
          <torusGeometry args={[2.12, 0.012, 12, 84]} />
          <meshBasicMaterial color="#ec4899" transparent opacity={0.42} />
        </mesh>
      </group>
    </Float>
  );
}

export default function HeroCanvas() {
  const reducedMotion = usePrefersReducedMotion();
  const tabVisible = useTabVisibility();

  const particleCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 280 : 620;

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 5.6], fov: 46 }}
      frameloop={reducedMotion || !tabVisible ? 'demand' : 'always'}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      style={{ width: '100%', height: '100%' }}
    >
      <ShaderBackdrop />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 5]} intensity={1.8} color="#38bdf8" />
      <pointLight position={[-4, -2, 2]} intensity={1.5} color="#a855f7" />
      <ParticleLattice count={particleCount} />
      <GeometricCore />
      {!reducedMotion ? (
        <Sparkles count={36} scale={[9, 5, 4]} size={1.8} speed={0.35} color="#22d3ee" />
      ) : null}
    </Canvas>
  );
}
