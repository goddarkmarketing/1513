"use client";

import { useEffect, useState } from "react";
import { PublicImage } from "@/components/shared/public-image";

const cars = [
  { src: "/vehicles/toyota/altis.webp", alt: "Toyota Corolla Altis" },
  { src: "/vehicles/toyota/camry.webp", alt: "Toyota Camry" },
  { src: "/vehicles/toyota/fortuner.webp", alt: "Toyota Fortuner" },
  { src: "/vehicles/toyota/commuter.webp", alt: "Toyota Commuter" },
  { src: "/vehicles/toyota/alphard.webp", alt: "Toyota Alphard" },
  { src: "/vehicles/toyota/hiace.webp", alt: "Toyota HiAce" },
  { src: "/vehicles/toyota/coaster.webp", alt: "Toyota Coaster" },
];

const visible = 3;
/** First three cars repeat at the end so the slide can loop without a jump. */
const track = [...cars, ...cars.slice(0, visible)];

export function HeroCarRow() {
  const [index, setIndex] = useState(0);
  const [sliding, setSliding] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (reduced || paused || index >= cars.length) return;
    const timer = window.setTimeout(() => {
      setSliding(true);
      setIndex((current) => current + 1);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [index, paused, reduced]);

  const onTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || index < cars.length) return;
    setSliding(false);
    setIndex(0);
  };

  return (
    <div
      className="mt-6 w-full overflow-hidden"
      aria-label="รถของเรา"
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
          width: `${(track.length / visible) * 100}%`,
          transform: `translateX(-${(index * 100) / track.length}%)`,
        }}
        onTransitionEnd={onTransitionEnd}
      >
        {track.map((car, itemIndex) => (
          <div
            key={`${car.src}-${itemIndex}`}
            className="shrink-0"
            style={{ width: `${100 / track.length}%` }}
          >
            <PublicImage
              src={car.src}
              alt={itemIndex < cars.length ? car.alt : ""}
              width={640}
              height={360}
              priority={itemIndex < visible}
              className="h-28 w-full object-contain object-bottom sm:h-36"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
