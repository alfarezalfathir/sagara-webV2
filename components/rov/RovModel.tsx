"use client";

import { Component, Suspense, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { RovFocusTarget } from "@/lib/types";
import { ROV_FOCUS_SPECS } from "./rov-specs";

interface RovModelProps {
  thrusterBoost?: boolean;
  modelUrl?: string;
  activeFocus?: RovFocusTarget;
  onSelectFocus?: (focus: RovFocusTarget) => void;
}

interface ThrusterUnitProps {
  position: [number, number, number];
  rotation: [number, number, number];
  boost?: boolean;
  reverse?: boolean;
  scale?: number;
}

function ThrusterUnit({
  position,
  rotation,
  boost = false,
  reverse = false,
  scale = 1,
}: ThrusterUnitProps) {
  const rotorRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!rotorRef.current) return;
    const speed = (boost ? 26 : 10) * (reverse ? -1 : 1);
    rotorRef.current.rotation.z += delta * speed;
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Kort Nozzle Shroud */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.145, 0.145, 0.2, 24, 1, true]} />
        <meshStandardMaterial
          color="#0F1722"
          metalness={0.7}
          roughness={0.32}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Teal Rim Ring */}
      <mesh position={[0, 0, 0.095]}>
        <torusGeometry args={[0.145, 0.014, 10, 24]} />
        <meshStandardMaterial
          color="#5ED3D5"
          emissive="#329290"
          emissiveIntensity={0.4}
          metalness={0.45}
          roughness={0.3}
        />
      </mesh>
      {/* Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.044, 0.044, 0.19, 16]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Spinning 3-Blade Propeller (CAD Lime/Teal-accented) */}
      <group ref={rotorRef}>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, idx) => (
          <mesh
            key={idx}
            rotation={[0, 0, angle]}
            position={[Math.cos(angle) * 0.068, Math.sin(angle) * 0.068, 0]}
          >
            <boxGeometry args={[0.095, 0.032, 0.012]} />
            <meshStandardMaterial
              color="#34D399"
              emissive="#329290"
              emissiveIntensity={0.3}
              metalness={0.25}
              roughness={0.35}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

const HOTSPOT_KEYS: RovFocusTarget[] = [
  "dome",
  "buoyancy",
  "thrusters",
  "manipulator",
];

export function ProceduralRov({
  thrusterBoost = false,
  activeFocus = "overview",
  onSelectFocus,
}: {
  thrusterBoost?: boolean;
  activeFocus?: RovFocusTarget;
  onSelectFocus?: (focus: RovFocusTarget) => void;
}) {
  const rootRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!rootRef.current) return;
    const t = clock.getElapsedTime();
    rootRef.current.position.y = Math.sin(t * 1.1) * 0.05;
    rootRef.current.rotation.z = Math.sin(t * 0.75) * 0.016;
    rootRef.current.rotation.x = Math.cos(t * 0.6) * 0.012;
  });

  return (
    <group ref={rootRef}>
      {/* TWIN SPLIT ORANGE BUOYANCY PONTOONS (Signature Sagara Silhouette) */}
      {[-0.43, 0.43].map((x) => (
        <group key={`pontoon-${x}`} position={[x, 0.34, -0.04]}>
          {/* Main Orange Buoyancy Pod */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.36, 0.24, 1.38]} />
            <meshStandardMaterial
              color="#FF5A1F"
              roughness={0.32}
              metalness={0.14}
            />
          </mesh>
          {/* Tapered Top Cap */}
          <mesh position={[0, 0.135, 0]} castShadow>
            <boxGeometry args={[0.28, 0.045, 1.24]} />
            <meshStandardMaterial
              color="#FF723D"
              roughness={0.28}
              metalness={0.15}
            />
          </mesh>
          {/* Front Bevel */}
          <mesh position={[0, 0.01, 0.71]} rotation={[0.35, 0, 0]}>
            <boxGeometry args={[0.33, 0.19, 0.12]} />
            <meshStandardMaterial
              color="#FF5A1F"
              roughness={0.32}
              metalness={0.14}
            />
          </mesh>
          {/* Side Accent Plate */}
          <mesh position={[x > 0 ? 0.185 : -0.185, 0.01, 0.28]}>
            <boxGeometry args={[0.015, 0.12, 0.26]} />
            <meshStandardMaterial color="#EAF4F8" roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* CENTRAL EXPOSED ACRYLIC PRESSURE CYLINDER (Between Pontoons) */}
      <mesh
        position={[0, 0.16, -0.02]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.215, 0.215, 1.16, 32]} />
        <meshPhysicalMaterial
          color="#BAE6FD"
          transparent
          opacity={0.42}
          roughness={0.08}
          metalness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      {/* Internal Electronics Core inside Cylinder */}
      <mesh position={[0, 0.16, -0.06]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.155, 0.155, 0.96, 24]} />
        <meshStandardMaterial
          color="#084E81"
          metalness={0.65}
          roughness={0.32}
        />
      </mesh>
      {/* Aluminum Bulkhead Collars */}
      {[-0.58, 0.54].map((z) => (
        <mesh key={`collar-${z}`} position={[0, 0.16, z]}>
          <torusGeometry args={[0.218, 0.022, 12, 32]} />
          <meshStandardMaterial
            color="#FF5A1F"
            metalness={0.45}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* HEMISPHERICAL FRONT ACRYLIC DOME (Facing +Z) */}
      <mesh
        position={[0, 0.16, 0.56]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <sphereGeometry args={[0.215, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#5ED3D5"
          transparent
          opacity={0.36}
          roughness={0.06}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>
      {/* Inner Orange Camera Gimbal & Glowing Cyan Optical Lens */}
      <mesh position={[0, 0.16, 0.59]}>
        <boxGeometry args={[0.15, 0.13, 0.1]} />
        <meshStandardMaterial color="#FF5A1F" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.16, 0.65]}>
        <circleGeometry args={[0.058, 24]} />
        <meshStandardMaterial
          color="#5ED3D5"
          emissive="#5ED3D5"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* SCULPTED DARK CARBON OPEN SIDE FRAMES */}
      {[-0.63, 0.63].map((x) => (
        <group key={`sideframe-${x}`} position={[x, -0.02, 0]}>
          {/* Top Arch Rail */}
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.045, 0.075, 1.38]} />
            <meshStandardMaterial
              color="#111924"
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>
          {/* Bottom Arch Rail */}
          <mesh position={[0, -0.38, 0]}>
            <boxGeometry args={[0.045, 0.075, 1.46]} />
            <meshStandardMaterial
              color="#111924"
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>
          {/* Front & Rear Angled Struts */}
          <mesh position={[0, 0.02, 0.66]} rotation={[0.18, 0, 0]}>
            <boxGeometry args={[0.045, 0.84, 0.085]} />
            <meshStandardMaterial
              color="#182230"
              metalness={0.75}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0.02, -0.66]} rotation={[-0.18, 0, 0]}>
            <boxGeometry args={[0.045, 0.84, 0.085]} />
            <meshStandardMaterial
              color="#182230"
              metalness={0.75}
              roughness={0.3}
            />
          </mesh>
          {/* Center Rib */}
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.042, 0.78, 0.1]} />
            <meshStandardMaterial
              color="#182230"
              metalness={0.75}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}

      {/* Cross Braces Connecting Left & Right Carbon Frames */}
      {[-0.58, 0.58].map((z) => (
        <mesh key={`brace-${z}`} position={[0, -0.38, z]}>
          <boxGeometry args={[1.28, 0.055, 0.08]} />
          <meshStandardMaterial
            color="#1E293B"
            metalness={0.75}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* TWIN LOWER ORANGE PERFORATED BALLAST / BATTERY SKIDS */}
      {[-0.43, 0.43].map((x) => (
        <group key={`skid-${x}`} position={[x, -0.35, -0.06]}>
          <mesh castShadow>
            <boxGeometry args={[0.26, 0.16, 1.06]} />
            <meshStandardMaterial
              color="#FF5A1F"
              roughness={0.35}
              metalness={0.14}
            />
          </mesh>
          {/* Simulated Skid Holes */}
          {[-0.28, 0, 0.28].map((z) => (
            <mesh
              key={`hole-${z}`}
              position={[x > 0 ? 0.132 : -0.132, 0, z]}
              rotation={[0, Math.PI / 2, 0]}
            >
              <circleGeometry args={[0.04, 16]} />
              <meshStandardMaterial color="#030C16" />
            </mesh>
          ))}
        </group>
      ))}

      {/* EXTENDED FORWARD MANIPULATOR ARM BOOM & DUAL-JAW GRIPPER */}
      <group position={[0, -0.28, 0.36]}>
        {/* Mounting Base */}
        <mesh position={[0, 0.02, 0.05]}>
          <boxGeometry args={[0.2, 0.12, 0.36]} />
          <meshStandardMaterial
            color="#1E293B"
            metalness={0.75}
            roughness={0.3}
          />
        </mesh>
        {/* Long Forward Orange Boom */}
        <mesh position={[0, 0, 0.48]} castShadow>
          <boxGeometry args={[0.11, 0.095, 0.72]} />
          <meshStandardMaterial
            color="#FF5A1F"
            roughness={0.32}
            metalness={0.16}
          />
        </mesh>
        {/* Articulated Wrist Block */}
        <mesh position={[0, 0, 0.86]}>
          <boxGeometry args={[0.14, 0.08, 0.1]} />
          <meshStandardMaterial color="#0F172A" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Left & Right Gripper Jaws */}
        <mesh position={[-0.075, 0, 1.02]} rotation={[0, -0.28, 0]}>
          <boxGeometry args={[0.036, 0.055, 0.26]} />
          <meshStandardMaterial
            color="#FF723D"
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0.075, 0, 1.02]} rotation={[0, 0.28, 0]}>
          <boxGeometry args={[0.036, 0.055, 0.26]} />
          <meshStandardMaterial
            color="#FF723D"
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>
      </group>

      {/* 6x VECTORED THRUSTERS (4 Horizontal + 2 Vertical) */}
      <ThrusterUnit
        position={[-0.35, -0.02, 0.42]}
        rotation={[0, -Math.PI / 4, 0]}
        boost={thrusterBoost}
        scale={0.86}
      />
      <ThrusterUnit
        position={[0.35, -0.02, 0.42]}
        rotation={[0, Math.PI / 4, 0]}
        boost={thrusterBoost}
        reverse
        scale={0.86}
      />
      <ThrusterUnit
        position={[-0.38, -0.02, -0.44]}
        rotation={[0, Math.PI / 4, 0]}
        boost={thrusterBoost}
        reverse
        scale={0.88}
      />
      <ThrusterUnit
        position={[0.38, -0.02, -0.44]}
        rotation={[0, -Math.PI / 4, 0]}
        boost={thrusterBoost}
        scale={0.88}
      />
      {/* 2x Vertical Heave Thrusters */}
      <ThrusterUnit
        position={[-0.76, 0.2, -0.04]}
        rotation={[Math.PI / 2, 0, 0]}
        boost={thrusterBoost}
        scale={0.84}
      />
      <ThrusterUnit
        position={[0.76, 0.2, -0.04]}
        rotation={[Math.PI / 2, 0, 0]}
        boost={thrusterBoost}
        reverse
        scale={0.84}
      />

      {/* INTERACTIVE 3D CLICKABLE SUBSYSTEM HOTSPOTS */}
      {onSelectFocus &&
        HOTSPOT_KEYS.map((key) => {
          const spec = ROV_FOCUS_SPECS[key];
          if (!spec.hotspotPos) return null;
          const isSelected = activeFocus === key;
          return (
            <Html
              key={key}
              position={spec.hotspotPos}
              center
              distanceFactor={6}
              zIndexRange={[10, 0]}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectFocus(key);
                }}
                className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] backdrop-blur-md transition-all ${
                  isSelected
                    ? "border-[#FF5A1F] bg-[#FF5A1F] text-[#030C16] font-semibold scale-105 shadow-[0_0_20px_rgba(255,90,31,0.55)]"
                    : "border-[#5ED3D5]/55 bg-[#030C16]/80 text-[#EAF4F8] hover:border-[#FF5A1F] hover:scale-105"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-[#030C16]" : "bg-[#5ED3D5]"
                  }`}
                />
                <span>{spec.label}</span>
              </button>
            </Html>
          );
        })}
    </group>
  );
}

function GlbRovAsset({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

interface GlbErrorBoundaryState {
  hasError: boolean;
}

class GlbErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  GlbErrorBoundaryState
> {
  state: GlbErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): GlbErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function RovModel({
  thrusterBoost = false,
  modelUrl,
  activeFocus = "overview",
  onSelectFocus,
}: RovModelProps) {
  const envUrl = process.env.NEXT_PUBLIC_ROV_GLB_URL?.trim();
  const resolvedUrl = modelUrl?.trim() || envUrl;

  if (resolvedUrl) {
    return (
      <GlbErrorBoundary
        fallback={
          <ProceduralRov
            thrusterBoost={thrusterBoost}
            activeFocus={activeFocus}
            onSelectFocus={onSelectFocus}
          />
        }
      >
        <Suspense
          fallback={
            <ProceduralRov
              thrusterBoost={thrusterBoost}
              activeFocus={activeFocus}
              onSelectFocus={onSelectFocus}
            />
          }
        >
          <GlbRovAsset url={resolvedUrl} />
        </Suspense>
      </GlbErrorBoundary>
    );
  }

  return (
    <ProceduralRov
      thrusterBoost={thrusterBoost}
      activeFocus={activeFocus}
      onSelectFocus={onSelectFocus}
    />
  );
}
