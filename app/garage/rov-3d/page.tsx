import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { RovShowcaseSection } from "@/components/sections/RovShowcaseSection";

export default function GarageRov3DPage() {
  return (
    <div>
      <PageOpeningStage
        eyebrow="Garage — Model 3D Digital Twin"
        titleLead="SAGARA"
        titleItalic="Digital Twin"
        description="Inspeksi penuh model 3D ROV twin-pontoon Sagara Itenas — putar model secara langsung, aktifkan thruster boost, dan fokuskan kamera ke tiap subsistem."
        metaLeft={{
          label: "Konfigurasi",
          value: "Twin-Pontoon 6-DOF Vectored",
        }}
        metaCenter={{
          label: "Kontrol Interaktif",
          value: "Orbit 360° & Fokus Subsistem",
        }}
        scrollAnchor={{
          label: "Ruang Inspeksi",
          action: "Gulir ke Model 3D",
          href: "#rov-viewer",
        }}
        fadeToClass="to-[#020A14]"
      />

      <RovShowcaseSection />
    </div>
  );
}
