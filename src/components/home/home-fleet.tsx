"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { Input } from "@/components/ui/input";
import { VehicleCard } from "@/components/shared/vehicle-card";
import { getActiveTariffVehicles } from "@/lib/data/vehicles";
import { useCatalogStore } from "@/lib/admin/catalog-store";
import { cn } from "@/lib/utils";

const capacityFilterIds = ["all", "1-3", "1-4", "1-6", "1-8", "9-20"] as const;
const previewCount = 4;

function matchesCapacity(passengers: string, filterId: string) {
  if (filterId === "all") return true;
  const normalized = passengers.replace(/[–—]/g, "-").replace(/\s/g, "");
  return normalized === filterId;
}

export function HomeFleet() {
  const t = useTranslations("Home");
  const tc = useTranslations("Common");
  const tp = useTranslations("Pages");
  const vehiclesRev = useCatalogStore((s) => s.vehiclesImportedAt);
  const [query, setQuery] = useState("");
  const [capacity, setCapacity] =
    useState<(typeof capacityFilterIds)[number]>("all");

  const filterLabels: Record<(typeof capacityFilterIds)[number], string> = {
    all: t("fleetFilterAll"),
    "1-3": t("fleetFilter13"),
    "1-4": t("fleetFilter14"),
    "1-6": t("fleetFilter16"),
    "1-8": t("fleetFilter18"),
    "9-20": t("fleetFilterGroup"),
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getActiveTariffVehicles().filter((v) => {
      const textMatch =
        !q ||
        v.code.toLowerCase().includes(q) ||
        v.passengers.toLowerCase().includes(q) ||
        v.amenityKeys.some((a) => a.toLowerCase().includes(q));
      const seatMatch = matchesCapacity(v.passengers, capacity);
      return textMatch && seatMatch;
    });
  }, [query, capacity, vehiclesRev]);

  const preview = filtered.slice(0, previewCount);
  const total = getActiveTariffVehicles().length;

  return (
    <section className="bg-white text-[#101828]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-[#101828] lg:text-4xl">
            {tp("fleet")}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#667085]">
            {t("fleetSubtitle", { count: total })}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative z-30 w-full max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("fleetSearch")}
              className="h-9 pl-8"
              aria-label={t("fleetSearch")}
            />
          </div>
          <div className="relative z-30 flex flex-wrap gap-2">
            {capacityFilterIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setCapacity(id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
                  capacity === id
                    ? "border-transparent bg-blue-gradient text-white"
                    : "border-[#E5E7EB] bg-white text-[#667085] hover:border-[#1B66C9] hover:text-[#1B66C9]"
                )}
              >
                {filterLabels[id]}
              </button>
            ))}
          </div>
        </div>

        {preview.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 overflow-visible pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {preview.map((v) => (
              <VehicleCard key={v.code} vehicle={v} />
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-xl bg-[#F4F8FC] px-4 py-10 text-center text-sm text-[#667085]">
            {t("fleetEmpty")}
          </p>
        )}

        <div className="mt-8 flex justify-center">
          <ButtonLink
            href="/fleet"
            className="h-11 rounded-xl bg-blue-gradient px-6 text-white shadow-sm shadow-[#1B66C9]/25 transition-[filter] duration-200 hover:brightness-105"
          >
            {tc("viewAll")}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
