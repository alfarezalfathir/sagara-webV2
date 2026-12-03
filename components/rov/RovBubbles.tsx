"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BubbleSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  radius: number;
  phase: number;
}

// Deterministic PRNG so React 19 render/useMemo purity checks remain 100% pure
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function RovBubbles({ count = 110 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummyRef = useRef<THREE.Object3D | null>(null);

  const seeds = useMemo(() => {
    const rand = createSeededRandom(20260409);
    const list: BubbleSeed[] = [];
    for (let i = 0; i < count; i += 1) {
      list.push({
        x: (rand() - 0.5) * 9.5,
        y: (rand() - 0.5) * 5.2,
        z: (rand() - 0.5) * 9.5,
        speed: 0.25 + rand() * 0.55,
        radius: 0.015 + rand() * 0.032,
        phase: rand() * Math.PI * 2,
      });
    }
    return list;
  }, [count]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    if (!dummyRef.current) {
      dummyRef.current = new THREE.Object3D();
    }
    const dummy = dummyRef.current;

    const t = clock.getElapsedTime();
    for (let i = 0; i < seeds.length; i += 1) {
      const b = seeds[i];
      const span = 5.2;
      const yOffset = ((b.y + 2.6 + t * b.speed) % span) - 2.6;
      const swayX = Math.sin(t * 0.8 + b.phase) * 0.08;
      const swayZ = Math.cos(t * 0.7 + b.phase) * 0.08;

      dummy.position.set(b.x + swayX, yOffset, b.z + swayZ);
      dummy.scale.setScalar(b.radius);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshStandardMaterial
        color="#67E8F9"
        emissive="#22D3EE"
        emissiveIntensity={0.45}
        transparent
        opacity={0.42}
        roughness={0.1}
        metalness={0.1}
      />
    </instancedMesh>
  );
}

