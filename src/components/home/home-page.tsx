"use client";

import {
  Building2,
  CheckCircle2,
  Hotel,
  Map,
  Plane,
  Ship,
  Waves,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HeroCarRow } from "@/components/home/hero-car-row";
import { PriceChecker } from "@/components/home/price-checker";
import { HomeFleet } from "@/components/home/home-fleet";
import { HomeArticles } from "@/components/home/home-articles";
import { HomeReviews } from "@/components/home/home-reviews";
import { HomeTravelHubs } from "@/components/home/home-travel-hubs";
import { HomeContactForm } from "@/components/home/home-contact-form";
import { PublicImage } from "@/components/shared/public-image";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { useSiteContact } from "@/lib/admin/settings-store";
import { telHref, whatsappHref, OFFICIAL_LINE_QR_SRC, OFFICIAL_WHATSAPP_LOCAL, OFFICIAL_WHATSAPP_QR_SRC } from "@/lib/contact-links";
import { faqIds } from "@/lib/data/content";

const featureKeys = [
  { title: "feature1Title", desc: "feature1Desc" },
  { title: "feature2Title", desc: "feature2Desc" },
  { title: "feature3Title", desc: "feature3Desc" },
  { title: "feature4Title", desc: "feature4Desc" },
] as const;

const routeSpots = [
  { href: "/airport-transfer", labelKey: "airportTransfer", icon: Plane },
  { href: "/hotel-transfer", labelKey: "hotelTransfer", icon: Hotel },
  { href: "/pier-transfer", labelKey: "pierTransfer", icon: Ship },
  { href: "/beach-transfer", labelKey: "beachTransfer", icon: Waves },
  { href: "/city-transfer", labelKey: "cityTransfer", icon: Building2 },
  { href: "/attraction-transfer", labelKey: "attractionTransfer", icon: Map },
] as const;

export function HomePage() {
  const t = useTranslations("Home");
  const tPrice = useTranslations("PriceChecker");
  const tc = useTranslations("Common");
  const tFaq = useTranslations("Faq");
  const tn = useTranslations("Nav");
  const site = useSiteContact();
  const bullets = [t("bullet1"), t("bullet2"), t("bullet3"), t("bullet4")] as const;

  return (
    <>
      <section className="relative overflow-hidden bg-[#e7f3fb]">
        <PublicImage
          src="/images/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[68%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,460px)] lg:gap-12 lg:px-8 lg:py-16">
          <div className="min-w-0 text-[#101828]">
            <p className="text-sm font-semibold tracking-wide text-[#1B66C9]">
              {siteConfig.name}
            </p>
            <h1 className="mt-3 max-w-xl text-[2rem] font-bold leading-[1.25] sm:text-5xl">
              {tPrice("title")} {tPrice("heroLine")}
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#667085] sm:text-base">
              {t("heroBody")} {t("discount")} {t("onReturn")}
            </p>
            <ul className="mt-6 grid max-w-lg gap-2.5 sm:grid-cols-2">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-[#101828]">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#1B66C9]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <HeroCarRow />
          </div>
          <PriceChecker variant="hero" />
        </div>
      </section>

      <section className="bg-white text-[#101828]">
        <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
              {t("servicesTitle")}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#667085] sm:text-base">
              {t("servicesSubtitle")}
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
            {routeSpots.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group relative mt-6 flex h-full flex-col items-center rounded-2xl border border-[#E8EDF3] bg-white px-4 pt-9 pb-4 text-center shadow-[0_12px_32px_-20px_rgba(16,24,40,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(27,102,201,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="absolute top-0 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-blue-gradient text-white shadow-[0_8px_16px_-8px_rgba(27,102,201,0.7)] transition-[filter] duration-200 group-hover:brightness-105">
                  <route.icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="mt-1 text-[15px] font-semibold leading-snug text-[#101828]">
                  {tn(route.labelKey)}
                </span>
                <span className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                  {t("serviceMeta")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-[#101828]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <div>
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight lg:text-4xl">
              {t("whyTitle")}
            </h2>
            <ul className="mt-8 space-y-5">
              {featureKeys.map((feature) => (
                <li key={feature.title} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#1B66C9]" />
                  <div>
                    <h3 className="text-base font-semibold">{t(feature.title)}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#667085]">
                      {t(feature.desc)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative overflow-hidden rounded-r-2xl bg-white">
            <PublicImage
              src="/images/why-phuket-links.jpg"
              alt=""
              width={1024}
              height={768}
              className="h-auto w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-white via-white/70 to-transparent"
            />
          </div>
        </div>
      </section>

      <HomeFleet />
      <HomeReviews />
      <HomeArticles />
      <HomeTravelHubs />

      <section className="bg-[#F4F8FC] text-[#101828]">
        <div className="mx-auto grid max-w-[1280px] items-stretch gap-8 px-5 py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
          <div className="flex h-full min-h-0 flex-col">
            <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
              {t("contactTitle")}
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#667085] sm:text-base">
              {t("contactBody")}
            </p>
            <a
              href={telHref(site.phone)}
              className="mt-5 block text-4xl font-semibold tracking-tight text-[#1B66C9] transition-colors duration-200 hover:text-[#1557B0]"
            >
              {site.phone}
            </a>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={telHref(site.phone)}
                className="inline-flex h-11 items-center rounded-xl bg-blue-gradient px-4 text-sm font-semibold text-white shadow-sm shadow-[#1B66C9]/25 transition-[filter] duration-200 hover:brightness-105"
              >
                {tc("callNow")}
              </a>
              <a
                href={whatsappHref(OFFICIAL_WHATSAPP_LOCAL)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-xl border border-[#1B66C9]/30 bg-white px-4 text-sm font-semibold text-[#1B66C9] transition-colors duration-200 hover:bg-[#e8f2fc]"
              >
                {tc("chatOnWhatsApp")}
              </a>
              <Link
                href="/booking"
                className="inline-flex h-11 items-center rounded-xl border border-[#1B66C9]/30 bg-white px-4 text-sm font-semibold text-[#1B66C9] transition-colors duration-200 hover:bg-[#e8f2fc]"
              >
                {tc("startBooking")}
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <a
                href={whatsappHref(OFFICIAL_WHATSAPP_LOCAL)}
                target="_blank"
                rel="noopener noreferrer"
                className="overflow-hidden rounded-xl"
                title={`WhatsApp ${OFFICIAL_WHATSAPP_LOCAL}`}
              >
                <PublicImage
                  src={OFFICIAL_WHATSAPP_QR_SRC}
                  alt={`WhatsApp ${siteConfig.name}`}
                  width={180}
                  height={195}
                  className="h-40 w-auto object-contain"
                />
              </a>
              <span className="overflow-hidden rounded-xl">
                <PublicImage
                  src={OFFICIAL_LINE_QR_SRC}
                  alt="LINE"
                  width={180}
                  height={195}
                  className="h-40 w-auto object-contain"
                />
              </span>
            </div>
          </div>
          <HomeContactForm />
        </div>
      </section>

      <section className="bg-white text-[#101828]">
        <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-24">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">{t("faqTitle")}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#667085]">{t("faqSubtitle")}</p>
            </div>
            <Link
              href="/faq"
              className="text-sm font-semibold text-[#1B66C9] transition-colors duration-200 hover:text-[#1557B0]"
            >
              {tc("allFaq")}
            </Link>
          </div>
          <div className="grid gap-x-12 lg:grid-cols-2">
            <Accordion className="w-full">
              {faqIds.slice(0, 4).map((id) => (
                <AccordionItem key={id} value={id} className="border-b border-[#E5E7EB]">
                  <AccordionTrigger className="py-4 text-[15px] font-semibold text-[#101828] hover:no-underline">
                    {tFaq(`items.${id}.q`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-[#667085]">
                    {tFaq(`items.${id}.a`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Accordion className="w-full">
              {faqIds.slice(4, 8).map((id) => (
                <AccordionItem key={id} value={id} className="border-b border-[#E5E7EB]">
                  <AccordionTrigger className="py-4 text-[15px] font-semibold text-[#101828] hover:no-underline">
                    {tFaq(`items.${id}.q`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] leading-relaxed text-[#667085]">
                    {tFaq(`items.${id}.a`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
