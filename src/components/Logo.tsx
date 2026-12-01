import { useId } from "react";
import { BRAND } from "@/constants";
import { cn } from "@/lib/utils";

type LogoMarkProps = {
  size?: number;
  className?: string;
};

/**
 * Inline SVG brand mark — cyan gradient badge with a lightning bolt
 * cutting through a geometric "M" stroke.
 */
export function LogoMark({ size = 36, className }: LogoMarkProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, "");
  const badge = `mg-badge-${uid}`;
  const rim = `mg-rim-${uid}`;
  const bolt = `mg-bolt-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label={BRAND}
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={badge} x1="6" y1="3" x2="42" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#22D3EE" />
          <stop offset="0.55" stopColor="#0BA5B8" />
          <stop offset="1" stopColor="#0E7490" />
        </linearGradient>
        <linearGradient id={rim} x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id={bolt} x1="18" y1="8" x2="30" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E4FDFF" />
        </linearGradient>
      </defs>

      <rect width="48" height="48" rx="12" fill={`url(#${badge})`} />
      <rect
        x="0.9"
        y="0.9"
        width="46.2"
        height="46.2"
        rx="11.3"
        fill="none"
        stroke={`url(#${rim})`}
        strokeWidth="1.4"
      />

      <path
        d="M12.5 35.5V15.4L24 27.2L35.5 15.4V35.5"
        fill="none"
        stroke="#04141A"
        strokeOpacity="0.9"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M28.6 7.6L16.4 25.6H22.6L20.1 40.4L32.7 22.2H26.2L28.6 7.6Z"
        fill={`url(#${bolt})`}
        stroke="#04141A"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type LogoProps = {
  markSize?: number;
  className?: string;
  wordmarkClassName?: string;
};

/** Mark + two-tone "Marvel Gadgets" wordmark. */
export function Logo({ markSize = 36, className, wordmarkClassName }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark size={markSize} />
      <span
        className={cn(
          "font-display text-lg font-semibold tracking-tight text-ink",
          wordmarkClassName,
        )}
      >
        Marvel
        <span className="text-muted"> Gadgets</span>
      </span>
    </span>
  );
}