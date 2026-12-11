"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Compass, RotateCcw, Wind } from "lucide-react";
import { useLanguage } from "@/lib/i18n/useLanguage";
import type { RovFocusTarget } from "@/lib/types";
import { ROV_FOCUS_SPECS } from "./rov-specs";

const RovScene = dynamic(() => import("./RovScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#030C16] font-mono text-xs tracking-[0.22em] text-[#5ED3D5]">
      <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-[#5ED3D5]/30 border-t-[#FF5A1F]" />
      <span>LOADING 3D SUBSEA CHAMBER...</span>
    </div>
  ),
});

const FOCUS_ORDER: RovFocusTarget[] = [
  "overview",
  "dome",
  "buoyancy",
  "thrusters",
  "manipulator",
];

export function RovViewer({ modelUrl }: { modelUrl?: string }) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMountScene, setShouldMountScene] = useState(false);
  const [isInView, setIsInView] = useState(false);

  const [focus, setFocus] = useState<RovFocusTarget>("overview");
  const [thrusterBoost, setThrusterBoost] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetCounter, setResetCounter] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountScene(true);
          mountObserver.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    mountObserver.observe(el);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    viewObserver.observe(el);

    return () => {
      mountObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  const activeSpec = ROV_FOCUS_SPECS[focus];
  const activeCopy = t.garage.rovViewer.descriptions[focus];

  const handleReset = () => {
    setFocus("overview");
    setAutoRotate(true);
    setResetCounter((c) => c + 1);
  };

  return (
    <div
      ref={containerRef}
      className="grid overflow-hidden border-y border-[#5ED3D5]/25 bg-[#031120]/85 lg:grid-cols-12"
    >
      {/* Left Architectural Subsystem & Telemetry Rail (Unobstructed 3D Canvas!) */}
      <div className="order-2 flex flex-col justify-between border-t border-[#5ED3D5]/20 p-5 sm:p-8 lg:order-1 lg:col-span-4 lg:border-t-0 lg:border-r">
        <div>
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
            <span>{t.garage.rovViewer.componentsLabel}</span>
            <span className="text-[#FF5A1F]">{activeSpec.code}</span>
          </div>

          <div className="mt-5 divide-y divide-[#5ED3D5]/15 border-y border-[#5ED3D5]/15">
            {FOCUS_ORDER.map((key, idx) => {
              const spec = ROV_FOCUS_SPECS[key];
              const isSelected = key === focus;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFocus(key)}
                  className={`flex w-full items-center justify-between py-3 text-left transition-colors ${
                    isSelected
                      ? "text-[#EAF4F8]"
                      : "text-[#6CA1B4] hover:text-[#5ED3D5]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? "text-[#FF5A1F]" : "text-[#6CA1B4]"
                      }`}
                    >
                      0{idx}
                    </span>
                    <span className="font-display text-sm font-bold tracking-tight">
                      {spec.label}
                    </span>
                  </div>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-transform ${
                      isSelected ? "scale-125 bg-[#FF5A1F]" : "bg-[#5ED3D5]/30"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 pt-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-[#EAF4F8]">
            {activeCopy.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#9BC2D6] sm:text-sm">
            {activeCopy.description}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#5ED3D5]/15 pt-4 sm:grid-cols-3">
            {activeSpec.specs.map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6CA1B4]">
                  {item.label}
                </div>
                <div className="mt-1 font-mono text-[11px] font-medium text-[#EAF4F8]">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Full-Height Unobstructed 3D Viewport */}
      <div
        data-cursor="DRAG 3D"
        className="order-1 relative h-[360px] bg-[#030C16] sm:h-[520px] lg:order-2 lg:col-span-8 lg:h-[640px]"
      >
        {shouldMountScene ? (
          <RovScene
            focus={focus}
            thrusterBoost={thrusterBoost}
            autoRotate={autoRotate}
            resetCounter={resetCounter}
            paused={!isInView}
            modelUrl={modelUrl}
            onSelectFocus={setFocus}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#030C16] font-mono text-xs tracking-[0.2em] text-[#5ED3D5]">
            <span>{t.garage.rovViewer.standbyText}</span>
          </div>
        )}

        {/* Minimal Top-Right Controls */}
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 sm:right-6 sm:top-6 sm:gap-2">
          <button
            type="button"
            onClick={() => setThrusterBoost((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md transition-colors ${
              thrusterBoost
                ? "border border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#030C16]"
                : "border border-white/20 bg-[#030F1D]/80 text-[#EAF4F8] hover:border-[#5ED3D5]"
            }`}
          >
            <Wind className="h-3.5 w-3.5" />
            <span>
              {thrusterBoost
                ? t.garage.rovViewer.boostOn
                : t.garage.rovViewer.boostOff}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] backdrop-blur-md transition-colors ${
              autoRotate
                ? "border-[#5ED3D5]/55 bg-[#030F1D]/80 text-[#5ED3D5]"
                : "border-white/20 bg-[#030F1D]/80 text-[#9BC2D6]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{t.garage.rovViewer.orbit}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#030F1D]/80 text-[#EAF4F8] backdrop-blur-md transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            title={t.garage.rovViewer.resetTitle}
            aria-label={t.garage.rovViewer.resetAria}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom-left hint */}
        <div className="pointer-events-none absolute bottom-4 left-5 font-mono text-[10px] tracking-[0.06em] text-[#9BC2D6]">
          {t.garage.rovViewer.dragHint}
        </div>
      </div>
    </div>
  );
}
