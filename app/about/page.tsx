import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { PhilosophySection } from "@/components/sections/PhilosophySection";

export default function AboutPage() {
  return (
    <div>
      <PageOpeningStage
        eyebrow="Tentang Kami — Tim ROV Sagara Itenas Bandung"
        titleLead="Mengenal"
        titleItalic="Sagara Itenas"
        description="Unit riset dan pengembangan robotika bawah air (Remotely Operated Vehicle) Institut Teknologi Nasional Bandung yang memadukan mekanika kelautan, elektronika kontrol, dan visi komputer."
        metaLeft={{
          label: "Institusi",
          value: "Institut Teknologi Nasional Bandung",
        }}
        metaCenter={{
          label: "Fokus Rekayasa",
          value: "ROV 6-DOF, Kontrol & Visi Bawah Air",
        }}
        scrollAnchor={{
          label: "Monograf Filosofi",
          action: "Gulir untuk Menyelami",
          href: "#philosophy",
        }}
        fadeToClass="to-[#04182B]"
      />

      {/* Pinned Horizontal Expedition Monograph (Desktop & Mobile) */}
      <PhilosophySection />

      {/* Bottom Route Connections */}
      <section className="border-t border-[#5ED3D5]/15 bg-[#030F1D]/65">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid gap-4 border-y border-[#5ED3D5]/20 py-8 md:grid-cols-2 md:gap-8">
            <Link
              href="/garage/rov-3d"
              data-cursor="3D ROV"
              className="group flex items-center justify-between border-b border-[#5ED3D5]/15 pb-6 transition-colors hover:border-[#5ED3D5] md:border-b-0 md:border-r md:pr-8 md:pb-0"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5ED3D5]">
                  Garage
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-[#EAF4F8] group-hover:text-[#5ED3D5]">
                  Model 3D Wahana ROV
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#FF5A1F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <Link
              href="/team"
              data-cursor="CREW"
              className="group flex items-center justify-between pt-2 md:pt-0"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7CAFDF]">
                  Our Team
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-[#EAF4F8] group-hover:text-[#5ED3D5]">
                  Divisi dan Anggota Tim
                </div>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#FF5A1F] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
