import { PublicImage } from "@/components/shared/public-image";
import { cn } from "@/lib/utils";

/** Car PNG with hover pop-out beyond the card edge */
export function VehicleHoverImage({
  src,
  alt,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  className,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/10] shrink-0 overflow-hidden rounded-t-[20px] bg-[#F4F8FC]",
        className
      )}
    >
      <PublicImage
        src={src}
        alt={alt}
        fill
        unoptimized
        className={cn(
          "pointer-events-none object-contain object-center p-4 transition-transform duration-300 ease-out motion-safe:sm:group-hover/vehicle:scale-[1.04]",
        )}
        sizes={sizes}
      />
    </div>
  );
}
