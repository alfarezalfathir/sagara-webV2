"use client";

import { motion } from "framer-motion";
import { RovViewer } from "@/components/rov/RovViewer";

export function RovShowcaseSection() {
  return (
    <section
      id="rov-viewer"
      className="relative border-b border-[#94D2EB]/15 bg-[#050E1B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-4 border-b border-[#94D2EB]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#FF5A1F]">
              02 // INTERACTIVE 3D VEHICLE INSPECTION
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E6F1F8] sm:text-4xl">
              SAGARA MK-II DIGITAL TWIN
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8EA8BD]">
            Eksplorasi model 3D prosedural secara interaktif. Putar kamera dengan
            OrbitControls, aktifkan boost baling-baling thruster, dan sorot tiap
            subsistem utama wahana.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <RovViewer />
        </motion.div>
      </div>
    </section>
  );
}

