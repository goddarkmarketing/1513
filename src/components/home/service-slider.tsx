"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Hotel,
  Map,
  Plane,
  Ship,
  Waves,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PublicImage } from "@/components/shared/public-image";
import { Link } from "@/i18n/navigation";
import { transferPages } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const serviceDefs = [
  { href: "/airport-transfer", labelKey: "airportTransfer", icon: Plane, image: transferPages["airport-transfer"].coverImage },
  { href: "/hotel-transfer", labelKey: "hotelTransfer", icon: Hotel, image: "/images/article-private-driver-krabi.jpg" },
  { href: "/pier-transfer", labelKey: "pierTransfer", icon: Ship, image: transferPages["pier-transfer"].coverImage },
  { href: "/beach-transfer", labelKey: "beachTransfer", icon: Waves, image: transferPages["beach-transfer"].coverImage },
  { href: "/city-transfer", labelKey: "cityTransfer", icon: Building2, image: "/images/article-inter-province.png" },
  { href: "/attraction-transfer", labelKey: "attractionTransfer", icon: Map, image: transferPages["attraction-transfer"].coverImage },
] as const;

const SLIDE_MS = 650;
const INTERVAL_MS = 3800;

export function ServiceSlider() {
  const t = useTranslations("Home");
  const tn = useTranslations("Nav");
  const total = serviceDefs.length;
  const slides = [...serviceDefs, ...serviceDefs];
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchPaused = useRef(false);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const viewport = viewportRef.current;
    if (!card || !viewport) return;

    const measure = () => {
      const styles = getComputedStyle(card.parentElement ?? card);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
      setStep(card.getBoundingClientRect().width + gap);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (dir: -1 | 1) => {
      setAnimate(!reduceMotion);
      setIndex((current) => {
        const next = current + dir;
        if (next > total) return 1;
        if (next < 0) return total - 1;
        return next;
      });
    },
    [reduceMotion, total]
  );

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      const root = rootRef.current;
      const pointerOver = root?.matches(":hover") ?? false;
      const focused = root?.contains(document.activeElement) ?? false;
      if (pointerOver || focused || touchPaused.current) return;
      setAnimate(true);
      setIndex((current) => (current >= total ? current : current + 1));
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, total]);

  useEffect(() => {
    if (index < total) return;
    const timeout = window.setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, reduceMotion ? 0 : SLIDE_MS);
    return () => window.clearTimeout(timeout);
  }, [index, reduceMotion, total]);

  useEffect(() => {
    if (animate) return;
    const frame = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(frame);
  }, [animate]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
    touchPaused.current = true;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    touchPaused.current = false;
    if (start == null || end == null) return;
    const delta = end - start;
    if (Math.abs(delta) < 40) return;
    go(delta < 0 ? 1 : -1);
  };

  return (
    <div ref={rootRef} className="relative">
      <div
        ref={viewportRef}
        className="overflow-hidden [container-type:inline-size]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex gap-4"
          style={{
            transform: step ? `translate3d(-${index * step}px, 0, 0)` : undefined,
            transition: animate && !reduceMotion ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)` : "none",
          }}
        >
          {slides.map((service, slideIndex) => (
            <div
              key={`${service.href}-${slideIndex}`}
              ref={slideIndex === 0 ? cardRef : undefined}
              className="w-[100cqw] shrink-0 sm:w-[calc((100cqw-1rem)/2)] lg:w-[calc((100cqw-3rem)/4)]"
            >
              <Link href={service.href} className="group block h-full transition-transform hover:-translate-y-0.5" tabIndex={slideIndex >= total ? -1 : undefined} aria-hidden={slideIndex >= total ? true : undefined}>
                <Card className="h-full gap-0 overflow-hidden pt-0 transition-shadow hover:shadow-md">
                  <div className="relative aspect-[16/10] bg-muted/40">
                    <PublicImage
                      src={service.image}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute top-2 left-2 flex size-8 items-center justify-center rounded-full bg-gold-gradient text-white sm:top-3 sm:left-3 sm:size-9">
                      <service.icon className="size-4" />
                    </span>
                  </div>
                  <CardHeader className="space-y-1 px-3 pt-3 sm:px-4 sm:pt-4">
                    <CardTitle className="text-sm leading-snug text-zinc-950 group-hover:text-amber-700 sm:text-base">
                      {tn(service.labelKey)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 px-3 pb-3 sm:px-4 sm:pb-4">
                    <CardDescription className="line-clamp-2 text-xs sm:text-sm">
                      {t("serviceCardDesc")}
                    </CardDescription>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 sm:text-sm">
                      <ArrowRight className="size-3 sm:size-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute top-1/2 left-2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border bg-white/90 text-zinc-950 shadow-sm sm:left-3"
        aria-label="Previous"
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute top-1/2 right-2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border bg-white/90 text-zinc-950 shadow-sm sm:right-3"
        aria-label="Next"
      >
        <ChevronRight className="size-5" />
      </button>

      <div className="mt-5 flex justify-center gap-1.5">
        {serviceDefs.map((service, dotIndex) => (
          <button
            key={service.href}
            type="button"
            onClick={() => {
              setAnimate(!reduceMotion);
              setIndex(dotIndex);
            }}
            aria-label={tn(service.labelKey)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              index % total === dotIndex ? "w-4 bg-zinc-950" : "w-1.5 bg-zinc-300"
            )}
          />
        ))}
      </div>
    </div>
  );
}
