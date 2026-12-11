"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/useLanguage";
import type { Vehicle } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface FleetLedgerSectionProps {
  vehicles: Vehicle[];
}

function statusPillStyle(status: string): string {
  switch (status.toUpperCase()) {
    case "ACTIVE":
      return "border-[#5ED3D5]/50 bg-[#5ED3D5]/15 text-[#5ED3D5]";
    case "STANDBY":
      return "border-[#FF5A1F]/50 bg-[#FF5A1F]/15 text-[#FF5A1F]";
    default:
      return "border-[#6CA1B4]/35 bg-[#04182B] text-[#6CA1B4]";
  }
}

export function FleetLedgerSection({ vehicles }: FleetLedgerSectionProps) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const depthBarRef = useRef<HTMLDivElement>(null);
  const [expandedVehicleId, setExpandedVehicleId] = useState<string>(
    vehicles[0]?.id ?? ""
  );

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (depthBarRef.current) {
        gsap.fromTo(
          depthBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      const rows = root.querySelectorAll(".fleet-row");
      if (rows.length > 0) {
        gsap.fromTo(
          rows,
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [vehicles.length]);

  return (
    <div
      id="fleet-index"
      ref={rootRef}
      className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
    >
      <div className="mb-8 flex items-center justify-between border-b border-[#5ED3D5]/20 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
        <span>{t.garage.fleet.ledgerHeading}</span>
        <span className="text-[#7CAFDF]">
          {vehicles.length} {t.garage.fleet.unitSuffix}
        </span>
      </div>

      {/* Hydrostatic Depth-Column Wrapper */}
      <div className="relative pl-4 sm:pl-6">
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#5ED3D5]/15"
        >
          <div
            ref={depthBarRef}
            className="h-full w-full bg-gradient-to-b from-[#5ED3D5] via-[#329290] to-[#FF5A1F]"
            style={{ willChange: "transform" }}
          />
        </div>

        <div className="divide-y divide-[#5ED3D5]/20 border-y border-[#5ED3D5]/20">
          {vehicles.map((vehicle, idx) => {
            const isOpen = expandedVehicleId === vehicle.id;
            return (
              <div key={vehicle.id} className="fleet-row group">
                <button
                  type="button"
                  data-cursor="SPEC"
                  onClick={() =>
                    setExpandedVehicleId((prev) =>
                      prev === vehicle.id ? "" : vehicle.id
                    )
                  }
                  className="flex w-full items-center justify-between gap-3 px-2 py-5 text-left transition-colors duration-300 hover:bg-[#084E81]/35 sm:grid sm:grid-cols-12 sm:px-4 sm:py-7"
                >
                  <div className="flex min-w-0 items-center gap-3 sm:contents">
                    <div className="shrink-0 font-mono text-xs text-[#FF5A1F] sm:col-span-1">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 sm:col-span-5">
                      <div className="truncate font-display text-xl font-bold tracking-tight text-[#EAF4F8] transition-transform duration-300 group-hover:translate-x-2.5 sm:text-4xl">
                        {vehicle.name}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[#6CA1B4] sm:hidden">
                        {vehicle.code} / {vehicle.year} / {vehicle.depthRating}
                      </div>
                    </div>
                  </div>
                  <div className="hidden font-mono text-xs text-[#6CA1B4] sm:col-span-2 sm:block">
                    {vehicle.code} / {vehicle.year}
                  </div>
                  <div className="hidden font-mono text-xs text-[#5ED3D5] md:col-span-2 md:block">
                    {vehicle.depthRating}
                  </div>
                  <div className="flex shrink-0 items-center justify-end gap-2.5 sm:col-span-2 sm:gap-3">
                    <span
                      className={`border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusPillStyle(
                        vehicle.status
                      )}`}
                    >
                      {vehicle.status}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 text-[#7CAFDF] transition-transform duration-300 ${
                        isOpen
                          ? "rotate-90 text-[#FF5A1F]"
                          : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5ED3D5]"
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-[#5ED3D5]/12 bg-[#04182B]/75"
                    >
                      <div className="grid gap-6 px-4 py-6 sm:px-8 sm:py-7 lg:grid-cols-12 lg:gap-8">
                        <p className="text-sm leading-relaxed text-[#EAF4F8]/85 lg:col-span-6">
                          {vehicle.description}
                        </p>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6CA1B4]">
                              {t.garage.fleet.weightLabel}
                            </div>
                            <div className="mt-1 font-mono text-sm font-medium text-[#EAF4F8]">
                              {vehicle.weight}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6CA1B4]">
                              {t.garage.fleet.propulsionLabel}
                            </div>
                            <div className="mt-1 font-mono text-sm font-medium text-[#EAF4F8]">
                              {vehicle.thrusters}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6CA1B4]">
                              {t.garage.fleet.dimensionsLabel}
                            </div>
                            <div className="mt-1 font-mono text-sm font-medium text-[#EAF4F8]">
                              {vehicle.dimensions}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
