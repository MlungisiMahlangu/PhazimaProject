import Link from "next/link";
import { LogoCompact, LogoFull } from "@/components/brand/LogoLockup";
import { LogoMark } from "@/components/brand/LogoMark";
import { cn } from "@/lib/utils";

type LogoProps = {
  onDark?: boolean;
  className?: string;
  href?: string;
  /** `auto` = full lockup from 640px up, compact below. */
  variant?: "auto" | "full" | "compact" | "mark";
};

const accessibleName = "Phazima Electrical Projects, home";

export function Logo({ onDark = false, className, href = "/", variant = "auto" }: LogoProps) {
  const content = (() => {
    if (variant === "mark") {
      return <LogoMark onDark={onDark} className="h-full w-auto" />;
    }
    if (variant === "compact") {
      return <LogoCompact onDark={onDark} drawIn className="h-full w-auto" />;
    }
    if (variant === "full") {
      return <LogoFull onDark={onDark} drawIn className="h-full w-auto" />;
    }
    return (
      <>
        <LogoFull onDark={onDark} drawIn className="hidden h-full w-auto sm:block" />
        <LogoCompact onDark={onDark} drawIn className="block h-full w-auto sm:hidden" />
      </>
    );
  })();

  const classes = cn("inline-flex h-12 items-center", className);

  if (!href) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href={href} className={classes}>
      {content}
      <span className="sr-only">{accessibleName}</span>
    </Link>
  );
}
