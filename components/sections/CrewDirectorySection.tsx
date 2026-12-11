"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/useLanguage";
import type { TeamMember } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface CrewDirectorySectionProps {
  members: TeamMember[];
}

export function CrewDirectorySection({ members }: CrewDirectorySectionProps) {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedDivision, setSelectedDivision] = useState<string>("All");

  const divisions = useMemo(() => {
    const unique = Array.from(new Set(members.map((m) => m.division)));
    return ["All", ...unique];
  }, [members]);

  const filteredMembers = useMemo(() => {
    if (selectedDivision === "All") return members;
    return members.filter((m) => m.division === selectedDivision);
  }, [members, selectedDivision]);

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const lines = root.querySelectorAll(".crew-line");
      if (lines.length > 0) {
        gsap.fromTo(
          lines,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.04,
            duration: 0.55,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: root,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      const items = root.querySelectorAll(".crew-item");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.04,
            duration: 0.55,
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

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const evenCols = root.querySelectorAll(".crew-col-even");
      const oddCols = root.querySelectorAll(".crew-col-odd");
      if (evenCols.length > 0) {
        gsap.fromTo(
          evenCols,
          { y: 12 },
          {
            y: -12,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
      if (oddCols.length > 0) {
        gsap.fromTo(
          oddCols,
          { y: -12 },
          {
            y: 12,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [filteredMembers.length, selectedDivision]);

  return (
    <div
      id="crew-directory"
      ref={rootRef}
      className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#5ED3D5]/20 pb-6 lg:flex-row lg:items-center">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5ED3D5]">
          {t.team.filterLabel} · {filteredMembers.length} {t.team.memberUnit}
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
                    ? "font-semibold text-[#030C16]"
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
          <div
            key={member.id}
            className={index % 2 === 0 ? "crew-col-even" : "crew-col-odd"}
          >
            <div className="crew-item group flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#FF5A1F]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#EAF4F8] transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#5ED3D5]">
                    {member.name}
                  </h3>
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
                  {member.major} / {member.batch}
                </div>
              </div>
            </div>
            <div className="crew-line h-px w-full bg-[#5ED3D5]/18" />
          </div>
        ))}
      </div>
    </div>
  );
}
