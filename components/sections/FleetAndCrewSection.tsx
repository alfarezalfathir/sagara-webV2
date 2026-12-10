"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MarqueeBand } from "@/components/ui/MarqueeBand";
import { RevealText } from "@/components/ui/RevealText";
import type { TeamMember, Vehicle } from "@/lib/types";

interface FleetAndCrewSectionProps {
  vehicles: Vehicle[];
  members: TeamMember[];
  vehiclesSource: "supabase" | "fallback";
  membersSource: "supabase" | "fallback";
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

export function FleetAndCrewSection({
  vehicles,
  members,
  vehiclesSource,
  membersSource,
}: FleetAndCrewSectionProps) {
  const [expandedVehicleId, setExpandedVehicleId] = useState<string>(
    vehicles[0]?.id ?? ""
  );
  const [selectedDivision, setSelectedDivision] = useState<string>("All");

  const divisions = useMemo(() => {
    const unique = Array.from(new Set(members.map((m) => m.division)));
    return ["All", ...unique];
  }, [members]);

  const filteredMembers = useMemo(() => {
    if (selectedDivision === "All") return members;
    return members.filter((m) => m.division === selectedDivision);
  }, [members, selectedDivision]);

  return (
    <section
      id="fleet-index"
      className="relative pt-24 pb-24 sm:pt-32 sm:pb-32"
    >
      {/* Part A: Unboxed Full-Width Hairline Vehicle Ledger */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#5ED3D5]/25 pb-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              04 · BATHYPELAGIC LEDGER (70M)
            </div>
            <RevealText className="mt-2">
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#EAF4F8] sm:text-5xl">
                Armada{" "}
                <span className="font-serif font-normal italic text-[#7CAFDF]">
                  Wahana ROV
                </span>
              </h2>
            </RevealText>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7CAFDF]">
            {vehicles.length} UNIT ·{" "}
            {vehiclesSource === "supabase" ? "LIVE DATABASE" : "SPEC ARCHIVE"}
          </span>
        </div>

        <div className="divide-y divide-[#5ED3D5]/20 border-b border-[#5ED3D5]/20">
          {vehicles.map((vehicle, idx) => {
            const isOpen = expandedVehicleId === vehicle.id;
            return (
              <div key={vehicle.id} className="group">
                <button
                  type="button"
                  data-cursor="SPEC"
                  onClick={() =>
                    setExpandedVehicleId((prev) =>
                      prev === vehicle.id ? "" : vehicle.id
                    )
                  }
                  className="flex w-full items-center justify-between gap-3 px-2 py-5 text-left transition-colors duration-300 hover:bg-[#084E81]/40 sm:grid sm:grid-cols-12 sm:px-4 sm:py-7"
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
                        {vehicle.code} · {vehicle.year} · {vehicle.depthRating}
                      </div>
                    </div>
                  </div>
                  <div className="hidden font-mono text-xs text-[#6CA1B4] sm:col-span-2 sm:block">
                    {vehicle.code} · {vehicle.year}
                  </div>
                  <div className="hidden font-mono text-xs text-[#5ED3D5] md:col-span-2 md:block">
                    DEPTH {vehicle.depthRating}
                  </div>
                  <div className="flex shrink-0 items-center justify-end gap-2.5 sm:col-span-2 sm:gap-3">
                    <span
                      className={`rounded-full border px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusPillStyle(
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
                              MASS
                            </div>
                            <div className="mt-1 font-mono text-sm font-medium text-[#EAF4F8]">
                              {vehicle.weight}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6CA1B4]">
                              PROPULSION
                            </div>
                            <div className="mt-1 font-mono text-sm font-medium text-[#EAF4F8]">
                              {vehicle.thrusters}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6CA1B4]">
                              DIMENSIONS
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

      {/* Scroll-Driven Kinetic Marquee Separator */}
      <div className="my-20">
        <MarqueeBand />
      </div>

      {/* Part B: 2-Column Editorial Roster Ledger (Zero Generic Boxes!) */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#5ED3D5]/20 pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5ED3D5]">
              CREW DIRECTORY ·{" "}
              {membersSource === "supabase" ? "LIVE DATABASE" : "SQUAD ITENAS"}
            </div>
            <RevealText className="mt-2">
              <h3 className="font-display text-3xl font-bold tracking-tight text-[#EAF4F8] sm:text-4xl">
                Divisi &amp;{" "}
                <span className="font-serif font-normal italic text-[#5ED3D5]">
                  Tim Pengembang
                </span>
              </h3>
            </RevealText>
          </div>

          <div className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-[#5ED3D5]/25 bg-[#030C16]/75 p-1.5 sm:flex-wrap">
            {divisions.map((div) => {
              const active = div === selectedDivision;
              return (
                <button
                  key={div}
                  type="button"
                  onClick={() => setSelectedDivision(div)}
                  className={`relative shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#030C16] font-semibold"
                      : "text-[#9BC2D6] hover:text-[#EAF4F8]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="crewDivisionPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#5ED3D5]"
                    />
                  )}
                  <span className="relative z-10">{div}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-x-10 md:grid-cols-2">
          {filteredMembers.map((member, index) => (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
              className="group flex flex-col gap-2 border-b border-[#5ED3D5]/18 py-5 transition-colors hover:border-[#5ED3D5]/55 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#FF5A1F]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="font-display text-lg font-bold text-[#EAF4F8] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#5ED3D5]">
                    {member.name}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#9BC2D6] sm:text-sm">
                    {member.role}
                  </p>
                </div>
              </div>

              <div className="shrink-0 pl-8 text-left sm:pl-0 sm:text-right">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5ED3D5]">
                  {member.division}
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-[#6CA1B4]">
                  {member.major} · {member.batch}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
