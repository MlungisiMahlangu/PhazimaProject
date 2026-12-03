import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold tracking-[0.01em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-500 text-white shadow-[0_10px_30px_-12px_rgba(215,38,61,0.75)] hover:bg-brand-600 hover:shadow-[0_14px_34px_-12px_rgba(215,38,61,0.85)]",
        dark: "bg-ink-900 text-white hover:bg-ink-700",
        outline:
          "border border-ink-900/20 bg-transparent text-ink-900 hover:border-ink-900/40 hover:bg-ink-900/5",
        outlineLight:
          "border border-white/30 bg-white/5 text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/10",
        ghost: "text-ink-700 hover:bg-ink-900/5 hover:text-ink-900",
        white: "bg-white text-ink-900 hover:bg-mist-100",
      },
      size: {
        sm: "min-h-10 px-4 text-[0.8rem]",
        md: "min-h-11 px-5 text-sm",
        lg: "min-h-12 px-7 text-[0.95rem]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ButtonLinkProps = ButtonVariantProps & {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  children,
  className,
  variant,
  size,
  ...props
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const classes = cn(buttonVariants({ variant, size }), className);

  if (isExternal) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
