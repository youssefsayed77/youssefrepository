import logo from "../assets/volcano-logo.svg";
import { cn } from "../utils/cn";

type Locale = "en" | "ar";

interface BrandLogoProps {
  locale?: Locale;
  compact?: boolean;
  withTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  locale = "en",
  compact = false,
  withTagline = true,
  className,
}: BrandLogoProps) {
  const brandName = locale === "ar" ? "فولكانو" : "VOLCANO";
  const tagline = locale === "ar" ? "إكسسوارات وهدايا" : "ACCESSORIES AND GIFTS";

  return (
    <div className={cn("flex items-center gap-3", compact && "gap-2", className)}>
      <img
        src={logo}
        alt="Volcano logo"
        className={cn(
          "object-contain drop-shadow-[0_0_24px_rgba(199,154,82,0.28)]",
          compact ? "h-11 w-11" : "h-20 w-20"
        )}
      />
      <div className="space-y-0.5">
        <div
          className={cn(
            "font-semibold uppercase tracking-[0.22em] text-[var(--text-primary)]",
            compact ? "text-lg" : "text-3xl"
          )}
        >
          {brandName}
        </div>
        {withTagline ? (
          <p className={cn("text-[0.7rem] tracking-[0.26em] text-[#c89a51]", compact && "text-[0.6rem]")}>{tagline}</p>
        ) : null}
      </div>
    </div>
  );
}
