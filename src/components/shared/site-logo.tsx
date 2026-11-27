import { PublicImage } from "@/components/shared/public-image";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface SiteLogoProps {
  className?: string;
  /** Visual height in px */
  height?: number;
  priority?: boolean;
  tone?: "dark" | "light";
}

export function SiteLogo({
  className,
  height = 48,
  tone = "dark",
  priority = false,
}: SiteLogoProps) {
  const light = tone === "light";

  return (
    <span
      className={cn("inline-flex items-center gap-2.5", className)}
      style={{ height }}
    >
      <PublicImage
        src="/logo.png"
        alt=""
        width={height}
        height={height}
        priority={priority}
        className="h-full w-auto shrink-0 object-contain"
      />
      <span className="flex min-w-0 flex-col justify-center leading-none">
        <span
          className={cn(
            "font-semibold tracking-tight",
            light ? "text-white" : "text-[#1B66C9]"
          )}
          style={{ fontSize: Math.round(height * 0.3) }}
        >
          phuketlinks
        </span>
        <span
          className={cn(
            "mt-0.5 tracking-tight",
            light ? "text-white/75" : "text-[#5E87B0]"
          )}
          style={{ fontSize: Math.round(height * 0.22) }}
        >
          taxi-tour
        </span>
      </span>
      <span className="sr-only">{siteConfig.name}</span>
    </span>
  );
}
