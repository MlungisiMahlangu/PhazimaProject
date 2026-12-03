"use client";

import { buttonVariants, type ButtonVariantProps } from "@/components/ui/button";
import { useQuote } from "@/components/quote/QuoteProvider";
import { cn } from "@/lib/utils";

type QuoteButtonProps = ButtonVariantProps & {
  service?: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

export function QuoteButton({
  service,
  className,
  children,
  variant,
  size,
  ...props
}: QuoteButtonProps) {
  const { openQuote } = useQuote();

  return (
    <button
      type="button"
      onClick={() => openQuote(service)}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
