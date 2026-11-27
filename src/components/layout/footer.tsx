"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { SiteLogo } from "@/components/shared/site-logo";
import { Link } from "@/i18n/navigation";
import { siteConfig, navItems } from "@/lib/site-config";
import { useSiteContact } from "@/lib/admin/settings-store";
import { telHref, whatsappHref } from "@/lib/contact-links";

export function Footer() {
  const t = useTranslations("Nav");
  const tf = useTranslations("Footer");
  const ts = useTranslations("Site");
  const site = useSiteContact();
  const travelLinks = navItems.filter((n) => n.group === "travel");
  const companyLinks = navItems.filter(
    (n) =>
      !n.group && n.href !== "/" && !["/fleet", "/price-list"].includes(n.href)
  );

  return (
    <footer className="mt-auto bg-[#1B66C9] pb-24 text-white md:pb-0">
      <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-14 lg:grid-cols-4 lg:px-8 lg:py-20">
        <div className="space-y-3">
          <Link href="/" aria-label={siteConfig.name}>
            <SiteLogo height={64} tone="light" />
          </Link>
          <p className="text-sm text-white/75">{ts("slogan")}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-white">{tf("services")}</h3>
          <ul className="space-y-2 text-sm text-white/75">
            {navItems
              .filter((n) => n.group === "transfers")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-white">{tf("travel")}</h3>
          <ul className="space-y-2 text-sm text-white/75">
            {travelLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/articles" className="transition-colors hover:text-white">
                {t("articles")}
              </Link>
            </li>
            <li>
              <Link href="/fleet" className="transition-colors hover:text-white">
                {t("fleet")}
              </Link>
            </li>
            <li>
              <Link href="/price-list" className="transition-colors hover:text-white">
                {t("priceList")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-white">{tf("contact")}</h3>
          <ul className="space-y-2 text-sm text-white/75">
            {companyLinks
              .filter((n) => n.href !== "/articles")
              .slice(0, 3)
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/booking" className="transition-colors hover:text-white">
                {t("booking")}
              </Link>
            </li>
            <li>
              <Link href="/booking/status" className="transition-colors hover:text-white">
                {t("bookingStatus")}
              </Link>
            </li>
            <li className="flex items-center gap-2 pt-2">
              <Phone className="size-4 shrink-0 text-white" />
              <a href={telHref(site.phone)} className="transition-colors hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-white" />
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 shrink-0 text-white" />
              <a
                href={whatsappHref(site.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp {site.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-white" />
              {site.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20" />
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-5 py-4 text-center text-xs text-white/70 sm:flex-row lg:px-8">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. {tf("rights")}
        </p>
        <p>{siteConfig.domain}</p>
      </div>
    </footer>
  );
}
