"use client";

import { track } from "@vercel/analytics";
import { buttonVariants, type ButtonVariantProps } from "@/components/ui/button";
import { useQuote } from "@/components/quote/QuoteProvider";
import { cn } from "@/lib/utils";

type QuoteButtonProps = ButtonVariantProps & {
  service?: string;
  source?: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

export function QuoteButton({
  service,
  source,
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
      onClick={() => {
        track("quote_open", {
          service: service ?? "general",
          source: source ?? "quote-modal",
        });
        openQuote(service, source);
      }}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
