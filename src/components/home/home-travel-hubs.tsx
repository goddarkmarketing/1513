"use client";

import { BookOpen, Map, Ship } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const hubs = [
  { href: "/tours", titleKey: "tours" as const, descKey: "toursDesc" as const, icon: Map },
  { href: "/boat-schedules", titleKey: "boatSchedules" as const, descKey: "boatsDesc" as const, icon: Ship },
  { href: "/travel-info", titleKey: "travelInfo" as const, descKey: "travelInfoDesc" as const, icon: BookOpen },
] as const;

export function HomeTravelHubs() {
  const t = useTranslations("Home");
  const tn = useTranslations("Nav");

  return (
    <section className="border-t border-[#E5E7EB] bg-white text-[#101828]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-24">
        <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
          {t("travelHubsTitle")}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {hubs.map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-18px_rgba(16,24,40,0.3)] motion-reduce:hover:translate-y-0"
            >
              <hub.icon className="size-5 text-[#1B66C9]" strokeWidth={1.75} />
              <h3 className="mt-4 text-lg font-semibold">{tn(hub.titleKey)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#667085]">
                {t(hub.descKey)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
