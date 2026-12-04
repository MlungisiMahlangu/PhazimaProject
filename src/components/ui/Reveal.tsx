import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** CSS scroll-driven reveal; no client JS is shipped for this effect. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const style = delay
    ? ({ "--reveal-delay": `${delay}s` } as CSSProperties)
    : undefined;

  return (
    <div className={cn("reveal", className)} style={style}>
      {children}
    </div>
  );
}
