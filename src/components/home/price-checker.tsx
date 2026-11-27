"use client";

import { useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowLeftRight,
  ArrowRight,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  BookingDatePicker,
  BookingTimePicker,
} from "@/components/booking/date-time-fields";
import { LocationSelect } from "@/components/booking/location-select";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { getActiveTariffVehicles } from "@/lib/data/vehicles";
import { calculatePrice } from "@/lib/data/pricing";
import { useVehicleCopy } from "@/lib/i18n-labels";
import type { VehicleCode } from "@/lib/types";
import { useCatalogStore } from "@/lib/admin/catalog-store";

type TripMode = "one-way" | "round-trip";

const ROUND_TRIP_DISCOUNT = 0.05;

export type PriceCheckerProps = {
  defaultFrom?: string;
  defaultTo?: string;
  vehicleCodes?: readonly VehicleCode[];
  className?: string;
  compact?: boolean;
  /** Hide the in-card title below the desktop breakpoint (homepage mobile hero). */
  hideIntro?: boolean;
  /** Homepage layout: icon fields in a two-column card. */
  variant?: "card" | "hero";
};

export function PriceChecker({
  defaultFrom = "phuket-airport",
  defaultTo = "patong-beach",
  vehicleCodes,
  className,
  compact = false,
  hideIntro = false,
  variant = "card",
}: PriceCheckerProps) {
  const t = useTranslations("PriceChecker");
  const tHome = useTranslations("Home");
  const tBooking = useTranslations("Booking");
  const { label: vehicleLabel } = useVehicleCopy();
  const router = useRouter();

  const vehiclesRev = useCatalogStore((s) => s.vehiclesImportedAt);
  const transferRev = useCatalogStore((s) => s.transferImportedAt);
  const fleet = vehiclesRev
    ? vehicleCodes?.length
      ? getActiveTariffVehicles().filter((v) =>
          vehicleCodes.includes(v.code)
        )
      : getActiveTariffVehicles()
    : vehicleCodes?.length
      ? getActiveTariffVehicles().filter((v) =>
          vehicleCodes.includes(v.code)
        )
      : getActiveTariffVehicles();
  const initialVehicle =
    (fleet[0]?.code as VehicleCode | undefined) ?? "ECO";

  const [tripMode, setTripMode] = useState<TripMode>("one-way");
  const [vehicleOpen, setVehicleOpen] = useState(false);
  const [fromId, setFromId] = useState(defaultFrom);
  const [toId, setToId] = useState(defaultTo);
  const [vehicleCode, setVehicleCode] = useState<VehicleCode>(initialVehicle);
  const [travelDate, setTravelDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [travelTime, setTravelTime] = useState("10:00");

  useEffect(() => {
    const iso = (date: Date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");
    const today = new Date();
    setMinDate(iso(today));
    setTravelDate(iso(new Date(today.getTime() + 86_400_000)));
  }, []);

  const quote = useMemo(() => {
    if (!fromId || !toId || fromId === toId) return null;
    return calculatePrice(fromId, toId, vehicleCode);
  }, [fromId, toId, vehicleCode, transferRev]);

  const hasOfficialPrice = Boolean(quote?.isOfficial);
  const oneWayPrice = hasOfficialPrice ? (quote?.totalPrice ?? 0) : 0;
  const totalPrice =
    tripMode === "round-trip" && hasOfficialPrice
      ? Math.round(oneWayPrice * 2 * (1 - ROUND_TRIP_DISCOUNT))
      : oneWayPrice;
  const savings =
    tripMode === "round-trip" && hasOfficialPrice
      ? Math.round(oneWayPrice * 2 * ROUND_TRIP_DISCOUNT)
      : 0;

  const handleBook = () => {
    if (!quote) return;
    const params = new URLSearchParams({
      from: fromId,
      to: toId,
      vehicle: vehicleCode,
      type: tripMode,
    });
    if (variant === "hero" && travelDate) params.set("date", travelDate);
    if (variant === "hero" && travelTime) params.set("time", travelTime);
    router.push(`/booking?${params.toString()}`);
  };

  const swapEnds = () => {
    setFromId(toId);
    setToId(fromId);
  };

  if (variant === "hero") {
    const bareTrigger =
      "h-6 min-h-0 max-h-none w-full overflow-visible rounded-none border-0 bg-transparent px-0 py-0 text-sm font-semibold whitespace-nowrap text-zinc-950 shadow-none hover:bg-transparent";
    const selectedVehicle = fleet.find((item) => item.code === vehicleCode);

    return (
      <div
        className={cn(
          "w-full min-w-0 rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-[0_18px_40px_-24px_rgba(27,102,201,0.28)] sm:p-5",
          className
        )}
      >
        <div className="grid grid-cols-2 gap-1.5 rounded-[1.35rem] bg-[#eef2f7] p-1.5">
          {(
            [
              { value: "one-way" as const, label: t("oneWay"), icon: Car },
              {
                value: "round-trip" as const,
                label: t("roundTrip"),
                icon: ArrowLeftRight,
              },
            ]
          ).map((option) => {
            const active = tripMode === option.value;
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setTripMode(option.value)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-2xl px-3 py-3 text-sm font-bold transition-colors",
                  active
                    ? "bg-blue-gradient text-white shadow-sm shadow-[#1B66C9]/25"
                    : "text-zinc-700 hover:bg-white/70"
                )}
              >
                <Icon className="size-4 shrink-0" />
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center">
          <HeroField icon={MapPin} label={t("from")}>
            <LocationSelect
              role="pickup"
              value={fromId}
              excludeId={toId}
              placeholder={t("from")}
              onValueChange={setFromId}
              className={bareTrigger}
            />
          </HeroField>
          <button
            type="button"
            onClick={swapEnds}
            aria-label={`${t("from")} / ${t("to")}`}
            className="mx-auto flex size-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#1B66C9] shadow-sm transition hover:bg-[#e8f2fc]"
          >
            <ArrowLeftRight className="size-4" />
          </button>
          <HeroField icon={MapPin} label={t("to")}>
            <LocationSelect
              role="dropoff"
              value={toId}
              excludeId={fromId}
              placeholder={t("to")}
              onValueChange={setToId}
              className={bareTrigger}
            />
          </HeroField>
        </div>

        <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,0.95fr)_minmax(0,0.8fr)]">
          <HeroField icon={Car} label={t("vehicle")}>
            <Popover open={vehicleOpen} onOpenChange={setVehicleOpen}>
              <PopoverTrigger
                type="button"
                onPointerDown={(e) => e.preventDefault()}
                className={cn(
                  bareTrigger,
                  "flex items-center justify-between gap-1"
                )}
              >
                <span className="line-clamp-1 min-w-0 flex-1 text-left">
                  {selectedVehicle ? vehicleLabel(selectedVehicle) : t("vehicle")}
                </span>
                <ChevronDown className="size-4 shrink-0 text-zinc-400" />
              </PopoverTrigger>
              <PopoverContent
                align="start"
                sideOffset={4}
                className="w-[var(--anchor-width)] min-w-[min(100vw-2rem,20rem)] rounded-2xl p-1 shadow-lg"
              >
                <ul className="max-h-72 overflow-y-auto overscroll-contain">
                  {fleet.map((v) => {
                    const selected = v.code === vehicleCode;
                    return (
                      <li key={v.code}>
                        <button
                          type="button"
                          onClick={() => {
                            setVehicleCode(v.code);
                            setVehicleOpen(false);
                          }}
                          className={cn(
                            "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left text-sm outline-none transition-colors hover:bg-[#eef2f7]",
                            selected && "bg-[#eef2f7]"
                          )}
                        >
                          <span className="min-w-0 flex-1 leading-snug font-medium text-zinc-950">
                            {vehicleLabel(v)}
                          </span>
                          {selected ? (
                            <Check className="size-4 shrink-0 text-[#1B66C9]" />
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </PopoverContent>
            </Popover>
          </HeroField>

          <HeroField icon={CalendarDays} label={tBooking("date")}>
            <BookingDatePicker
              value={travelDate}
              min={minDate || undefined}
              onChange={setTravelDate}
              hideIcon
              triggerClassName={bareTrigger}
            />
          </HeroField>
          <HeroField icon={Clock} label={tBooking("pickupTime")}>
            <BookingTimePicker
              value={travelTime}
              onChange={setTravelTime}
              hideIcon
              triggerClassName={bareTrigger}
            />
          </HeroField>
        </div>

        <div className="mt-4 flex flex-col gap-4 border-t border-zinc-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500">
              {hasOfficialPrice ? t("officialPrice") : t("onRequest")}
            </p>
            {hasOfficialPrice && quote ? (
              <p className="mt-1 text-sm text-[#667085]">
                {t("km", { km: quote.distanceKm })} · {t("mins", { mins: quote.durationMin })}
              </p>
            ) : null}
            <p className="text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">
              {hasOfficialPrice ? (
                <>฿{totalPrice.toLocaleString("en-US")}</>
              ) : quote ? (
                <span className="text-2xl">{t("onRequest")}</span>
              ) : (
                "—"
              )}
            </p>
            {tripMode === "round-trip" && hasOfficialPrice && (
              <p className="mt-1 text-xs text-zinc-500">
                <span className="line-through">
                  ฿{(oneWayPrice * 2).toLocaleString("en-US")}
                </span>
                <span className="ml-1.5 font-semibold text-[#1B66C9]">
                  -฿{savings.toLocaleString("en-US")}
                </span>
              </p>
            )}
          </div>
          <ul className="space-y-1.5 text-sm text-zinc-700">
            {[t("tolls"), t("meetGreet"), tHome("feature3Title")].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-[#1B66C9]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          type="button"
          className="relative mt-4 h-12 w-full rounded-[14px] bg-blue-gradient text-base font-semibold tracking-normal text-white shadow-sm shadow-[#1B66C9]/30 transition-[filter] duration-200 hover:brightness-105"
          disabled={!quote}
          onClick={handleBook}
        >
          <Search className="size-4" />
          {hasOfficialPrice ? t("bookNow") : t("requestQuote")}
        </Button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "w-full min-w-0 max-w-full overflow-hidden rounded-[1.75rem] border border-zinc-100 bg-white shadow-[0_18px_50px_-28px_rgba(0,0,0,0.45)]",
        compact ? "p-4" : "p-5 sm:p-6",
        className
      )}
    >
      <div className={cn("text-center", hideIntro && "hidden lg:block")}>
        <h2
          className={cn(
            "font-extrabold tracking-tight text-zinc-950",
            compact ? "text-xl" : "text-2xl"
          )}
        >
          {t("title")}
        </h2>
        <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-[#152238]" />
        {!compact && (
          <p className="mt-3 text-sm text-zinc-500">{t("subtitle")}</p>
        )}
      </div>

      <div
        className={cn(
          "grid grid-cols-2 gap-1 rounded-full bg-[#e8eef5] p-1",
          hideIntro ? "mt-0 lg:mt-5" : "mt-5"
        )}
      >
        {(
          [
            { value: "one-way" as const, label: t("oneWay") },
            { value: "round-trip" as const, label: t("roundTrip") },
          ]
        ).map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setTripMode(option.value)}
            className={cn(
              "rounded-full px-3 py-2.5 text-sm font-bold transition-colors",
              tripMode === option.value
                ? "bg-blue-gradient text-white shadow-sm shadow-[#1B66C9]/25"
                : "text-zinc-800"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <div className="space-y-1.5">
          <Label className="px-1 text-sm font-normal text-zinc-500">
            {t("from")}
          </Label>
          <LocationSelect
            role="pickup"
            value={fromId}
            excludeId={toId}
            placeholder={t("from")}
            onValueChange={setFromId}
            className="h-12 min-h-12 rounded-2xl border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-950"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="px-1 text-sm font-normal text-zinc-500">
            {t("to")}
          </Label>
          <LocationSelect
            role="dropoff"
            value={toId}
            excludeId={fromId}
            placeholder={t("to")}
            onValueChange={setToId}
            className="h-12 min-h-12 rounded-2xl border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-950"
          />
        </div>

        <div className="space-y-1.5">
          <Label className="px-1 text-sm font-normal text-zinc-500">
            {t("vehicle")}
          </Label>
          <Popover open={vehicleOpen} onOpenChange={setVehicleOpen}>
            <PopoverTrigger
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              className="flex h-12 w-full items-center justify-between gap-2 rounded-2xl border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-950 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <Car className="size-3.5" />
              </span>
              <span className="line-clamp-2 min-w-0 flex-1 text-left leading-snug">
                {(() => {
                  const v = fleet.find((item) => item.code === vehicleCode);
                  return v ? vehicleLabel(v) : t("vehicle");
                })()}
              </span>
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
            </PopoverTrigger>
            <PopoverContent
              align="start"
              sideOffset={4}
              className="w-[var(--anchor-width)] min-w-[min(100vw-2rem,20rem)] rounded-2xl p-1 shadow-lg"
            >
              <ul className="max-h-72 overflow-y-auto overscroll-contain">
                {fleet.map((v) => {
                  const selected = v.code === vehicleCode;
                  return (
                    <li key={v.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setVehicleCode(v.code);
                          setVehicleOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left text-sm outline-none transition-colors hover:bg-amber-50/80",
                          selected && "bg-amber-50"
                        )}
                      >
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                          <Car className="size-3.5" />
                        </span>
                        <span className="min-w-0 flex-1 leading-snug font-medium text-zinc-950">
                          {vehicleLabel(v)}
                        </span>
                        {selected ? (
                          <Check className="size-4 shrink-0 text-amber-600" />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-[#e7eef6] px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500">
              {hasOfficialPrice ? t("officialPrice") : t("onRequest")}
            </p>
            <p className="text-4xl font-black tracking-tight text-zinc-950">
              {hasOfficialPrice ? (
                <>฿{totalPrice.toLocaleString("en-US")}</>
              ) : quote ? (
                <span className="text-2xl">{t("onRequest")}</span>
              ) : (
                "—"
              )}
            </p>
            {tripMode === "round-trip" && hasOfficialPrice && (
              <p className="mt-1 text-xs text-zinc-500">
                <span className="line-through">
                  ฿{(oneWayPrice * 2).toLocaleString("en-US")}
                </span>
                <span className="ml-1.5 font-semibold text-amber-700">
                  -฿{savings.toLocaleString("en-US")}
                </span>
              </p>
            )}
            {quote && !hasOfficialPrice && (
              <p className="mt-1 text-xs text-zinc-500">{t("onRequestHint")}</p>
            )}
          </div>
          {hasOfficialPrice && quote && (
            <div className="flex shrink-0 items-center gap-3 border-l border-amber-200/80 pl-3 text-sm text-zinc-700">
              <div className="space-y-1.5">
                <p className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-zinc-500" />
                  {t("km", { km: quote.distanceKm })}
                </p>
                <p className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5 text-zinc-500" />
                  {t("mins", { mins: quote.durationMin })}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <ul className="mt-4 space-y-2.5 text-sm text-zinc-800">
        <li className="flex items-center gap-2.5">
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <ShieldCheck className="size-3.5" />
          </span>
          {t("tolls")}
        </li>
        <li className="flex items-center gap-2.5">
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <MapPin className="size-3.5" />
          </span>
          {t("meetGreet")}
        </li>
      </ul>

      <Button
        type="button"
        className="btn-shine relative mt-5 h-12 w-full overflow-hidden rounded-full text-base font-bold tracking-normal text-white"
        disabled={!quote}
        onClick={handleBook}
      >
        {hasOfficialPrice ? t("bookNow") : t("requestQuote")}
        <ArrowRight className="size-4" />
      </Button>
    </div>
  );
}

function HeroField({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-[#F4F8FC] px-3 py-2">
      <Icon className="size-4 shrink-0 text-[#1B66C9]" />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] leading-none text-zinc-500">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </div>
  );
}
