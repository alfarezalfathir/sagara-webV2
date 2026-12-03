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

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function RovBubbles({ count = 120 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummyRef = useRef<THREE.Object3D | null>(null);

  const seeds = useMemo(() => {
    const rand = createSeededRandom(20260409);
    const list: BubbleSeed[] = [];
    for (let i = 0; i < count; i += 1) {
      list.push({
        x: (rand() - 0.5) * 10,
        y: (rand() - 0.5) * 5.6,
        z: (rand() - 0.5) * 10,
        speed: 0.22 + rand() * 0.48,
        radius: 0.012 + rand() * 0.026,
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
      const span = 5.6;
      const yOffset = ((b.y + 2.8 + t * b.speed) % span) - 2.8;
      const swayX = Math.sin(t * 0.75 + b.phase) * 0.09;
      const swayZ = Math.cos(t * 0.65 + b.phase) * 0.09;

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
        color="#5ED3D5"
        emissive="#329290"
        emissiveIntensity={0.5}
        transparent
        opacity={0.38}
        roughness={0.1}
        metalness={0.1}
      />
    </instancedMesh>
  );
}
