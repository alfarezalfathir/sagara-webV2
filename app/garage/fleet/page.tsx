"use client";

import { useEffect, useState } from "react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { FleetLedgerSection } from "@/components/sections/FleetLedgerSection";
import { FALLBACK_VEHICLES } from "@/lib/fallback-data";
import { fetchVehicles } from "@/lib/supabase/data";
import type { Vehicle } from "@/lib/types";

export default function GarageFleetPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(FALLBACK_VEHICLES);

  useEffect(() => {
    let active = true;
    void fetchVehicles().then((res) => {
      if (!active) return;
      setVehicles(res.vehicles);
    });
    return () => {
      active = false;
    };
  }, []);

  const activeUnit =
    vehicles.find((v) => v.status.toUpperCase() === "ACTIVE") ?? vehicles[0];

  return (
    <div>
      <PageOpeningStage
        eyebrow="Garage — Arsip Wahana ROV"
        titleLead="Armada"
        titleItalic="Wahana ROV"
        description="Catatan teknis tiap generasi wahana bawah air Tim ROV Sagara Itenas Bandung beserta rating kedalaman, konfigurasi propulsi, dan dimensi."
        metaLeft={{
          label: "Total Armada",
          value: `${vehicles.length} Unit Tercatat`,
        }}
        metaCenter={{
          label: "Rating Kedalaman Utama",
          value: activeUnit?.depthRating ?? "100M",
        }}
        scrollAnchor={{
          label: "Spesifikasi Teknis",
          action: "Gulir ke Daftar Wahana",
          href: "#fleet-index",
        }}
      />

      <div className="bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28">
        <FleetLedgerSection vehicles={vehicles} />
      </div>
    </div>
  );
}
