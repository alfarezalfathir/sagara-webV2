"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Cpu, Layers, Users } from "lucide-react";
import type { TeamMember, Vehicle } from "@/lib/types";

interface FleetAndCrewSectionProps {
  vehicles: Vehicle[];
  members: TeamMember[];
  vehiclesSource: "supabase" | "fallback";
  membersSource: "supabase" | "fallback";
}

function statusBadgeClasses(status: string): string {
  switch (status.toUpperCase()) {
    case "ACTIVE":
      return "border-[#22D3EE]/40 bg-[#22D3EE]/15 text-[#22D3EE]";
    case "STANDBY":
      return "border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FF5A1F]";
    default:
      return "border-[#94D2EB]/25 bg-[#0C1D33] text-[#8EA8BD]";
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
      className="relative border-b border-[#94D2EB]/15 bg-[#040B14] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: Vehicle Structural Index */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-[#94D2EB]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF5A1F]">
              03 // STRUCTURAL FLEET &amp; DIVISION INDEX
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E6F1F8] sm:text-4xl">
              ARMADA WAHANA ROV
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 border border-[#94D2EB]/20 bg-[#071324] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8EA8BD]">
            <Layers className="h-3.5 w-3.5 text-[#22D3EE]" />
            <span>
              {vehicles.length} UNITS //{" "}
              {vehiclesSource === "supabase" ? "LIVE SUPABASE" : "LOCAL SPEC ARCHIVE"}
            </span>
          </div>
        </motion.div>

        <div className="border border-[#94D2EB]/20 bg-[#071324]/60">
          <div className="hidden grid-cols-12 border-b border-[#94D2EB]/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8EA8BD] md:grid">
            <div className="col-span-2">CODE</div>
            <div className="col-span-4">VEHICLE DESIGNATION</div>
            <div className="col-span-2">YEAR</div>
            <div className="col-span-2">DEPTH RATING</div>
            <div className="col-span-2 text-right">STATUS</div>
          </div>

          {vehicles.map((vehicle) => {
            const isOpen = expandedVehicleId === vehicle.id;
            return (
              <div
                key={vehicle.id}
                className="border-b border-[#94D2EB]/15 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedVehicleId((prev) =>
                      prev === vehicle.id ? "" : vehicle.id
                    )
                  }
                  className="grid w-full grid-cols-2 items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-[#0C1D33]/70 md:grid-cols-12"
                >
                  <div className="font-mono text-xs font-medium text-[#FF5A1F] md:col-span-2">
                    {vehicle.code}
                  </div>
                  <div className="font-display text-lg font-semibold text-[#E6F1F8] md:col-span-4">
                    {vehicle.name}
                  </div>
                  <div className="font-mono text-xs text-[#8EA8BD] md:col-span-2">
                    {vehicle.year}
                  </div>
                  <div className="font-mono text-xs text-[#22D3EE] md:col-span-2">
                    {vehicle.depthRating}
                  </div>
                  <div className="col-span-2 flex items-center justify-end gap-3">
                    <span
                      className={`border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] ${statusBadgeClasses(
                        vehicle.status
                      )}`}
                    >
                      {vehicle.status}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#8EA8BD] transition-transform ${
                        isOpen ? "rotate-180 text-[#FF5A1F]" : ""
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
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden border-t border-[#94D2EB]/10 bg-[#040B14]/70"
                    >
                      <div className="grid gap-6 p-5 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                          <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#22D3EE]">
                            <Cpu className="h-3.5 w-3.5" />
                            <span>ENGINEERING BRIEF</span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#8EA8BD]">
                            {vehicle.description}
                          </p>
                        </div>
                        <div className="grid grid-cols-3 gap-4 border-t border-[#94D2EB]/15 pt-4 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                              WEIGHT
                            </div>
                            <div className="mt-1 font-mono text-sm text-[#E6F1F8]">
                              {vehicle.weight}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                              PROPULSION
                            </div>
                            <div className="mt-1 font-mono text-sm text-[#E6F1F8]">
                              {vehicle.thrusters}
                            </div>
                          </div>
                          <div>
                            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                              DIMENSIONS
                            </div>
                            <div className="mt-1 font-mono text-sm text-[#E6F1F8]">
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

        {/* Part B: Division & Crew Roster */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#94D2EB]/15 pb-6 lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#22D3EE]">
                <Users className="h-4 w-4 text-[#FF5A1F]" />
                <span>
                  DIVISION ROSTER //{" "}
                  {membersSource === "supabase" ? "LIVE SUPABASE" : "CORE SQUAD"}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#E6F1F8] sm:text-3xl">
                TIM &amp; DIVISI RISET ITENAS
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {divisions.map((div) => {
                const active = div === selectedDivision;
                return (
                  <button
                    key={div}
                    type="button"
                    onClick={() => setSelectedDivision(div)}
                    className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]"
                        : "border-[#94D2EB]/20 bg-[#071324] text-[#8EA8BD] hover:border-[#22D3EE]/50 hover:text-[#E6F1F8]"
                    }`}
                  >
                    {div}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMembers.map((member, index) => (
              <motion.article
                key={member.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                className="group flex flex-col justify-between border border-[#94D2EB]/15 bg-[#071324]/80 p-5 transition-colors hover:border-[#22D3EE]/45"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#FF5A1F]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[#22D3EE]">{member.division}</span>
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#E6F1F8] transition-colors group-hover:text-[#22D3EE]">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-sm text-[#8EA8BD]">{member.role}</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#94D2EB]/15 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8EA8BD]">
                  <span>{member.major}</span>
                  <span className="text-[#E6F1F8]">ANGK. {member.batch}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

