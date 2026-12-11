"use client";

import { useEffect, useMemo, useState } from "react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { CrewDirectorySection } from "@/components/sections/CrewDirectorySection";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { fetchTeamMembers, getCachedTeamMembers } from "@/lib/supabase/data";
import type { TeamMember } from "@/lib/types";

export default function TeamPage() {
  const { t } = useLanguage();
  const [members, setMembers] = useState<TeamMember[]>(() =>
    getCachedTeamMembers()
  );

  useEffect(() => {
    let active = true;
    void fetchTeamMembers().then((res) => {
      if (!active) return;
      setMembers(res.members);
    });
    return () => {
      active = false;
    };
  }, []);

  const divisionCount = useMemo(() => {
    return new Set(members.map((m) => m.division)).size;
  }, [members]);

  return (
    <div>
      <PageOpeningStage
        eyebrow={t.team.opening.eyebrow}
        titleLead={t.team.opening.titleLead}
        titleItalic={t.team.opening.titleItalic}
        description={t.team.opening.description}
        metaLeft={{
          label: t.team.opening.metaLeftLabel,
          value: `${String(members.length).padStart(2, "0")} ${
            t.team.opening.metaLeftSuffix
          }`,
        }}
        metaCenter={{
          label: t.team.opening.metaCenterLabel,
          value: `${String(divisionCount).padStart(2, "0")} ${
            t.team.opening.metaCenterSuffix
          }`,
        }}
        scrollAnchor={{
          label: t.team.opening.scrollLabel,
          action: t.team.opening.scrollAction,
          href: "#crew-directory",
        }}
      />

      <div className="bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28">
        <CrewDirectorySection members={members} />
      </div>
    </div>
  );
}
