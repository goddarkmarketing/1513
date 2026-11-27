"use client";

import { ArrowRight, CheckCircle2, Luggage, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { VehicleHoverImage } from "@/components/shared/vehicle-hover-image";
import { useVehicleCopy } from "@/lib/i18n-labels";
import { cn } from "@/lib/utils";
import type { VehicleData } from "@/lib/data/vehicles";

export function VehicleCard({ vehicle }: { vehicle: VehicleData }) {
  const tc = useTranslations("Common");
  const { name, luggage, amenities } = useVehicleCopy();
  const vehicleName = name(vehicle.code);
  const amenityList = amenities(vehicle.amenityKeys);

  return (
    <article
      className={cn(
        "group/vehicle relative flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E8EDF3] bg-white shadow-[0_12px_32px_-20px_rgba(16,24,40,0.45)] transition duration-300",
        "hover:z-10 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(27,102,201,0.35)] motion-reduce:hover:translate-y-0"
      )}
    >
      <VehicleHoverImage src={vehicle.image} alt={vehicleName} />

      <div className="flex flex-1 flex-col px-4 pt-4 pb-4 sm:px-5">
        <span className="inline-flex w-fit items-center rounded-full bg-[#0B1B35] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
          {vehicle.code}
        </span>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-[#101828]">
          {vehicleName}
        </h3>
        <span className="mt-2 h-1 w-10 rounded-full bg-[#E5B23A]" aria-hidden />

        <div className="mt-4 grid grid-cols-2 divide-x divide-[#E5E7EB] overflow-hidden rounded-xl bg-[#F4F8FC] text-sm text-[#667085]">
          <span className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5">
            <Users className="size-3.5 shrink-0 text-[#1B66C9]" />
            <span className="font-medium text-[#101828]">{vehicle.passengers}</span>
          </span>
          <span className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5">
            <Luggage className="size-3.5 shrink-0 text-[#1B66C9]" />
            <span className="truncate font-medium text-[#101828]">
              {luggage(vehicle.code)}
            </span>
          </span>
        </div>

        <ul className="mt-4 flex-1 space-y-2 text-sm text-[#667085]">
          {amenityList.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#1B66C9]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ButtonLink
          href={`/booking?vehicle=${vehicle.code}`}
          className="mt-5 h-11 w-full rounded-xl bg-blue-gradient text-sm font-semibold text-white shadow-sm shadow-[#1B66C9]/25 transition-[filter] duration-200 hover:brightness-105"
        >
          <span className="truncate">{tc("bookVehicle", { name: vehicleName })}</span>
          <ArrowRight className="size-4 shrink-0" />
        </ButtonLink>
      </div>
    </article>
  );
}
