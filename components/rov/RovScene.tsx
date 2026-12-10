"use client";

import { useEffect, useRef, useState, type ComponentRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { RovFocusTarget } from "@/lib/types";
import { ROV_FOCUS_SPECS } from "./rov-specs";
import { RovBubbles } from "./RovBubbles";
import { RovModel } from "./RovModel";

interface CameraRigProps {
  focus: RovFocusTarget;
  autoRotate: boolean;
  resetCounter: number;
}

function CameraRig({ focus, autoRotate, resetCounter }: CameraRigProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const desiredPos = useRef(new THREE.Vector3(...ROV_FOCUS_SPECS[focus].cameraPos));
  const desiredTarget = useRef(new THREE.Vector3(...ROV_FOCUS_SPECS[focus].target));
  const transitioning = useRef(false);

  useEffect(() => {
    const spec = ROV_FOCUS_SPECS[focus];
    desiredPos.current.set(...spec.cameraPos);
    desiredTarget.current.set(...spec.target);
    transitioning.current = true;
  }, [focus, resetCounter]);

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (transitioning.current) {
      const step = 1 - Math.exp(-delta * 4.5);
      state.camera.position.lerp(desiredPos.current, step);
      controls.target.lerp(desiredTarget.current, step);

      if (
        state.camera.position.distanceTo(desiredPos.current) < 0.025 &&
        controls.target.distanceTo(desiredTarget.current) < 0.025
      ) {
        transitioning.current = false;
      }
    }

    controls.autoRotate = transitioning.current ? false : autoRotate;
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={1.55}
      maxDistance={6.8}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI * 0.72}
      autoRotate={autoRotate}
      autoRotateSpeed={0.75}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}

function SonarFloorRings() {
  return (
    <group position={[0, -1.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {[1.1, 2.0, 3.0, 4.2].map((radius, idx) => (
        <mesh key={radius}>
          <ringGeometry args={[radius - 0.012, radius, 64]} />
          <meshBasicMaterial
            color="#5ED3D5"
            transparent
            opacity={0.22 - idx * 0.04}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

export interface RovSceneProps {
  focus: RovFocusTarget;
  thrusterBoost: boolean;
  autoRotate: boolean;
  resetCounter: number;
  paused?: boolean;
  modelUrl?: string;
  onSelectFocus: (focus: RovFocusTarget) => void;
}

export default function RovScene({
  focus,
  thrusterBoost,
  autoRotate,
  resetCounter,
  paused = false,
  modelUrl,
  onSelectFocus,
}: RovSceneProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <Canvas
      frameloop={paused ? "never" : "always"}
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      gl={{ powerPreference: "high-performance", antialias: !isMobile }}
      camera={{ position: [3.25, 1.55, 3.35], fov: 40, near: 0.1, far: 45 }}
      className="h-full w-full"
    >
      <color attach="background" args={["#030C16"]} />
      <fog attach="fog" args={["#030C16", 5.2, 13.5]} />

      {/* Dramatic Subsea Studio Lighting */}
      <ambientLight intensity={0.42} color="#7CAFDF" />
      <directionalLight
        position={[3.5, 6, 4.5]}
        intensity={1.8}
        color="#EAF4F8"
        castShadow={!isMobile}
      />
      <pointLight position={[-3.2, 1.6, -2.6]} intensity={1.6} color="#5ED3D5" />
      <pointLight position={[2.6, 0.8, 2.8]} intensity={1.1} color="#084E81" />
      <pointLight position={[0, -1.4, 2.2]} intensity={0.75} color="#FF5A1F" />

      <SonarFloorRings />

      <RovModel
        thrusterBoost={thrusterBoost || focus === "thrusters"}
        modelUrl={modelUrl}
        activeFocus={focus}
        onSelectFocus={onSelectFocus}
      />
      <RovBubbles count={isMobile ? 24 : 48} />

      <CameraRig
        focus={focus}
        autoRotate={autoRotate}
        resetCounter={resetCounter}
      />
    </Canvas>
  );
}
