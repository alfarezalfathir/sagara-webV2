"use client";

import { useEffect, useState } from "react";
import { PageOpeningStage } from "@/components/layout/PageOpeningStage";
import { FleetLedgerSection } from "@/components/sections/FleetLedgerSection";
import { useLanguage } from "@/lib/i18n/useLanguage";
import { fetchVehicles, getCachedVehicles } from "@/lib/supabase/data";
import type { Vehicle } from "@/lib/types";

export default function GarageFleetPage() {
  const { t } = useLanguage();
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => getCachedVehicles());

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
        eyebrow={t.garage.fleet.eyebrow}
        titleLead={t.garage.fleet.titleLead}
        titleItalic={t.garage.fleet.titleItalic}
        description={t.garage.fleet.description}
        metaLeft={{
          label: t.garage.fleet.metaLeftLabel,
          value: `${vehicles.length} ${t.garage.fleet.metaLeftSuffix}`,
        }}
        metaCenter={{
          label: t.garage.fleet.metaCenterLabel,
          value: activeUnit?.depthRating ?? "100M",
        }}
        scrollAnchor={{
          label: t.garage.fleet.scrollLabel,
          action: t.garage.fleet.scrollAction,
          href: "#fleet-index",
        }}
      />

      <div className="bg-gradient-to-b from-[#031222] to-[#020A14] py-20 sm:py-28">
        <FleetLedgerSection vehicles={vehicles} />
      </div>
    </div>
  );
}
