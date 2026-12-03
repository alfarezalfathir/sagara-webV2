"use client";

import { Component, Suspense, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface RovModelProps {
  thrusterBoost?: boolean;
  modelUrl?: string;
}

interface ThrusterUnitProps {
  position: [number, number, number];
  rotation: [number, number, number];
  boost?: boolean;
  reverse?: boolean;
}

function ThrusterUnit({
  position,
  rotation,
  boost = false,
  reverse = false,
}: ThrusterUnitProps) {
  const rotorRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!rotorRef.current) return;
    const speed = (boost ? 24 : 9.5) * (reverse ? -1 : 1);
    rotorRef.current.rotation.z += delta * speed;
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Kort Nozzle Shroud */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.145, 0.145, 0.22, 24, 1, true]} />
        <meshStandardMaterial
          color="#0F172A"
          metalness={0.7}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Nozzle Rim Accent */}
      <mesh position={[0, 0, 0.1]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.145, 0.013, 10, 24]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#22D3EE"
          emissiveIntensity={0.35}
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
      {/* Motor Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.2, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Spinning 4-Blade Propeller */}
      <group ref={rotorRef}>
        {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((angle, idx) => (
          <mesh
            key={idx}
            rotation={[0, 0, angle]}
            position={[Math.cos(angle) * 0.065, Math.sin(angle) * 0.065, 0]}
          >
            <boxGeometry args={[0.095, 0.028, 0.012]} />
            <meshStandardMaterial
              color="#FF5A1F"
              emissive="#FF5A1F"
              emissiveIntensity={0.2}
              metalness={0.35}
              roughness={0.35}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function ProceduralRov({
  thrusterBoost = false,
}: {
  thrusterBoost?: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!rootRef.current) return;
    const t = clock.getElapsedTime();
    rootRef.current.position.y = Math.sin(t * 1.15) * 0.055;
    rootRef.current.rotation.z = Math.sin(t * 0.8) * 0.018;
    rootRef.current.rotation.x = Math.cos(t * 0.65) * 0.015;
  });

  return (
    <group ref={rootRef}>
      {/* Upper Buoyancy Syntactic Foam Hull (#FF5A1F) */}
      <mesh position={[0, 0.42, -0.02]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.26, 1.44]} />
        <meshStandardMaterial
          color="#FF5A1F"
          roughness={0.34}
          metalness={0.14}
        />
      </mesh>
      {/* Chamfered Top Fairing */}
      <mesh position={[0, 0.58, -0.04]} castShadow>
        <boxGeometry args={[0.96, 0.09, 1.24]} />
        <meshStandardMaterial
          color="#FF6F3C"
          roughness={0.3}
          metalness={0.18}
        />
      </mesh>
      {/* Top Grab Bars */}
      {[-0.46, 0.46].map((x) => (
        <mesh key={x} position={[x, 0.63, -0.02]}>
          <boxGeometry args={[0.04, 0.04, 1.16]} />
          <meshStandardMaterial color="#0F172A" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}

      {/* Main Anodized Aluminum Frame Rails */}
      {[-0.56, 0.56].map((x) =>
        [-0.28, 0.24].map((y) => (
          <mesh key={`rail-${x}-${y}`} position={[x, y, 0]} castShadow>
            <boxGeometry args={[0.055, 0.055, 1.48]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.82}
              roughness={0.25}
            />
          </mesh>
        ))
      )}

      {/* Frame Vertical Uprights */}
      {[-0.56, 0.56].map((x) =>
        [-0.68, 0.68].map((z) => (
          <mesh key={`post-${x}-${z}`} position={[x, -0.02, z]} castShadow>
            <boxGeometry args={[0.055, 0.58, 0.055]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        ))
      )}

      {/* Bottom Skid Plates */}
      {[-0.56, 0.56].map((x) => (
        <mesh key={`skid-${x}`} position={[x, -0.35, 0]}>
          <boxGeometry args={[0.09, 0.04, 1.56]} />
          <meshStandardMaterial color="#0F172A" metalness={0.7} roughness={0.4} />
        </mesh>
      ))}

      {/* Pressurized Main Electronics Cylinder */}
      <mesh position={[0, 0.02, -0.05]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 1.12, 32]} />
        <meshStandardMaterial
          color="#0C1D33"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {/* Translucent Acrylic Front Dome */}
      <mesh
        position={[0, 0.02, 0.52]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      >
        <sphereGeometry args={[0.265, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshPhysicalMaterial
          color="#67E8F9"
          transparent
          opacity={0.36}
          roughness={0.08}
          metalness={0.05}
          transmission={0.5}
          ior={1.49}
        />
      </mesh>
      {/* Front Dome Seal Flange */}
      <mesh position={[0, 0.02, 0.51]}>
        <torusGeometry args={[0.265, 0.022, 14, 36]} />
        <meshStandardMaterial color="#FF5A1F" metalness={0.5} roughness={0.35} />
      </mesh>
      {/* Internal Optical Camera Lens */}
      <mesh position={[0, 0.02, 0.58]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.13, 0.14, 24]} />
        <meshStandardMaterial color="#020617" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.02, 0.655]}>
        <circleGeometry args={[0.085, 24]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#22D3EE"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Dual Subsea LED Floodlights */}
      {[-0.4, 0.4].map((x) => (
        <group key={`led-${x}`} position={[x, 0.16, 0.68]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.075, 0.14, 16]} />
            <meshStandardMaterial
              color="#1E293B"
              metalness={0.85}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[0, 0, 0.075]}>
            <circleGeometry args={[0.052, 16]} />
            <meshStandardMaterial
              color="#E0F7FF"
              emissive="#22D3EE"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>
      ))}

      {/* Lower Battery Pod */}
      <mesh position={[0, -0.25, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.85, 24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.28} />
      </mesh>

      {/* Front Dual-Jaw Manipulator Arm */}
      <group position={[0, -0.26, 0.58]}>
        <mesh position={[0, 0, 0.14]}>
          <boxGeometry args={[0.08, 0.08, 0.34]} />
          <meshStandardMaterial
            color="#475569"
            metalness={0.82}
            roughness={0.25}
          />
        </mesh>
        {/* Jaw Left & Right */}
        <mesh position={[-0.075, 0, 0.36]} rotation={[0, -0.32, 0]}>
          <boxGeometry args={[0.032, 0.055, 0.22]} />
          <meshStandardMaterial color="#FF5A1F" metalness={0.45} roughness={0.3} />
        </mesh>
        <mesh position={[0.075, 0, 0.36]} rotation={[0, 0.32, 0]}>
          <boxGeometry args={[0.032, 0.055, 0.22]} />
          <meshStandardMaterial color="#FF5A1F" metalness={0.45} roughness={0.3} />
        </mesh>
      </group>

      {/* Stern Tether Connector */}
      <mesh position={[0, 0.14, -0.72]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.075, 0.2, 16]} />
        <meshStandardMaterial color="#FF5A1F" roughness={0.35} metalness={0.3} />
      </mesh>

      {/* 4x Vectored Horizontal Thrusters (45 deg) */}
      <ThrusterUnit
        position={[-0.7, 0.02, 0.45]}
        rotation={[0, -Math.PI / 4, 0]}
        boost={thrusterBoost}
      />
      <ThrusterUnit
        position={[0.7, 0.02, 0.45]}
        rotation={[0, Math.PI / 4, 0]}
        boost={thrusterBoost}
        reverse
      />
      <ThrusterUnit
        position={[-0.7, 0.02, -0.45]}
        rotation={[0, Math.PI / 4, 0]}
        boost={thrusterBoost}
        reverse
      />
      <ThrusterUnit
        position={[0.7, 0.02, -0.45]}
        rotation={[0, -Math.PI / 4, 0]}
        boost={thrusterBoost}
      />

      {/* 2x Vertical Heave Thrusters */}
      <ThrusterUnit
        position={[-0.38, 0.3, -0.02]}
        rotation={[Math.PI / 2, 0, 0]}
        boost={thrusterBoost}
      />
      <ThrusterUnit
        position={[0.38, 0.3, -0.02]}
        rotation={[Math.PI / 2, 0, 0]}
        boost={thrusterBoost}
        reverse
      />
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

export function RovModel({ thrusterBoost = false, modelUrl }: RovModelProps) {
  const envUrl = process.env.NEXT_PUBLIC_ROV_GLB_URL?.trim();
  const resolvedUrl = modelUrl?.trim() || envUrl;

  if (resolvedUrl) {
    return (
      <GlbErrorBoundary fallback={<ProceduralRov thrusterBoost={thrusterBoost} />}>
        <Suspense fallback={<ProceduralRov thrusterBoost={thrusterBoost} />}>
          <GlbRovAsset url={resolvedUrl} />
        </Suspense>
      </GlbErrorBoundary>
    );
  }

  return <ProceduralRov thrusterBoost={thrusterBoost} />;
}

