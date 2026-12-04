import Link from "next/link";
import { LogoFull } from "@/components/brand/LogoLockup";
import { LogoMark } from "@/components/brand/LogoMark";
import { cn } from "@/lib/utils";

type LogoProps = {
  onDark?: boolean;
  className?: string;
  href?: string;
  /** `auto` and `full` are the same lockup; `mark` is the icon only. */
  variant?: "auto" | "full" | "mark";
  /** Fill the available width and take height from the artwork (mobile header). */
  fluid?: boolean;
};

const accessibleName = "Phazima Electrical Projects, home";

export function Logo({
  onDark = false,
  className,
  href = "/",
  variant = "auto",
  fluid = false,
}: LogoProps) {
  const content =
    variant === "mark" ? (
      <LogoMark onDark={onDark} className={fluid ? "h-auto w-full" : "h-full w-auto"} />
    ) : (
      <LogoFull
        onDark={onDark}
        drawIn
        className={fluid ? "h-auto w-full sm:h-full sm:w-auto" : "h-full w-auto"}
      />
    );

  const classes = cn(
    "inline-flex min-w-0 items-center",
    fluid ? "flex-1" : "h-12",
    className,
  );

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
