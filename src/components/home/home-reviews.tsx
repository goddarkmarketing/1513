"use client";

import { useEffect, useState, type TransitionEvent } from "react";
import { Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ReviewerAvatar } from "@/components/shared/reviewer-avatar";
import { reviews } from "@/lib/data/content";

const desktopVisible = 4;
const track = [...reviews, ...reviews.slice(0, desktopVisible)];

export function HomeReviews() {
  const tc = useTranslations("Common");
  const tp = useTranslations("Pages");
  const total = reviews.length;
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced || paused || total === 0 || index >= total) return;
    const timer = window.setTimeout(() => {
      setSliding(true);
      setIndex((current) => current + 1);
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced, total]);

  const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || index < total) return;
    setSliding(false);
    setIndex(0);
  };

  return (
    <section className="bg-white text-[#101828]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
            {tp("reviews")}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-sm text-[#667085] md:hidden">
              <button
                type="button"
                onClick={() =>
                  setMobileIndex((current) => (current - 1 + total) % total)
                }
                className="transition-colors duration-200 hover:text-[#101828]"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() =>
                  setMobileIndex((current) => (current + 1) % total)
                }
                className="transition-colors duration-200 hover:text-[#101828]"
                aria-label="Next"
              >
                →
              </button>
            </div>
            <Link
              href="/reviews"
              className="text-sm font-semibold text-[#1B66C9] transition-colors duration-200 hover:text-[#1557B0]"
            >
              {tc("allReviews")}
            </Link>
          </div>
        </div>

        <div
          className="mt-10 -mx-3 hidden overflow-hidden md:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className={
              sliding
                ? "flex transition-transform duration-700 ease-[cubic-bezier(0.22,0.8,0.28,1)] motion-reduce:transition-none"
                : "flex"
            }
            style={{
              width: `${(track.length / desktopVisible) * 100}%`,
              transform: `translateX(-${(index * 100) / track.length}%)`,
            }}
            onTransitionEnd={onTransitionEnd}
          >
            {track.map((review, itemIndex) => (
              <div
                key={`${review.id}-${itemIndex}`}
                className="shrink-0 px-3"
                style={{ width: `${100 / track.length}%` }}
              >
                <ReviewCard
                  id={review.id}
                  name={review.name}
                  rating={review.rating}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 md:hidden">
          <ReviewCard
            id={reviews[mobileIndex].id}
            name={reviews[mobileIndex].name}
            rating={reviews[mobileIndex].rating}
          />
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  id,
  name,
  rating,
}: {
  id: string;
  name: string;
  rating: number;
}) {
  const t = useTranslations("Reviews");
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(16,24,40,0.35)]">
      <div className="flex items-start justify-between gap-3">
        <Quote className="size-5 text-[#1B66C9]" />
        <div className="flex items-center gap-0.5" aria-label={`${rating} / 5`}>
          {Array.from({ length: rating }).map((_, star) => (
            <Star key={star} className="size-4 fill-[#1B66C9] text-[#1B66C9]" />
          ))}
        </div>
      </div>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#667085]">
        “{t(`items.${id}.comment` as "items.1.comment")}”
      </p>
      <div className="mt-4 flex items-center gap-3 text-sm">
        <ReviewerAvatar id={id} name={name} className="size-11" />
        <div className="min-w-0">
          <p className="font-semibold text-[#101828]">{name}</p>
          <p className="mt-0.5 text-[#667085]">
            {t(`items.${id}.route` as "items.1.route")}
          </p>
        </div>
      </div>
    </article>
  );
}
