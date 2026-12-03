import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { cn } from "@/lib/utils";

type LogoProps = {
  onDark?: boolean;
  className?: string;
  markClassName?: string;
  href?: string;
};

export function Logo({ onDark = false, className, markClassName, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="Phazima Electrical Projects — home"
      className={cn("group inline-flex items-center gap-2.5 min-[400px]:gap-3", className)}
    >
      <LogoMark
        onDark={onDark}
        className={cn(
          "h-10 w-10 transition-transform duration-300 group-hover:scale-105",
          markClassName,
        )}
      />
      <span className="flex flex-col">
        <span
          className={cn(
            "font-wordmark text-[1.3rem] leading-none font-extrabold tracking-[0.07em] min-[400px]:text-[1.45rem]",
            onDark ? "text-[#f2556a]" : "text-phase-red",
          )}
        >
          PHAZIMA
        </span>
        <span
          className={cn(
            "mt-[5px] text-[0.5rem] leading-none font-semibold tracking-[0.3em] uppercase max-[359px]:hidden min-[400px]:text-[0.55rem]",
            onDark ? "text-white/65" : "text-ink-500",
          )}
        >
          Electrical Projects
        </span>
      </span>
    </Link>
  );
}
