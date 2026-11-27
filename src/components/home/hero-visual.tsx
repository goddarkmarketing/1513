"use client";

import { useEffect, useState } from "react";
import { PublicImage } from "@/components/shared/public-image";

const showcaseCars = [
  { src: "/vehicles/toyota/fortuner.webp", alt: "Toyota Fortuner" },
  { src: "/vehicles/toyota/camry.webp", alt: "Toyota Camry" },
  { src: "/vehicles/toyota/alphard.webp", alt: "Toyota Alphard" },
  { src: "/vehicles/toyota/commuter.webp", alt: "Toyota Commuter" },
  { src: "/vehicles/toyota/altis.webp", alt: "Toyota Corolla Altis" },
  { src: "/vehicles/toyota/hiace.webp", alt: "Toyota HiAce" },
  { src: "/vehicles/toyota/coaster.webp", alt: "Toyota Coaster" },
];

export function HeroVisual({ startFrom }: { startFrom: string }) {
  const [index, setIndex] = useState(0);
  const total = showcaseCars.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [total]);

  const main = showcaseCars[index];
  const sideA = showcaseCars[(index + 1) % total];
  const sideB = showcaseCars[(index + 2) % total];

  return (
    <div className="relative min-w-0">
      <div className="pointer-events-none absolute top-0 right-0 z-0 h-48 w-72 overflow-hidden rounded-[1.75rem] rounded-bl-[3rem] sm:h-56 sm:w-80 lg:h-60 lg:w-96">
        <PublicImage
          src="/images/article-ao-nang-railay.png"
          alt=""
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "100% 42%" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/80 to-transparent" />
        <div className="absolute top-4 left-4 rounded-2xl bg-[#10192b] px-4 py-3 text-white shadow-lg">
          <p className="text-[11px] font-medium tracking-wide text-white/75">
            {startFrom}
          </p>
          <p className="text-3xl font-black leading-none tracking-tight">฿250</p>
        </div>
      </div>

      <div className="relative z-10 px-2 pt-24 sm:pt-28 lg:pt-[7.5rem]">
        <div className="relative mx-auto h-[17.5rem] w-[86%] max-w-xl sm:h-[18.25rem]">
          <PublicImage
            key={main.src}
            src={main.src}
            alt={main.alt}
            width={900}
            height={506}
            priority
            className="absolute inset-0 h-full w-full animate-car-focus object-contain object-bottom drop-shadow-[0_16px_24px_rgba(15,23,42,0.18)]"
          />
        </div>
        <div className="relative -mt-4 ml-auto h-20 w-72 sm:h-24 sm:w-96">
          <PublicImage
            key={sideA.src}
            src={sideA.src}
            alt={sideA.alt}
            width={420}
            height={236}
            className="absolute bottom-0 left-0 h-full w-[46%] animate-car-focus object-contain object-bottom drop-shadow-[0_8px_14px_rgba(15,23,42,0.14)]"
          />
          <PublicImage
            key={sideB.src}
            src={sideB.src}
            alt={sideB.alt}
            width={420}
            height={236}
            className="absolute bottom-0 right-0 h-full w-[50%] animate-car-focus object-contain object-bottom drop-shadow-[0_8px_14px_rgba(15,23,42,0.14)]"
          />
        </div>
      </div>
    </div>
  );
}
