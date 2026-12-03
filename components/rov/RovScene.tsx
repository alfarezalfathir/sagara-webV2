"use client";

import { useEffect, useRef, type ComponentRef } from "react";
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
      minDistance={1.5}
      maxDistance={7.0}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI * 0.72}
      autoRotate={autoRotate}
      autoRotateSpeed={0.85}
      onStart={() => {
        transitioning.current = false;
      }}
    />
  );
}

export interface RovSceneProps {
  focus: RovFocusTarget;
  thrusterBoost: boolean;
  autoRotate: boolean;
  resetCounter: number;
  modelUrl?: string;
}

export default function RovScene({
  focus,
  thrusterBoost,
  autoRotate,
  resetCounter,
  modelUrl,
}: RovSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [3.2, 1.8, 3.6], fov: 42, near: 0.1, far: 45 }}
      className="h-full w-full"
    >
      <color attach="background" args={["#040B14"]} />
      <fog attach="fog" args={["#040B14", 5.5, 14]} />

      {/* Deep-sea lighting rig */}
      <ambientLight intensity={0.45} color="#7DD3FC" />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.7}
        color="#E0F7FF"
        castShadow
      />
      <pointLight position={[-3, 1.5, -2.5]} intensity={1.3} color="#22D3EE" />
      <pointLight position={[2.2, -1.2, 2.5]} intensity={0.9} color="#FF5A1F" />

      {/* Subtle Seabed Sonar Grid */}
      <gridHelper
        args={[12, 24, "#155E75", "#0C1D33"]}
        position={[0, -1.25, 0]}
      />

      <RovModel thrusterBoost={thrusterBoost || focus === "thrusters"} modelUrl={modelUrl} />
      <RovBubbles count={110} />

      <CameraRig
        focus={focus}
        autoRotate={autoRotate}
        resetCounter={resetCounter}
      />
    </Canvas>
  );
}

