import { cn } from "@/lib/utils";

type LogoMarkProps = {
  className?: string;
  onDark?: boolean;
};

/**
 * Vector recreation of the Phazima logo: a busbar feeding a central node,
 * three phase conductors fanning upward, and an earth symbol below.
 */
export function LogoMark({ className, onDark = false }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Phazima Electrical Projects logo mark"
      className={cn("shrink-0", className)}
      fill="none"
    >
      <g
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.6"
        stroke={onDark ? "#ffffff" : "#18243a"}
      >
        <path d="M3 40h27.5" />
        <path d="M32 43.4V47" />
        <path d="M24 49.5h16" />
        <path d="M27 53.5h10" />
        <path d="M29.5 57.5h5" />
        <path d="M32 38.8 18 16" stroke="#d7263d" />
        <path d="M32 39V12.5" stroke="#f5c518" />
        <path d="M32 38.8 46 16" stroke="#2f5bea" />
      </g>
      <circle cx="32" cy="40" r="3.4" fill={onDark ? "#ffffff" : "#18243a"} />
      <circle cx="18" cy="16" r="2.6" fill="#d7263d" />
      <circle cx="32" cy="12.5" r="2.6" fill="#f5c518" />
      <circle cx="46" cy="16" r="2.6" fill="#2f5bea" />
    </svg>
  );
}
