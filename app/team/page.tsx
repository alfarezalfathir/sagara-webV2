"use client";

import { useEffect, useMemo, useState } from "react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { CrewDirectorySection } from "@/components/sections/CrewDirectorySection";
import { FALLBACK_TEAM_MEMBERS } from "@/lib/fallback-data";
import { fetchTeamMembers } from "@/lib/supabase/data";
import type { TeamMember } from "@/lib/types";

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(FALLBACK_TEAM_MEMBERS);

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
        eyebrow="Our Team — Itenas Bandung"
        titleLead="Skuad"
        titleItalic="Rekayasa Maritim"
        description="Kolaborasi mahasiswa Teknik Mesin, Teknik Elektro, dan Informatika Institut Teknologi Nasional Bandung yang membangun wahana bawah air Sagara."
        metaLeft={{
          label: "Total Anggota",
          value: `${String(members.length).padStart(2, "0")} Personel Aktif`,
        }}
        metaCenter={{
          label: "Struktur Divisi",
          value: `${String(divisionCount).padStart(2, "0")} Divisi Spesialis`,
        }}
        scrollAnchor={{
          label: "Direktori Tim",
          action: "Gulir untuk Melihat Anggota",
          href: "#crew-directory",
        }}
      />

      <div className="bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28">
        <CrewDirectorySection members={members} />
      </div>
    </div>
  );
}
