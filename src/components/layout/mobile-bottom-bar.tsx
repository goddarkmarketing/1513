"use client";

import { Car, Home, Phone, Tags } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useSiteContact } from "@/lib/admin/settings-store";
import { telHref } from "@/lib/contact-links";

export function MobileBottomBar() {
  const pathname = usePathname();
  const t = useTranslations("MobileNav");
  const site = useSiteContact();

  const sideItems = [
    {
      href: "/",
      label: t("home"),
      icon: Home,
      match: (path: string) => path === "/",
    },
    {
      href: "/fleet",
      label: t("fleet"),
      icon: Car,
      match: (path: string) => path.startsWith("/fleet"),
    },
    {
      href: "/price-list",
      label: t("prices"),
      icon: Tags,
      match: (path: string) => path.startsWith("/price-list"),
    },
    {
      href: telHref(site.phone),
      label: t("call"),
      icon: Phone,
      match: () => false,
      external: true as const,
    },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E5E7EB] bg-white text-[#101828] md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 items-end px-1 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2">
        {sideItems.slice(0, 2).map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 rounded-lg py-2 text-[10px] font-medium transition-colors",
                active ? "text-[#1B66C9]" : "text-[#667085] active:text-[#1B66C9]"
              )}
            >
              <item.icon className={cn("size-5", active && "stroke-[2.25px]")} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <Link
          href="/booking"
          className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-[#1B66C9]"
          aria-label={t("book")}
        >
          <span
            className="flex size-11 items-center justify-center rounded-xl bg-blue-gradient text-white shadow-sm shadow-[#1B66C9]/30 transition-transform duration-200 active:scale-95"
          >
            <Car className="size-6" />
          </span>
          <span>{t("book")}</span>
        </Link>

        {sideItems.slice(2).map((item) => {
          const active = item.match(pathname);
          const className = cn(
            "flex flex-col items-center gap-0.5 rounded-lg py-2 text-[10px] font-medium transition-colors",
            active ? "text-[#1B66C9]" : "text-[#667085] active:text-[#1B66C9]"
          );

          if ("external" in item && item.external) {
            return (
              <a key={item.href} href={item.href} className={className}>
                <item.icon className="size-5" />
                <span>{item.label}</span>
              </a>
            );
          }

          return (
            <Link key={item.href} href={item.href} className={className}>
              <item.icon className={cn("size-5", active && "stroke-[2.25px]")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
