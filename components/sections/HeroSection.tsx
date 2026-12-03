"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Compass, Waves } from "lucide-react";
import type { HeroContent } from "@/lib/types";

interface HeroSectionProps {
  hero: HeroContent;
}

const TELEMETRY_STATS = [
  { code: "01", label: "MAX RATING", value: "100 METERS" },
  { code: "02", label: "VECTORED DRIVE", value: "6-DOF BLDC" },
  { code: "03", label: "BASECAMP", value: "ITENAS BANDUNG" },
  { code: "04", label: "TELEMETRY", value: "TETHER + SONAR" },
];

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      id="mission"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-b border-[#94D2EB]/15 pt-24 pb-16"
    >
      <div className="sonar-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="sonar-radial pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#94D2EB]/15 pb-4"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-[#22D3EE]">
            <Waves className="h-4 w-4 text-[#FF5A1F]" />
            <span>{hero.badge}</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.18em] text-[#8EA8BD]">
            DEPTH // 00.0M — SURFACE LAUNCH
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-[#FF5A1F]">
              01 // MISSION STATEMENT
            </div>
            <h1 className="font-display text-5xl font-bold tracking-tight text-[#E6F1F8] sm:text-6xl lg:text-8xl">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-3xl font-display text-xl font-medium text-[#22D3EE] sm:text-2xl">
              {hero.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="text-sm leading-relaxed text-[#8EA8BD] sm:text-base">
              {hero.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#rov-viewer"
                className="inline-flex items-center gap-2 bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#040B14] transition-transform hover:-translate-y-0.5 hover:bg-[#FF7340]"
              >
                <span>{hero.ctaPrimaryLabel}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#fleet-index"
                className="inline-flex items-center gap-2 border border-[#94D2EB]/30 bg-[#071324]/80 px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-[#E6F1F8] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <Compass className="h-4 w-4" />
                <span>{hero.ctaSecondaryLabel}</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Telemetry Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-2 border border-[#94D2EB]/15 bg-[#071324]/70 backdrop-blur-sm md:grid-cols-4"
        >
          {TELEMETRY_STATS.map((stat, idx) => (
            <div
              key={stat.code}
              className={`p-5 ${
                idx < TELEMETRY_STATS.length - 1
                  ? "border-b border-r border-[#94D2EB]/15 md:border-b-0"
                  : ""
              }`}
            >
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#FF5A1F]">
                {`${stat.code} // ${stat.label}`}
              </div>
              <div className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#E6F1F8] sm:text-xl">
                {stat.value}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

