"use client";

import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { RovShowcaseSection } from "@/components/sections/RovShowcaseSection";
import { useLanguage } from "@/lib/i18n/useLanguage";

export default function GarageRov3DPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageOpeningStage
        eyebrow={t.garage.rov3d.eyebrow}
        titleLead={t.garage.rov3d.titleLead}
        titleItalic={t.garage.rov3d.titleItalic}
        description={t.garage.rov3d.description}
        metaLeft={{
          label: t.garage.rov3d.metaLeftLabel,
          value: t.garage.rov3d.metaLeftValue,
        }}
        metaCenter={{
          label: t.garage.rov3d.metaCenterLabel,
          value: t.garage.rov3d.metaCenterValue,
        }}
        scrollAnchor={{
          label: t.garage.rov3d.scrollLabel,
          action: t.garage.rov3d.scrollAction,
          href: "#rov-viewer",
        }}
        fadeToClass="to-[#020A14]"
      />

      <RovShowcaseSection />
    </div>
  );
}
