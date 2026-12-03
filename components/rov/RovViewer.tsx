"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Compass, Cpu, Eye, Gauge, RotateCcw, Wind } from "lucide-react";
import type { RovFocusTarget } from "@/lib/types";
import { ROV_FOCUS_SPECS } from "./rov-specs";

const RovScene = dynamic(() => import("./RovScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#040B14] font-mono text-xs tracking-[0.2em] text-[#22D3EE]">
      <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#22D3EE]/30 border-t-[#FF5A1F]" />
      <span>INITIALIZING 3D TELEMETRY VIEWPORT...</span>
    </div>
  ),
});

const FOCUS_ORDER: RovFocusTarget[] = [
  "overview",
  "dome",
  "thrusters",
  "buoyancy",
  "manipulator",
];

export function RovViewer({ modelUrl }: { modelUrl?: string }) {
  const [focus, setFocus] = useState<RovFocusTarget>("overview");
  const [thrusterBoost, setThrusterBoost] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetCounter, setResetCounter] = useState(0);

  const activeSpec = ROV_FOCUS_SPECS[focus];

  const handleReset = () => {
    setFocus("overview");
    setAutoRotate(true);
    setResetCounter((c) => c + 1);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* 3D Canvas Viewport */}
      <div className="relative h-[440px] overflow-hidden border border-[#94D2EB]/20 bg-[#040B14] sm:h-[520px] lg:col-span-8">
        <RovScene
          focus={focus}
          thrusterBoost={thrusterBoost}
          autoRotate={autoRotate}
          resetCounter={resetCounter}
          modelUrl={modelUrl}
        />

        {/* Top-left HUD tag */}
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 border border-[#94D2EB]/20 bg-[#040B14]/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E6F1F8] backdrop-blur-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#22D3EE]" />
          <span>LIVE R3F // {activeSpec.code}</span>
        </div>

        {/* Top-right viewport controls */}
        <div className="absolute right-4 top-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setThrusterBoost((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors backdrop-blur-sm ${
              thrusterBoost
                ? "border-[#FF5A1F] bg-[#FF5A1F]/20 text-[#FF5A1F]"
                : "border-[#94D2EB]/20 bg-[#040B14]/80 text-[#8EA8BD] hover:text-[#E6F1F8]"
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            <span>{thrusterBoost ? "Boost ON" : "Thruster Boost"}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors backdrop-blur-sm ${
              autoRotate
                ? "border-[#22D3EE]/50 bg-[#22D3EE]/15 text-[#22D3EE]"
                : "border-[#94D2EB]/20 bg-[#040B14]/80 text-[#8EA8BD] hover:text-[#E6F1F8]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Orbit</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 border border-[#94D2EB]/20 bg-[#040B14]/80 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8EA8BD] backdrop-blur-sm transition-colors hover:border-[#FF5A1F] hover:text-[#E6F1F8]"
            title="Reset Kamera"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Bottom-left drag hint */}
        <div className="pointer-events-none absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8EA8BD]/80">
          DRAG TO ORBIT // SCROLL TO ZOOM // SELECT SUBSYSTEM →
        </div>
      </div>

      {/* Subsystem Focus Buttons & Telemetry Card */}
      <div className="flex flex-col justify-between gap-4 border border-[#94D2EB]/20 bg-[#071324]/90 p-5 lg:col-span-4">
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-[#94D2EB]/15 pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8EA8BD]">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-3.5 w-3.5 text-[#22D3EE]" />
              Subsystem Focus
            </span>
            <span className="text-[#FF5A1F]">{activeSpec.code}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
            {FOCUS_ORDER.map((key) => {
              const spec = ROV_FOCUS_SPECS[key];
              const isSelected = key === focus;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFocus(key)}
                  className={`flex flex-col items-start border px-3 py-2.5 text-left transition-all ${
                    isSelected
                      ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#E6F1F8]"
                      : "border-[#94D2EB]/15 bg-[#040B14]/70 text-[#8EA8BD] hover:border-[#22D3EE]/50 hover:text-[#E6F1F8]"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#FF5A1F]">
                    {spec.code}
                  </span>
                  <span className="mt-0.5 font-display text-xs font-medium">
                    {spec.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Subsystem Detail */}
        <motion.div
          key={activeSpec.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="border-t border-[#94D2EB]/15 pt-4"
        >
          <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#22D3EE]">
            <Cpu className="h-3.5 w-3.5" />
            <span>ACTIVE INSPECTION</span>
          </div>
          <h3 className="font-display text-lg font-semibold text-[#E6F1F8]">
            {activeSpec.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#8EA8BD]">
            {activeSpec.description}
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#94D2EB]/15 pt-3">
            {activeSpec.specs.map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8EA8BD]">
                  {item.label}
                </div>
                <div className="mt-0.5 font-mono text-xs font-medium text-[#E6F1F8]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border border-[#94D2EB]/15 bg-[#040B14]/80 px-3 py-2 font-mono text-[10px] text-[#8EA8BD]">
            <span className="inline-flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5 text-[#FF5A1F]" />
              GLB ASSET READY
            </span>
            <span className="text-[#22D3EE]">NEXT_PUBLIC_ROV_GLB_URL</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

