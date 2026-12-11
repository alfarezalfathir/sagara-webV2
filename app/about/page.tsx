"use client";

import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { useLanguage } from "@/lib/i18n/useLanguage";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div>
      <PageOpeningStage
        eyebrow={t.about.opening.eyebrow}
        titleLead={t.about.opening.titleLead}
        titleItalic={t.about.opening.titleItalic}
        description={t.about.opening.description}
        metaLeft={{
          label: t.about.opening.metaLeftLabel,
          value: t.about.opening.metaLeftValue,
        }}
        metaCenter={{
          label: t.about.opening.metaCenterLabel,
          value: t.about.opening.metaCenterValue,
        }}
        scrollAnchor={{
          label: t.about.opening.scrollLabel,
          action: t.about.opening.scrollAction,
          href: "#philosophy",
        }}
        fadeToClass="to-[#04182B]"
      />

      {/* Pinned Horizontal Expedition Monograph (Desktop & Mobile) */}
      <PhilosophySection />
    </div>
  );
}
