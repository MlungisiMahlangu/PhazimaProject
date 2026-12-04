"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Phone, RotateCcw } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep the console useful without logging page content or form values.
    console.error("[page error]", { digest: error.digest, name: error.name });
  }, [error]);

  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-ink-950 py-32 text-white">
      <div className="absolute inset-0 grid-lines opacity-25" />
      <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-safety-500/10 blur-3xl" />
      <div className="container-page relative">
        <Logo onDark className="h-8 sm:h-12" />
        <p className="mt-12 text-xs font-semibold tracking-[0.2em] text-safety-400 uppercase">
          Something went wrong
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
          This page tripped a breaker.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60">
          The page could not be loaded. Try again, or contact us directly — the team can
          help with the enquiry while we look into it.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full sm:w-auto")}
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Try again
          </button>
          <a
            href={site.phone.href}
            className={cn(
              buttonVariants({ variant: "outlineLight", size: "lg" }),
              "w-full sm:w-auto",
            )}
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {site.phone.display}
          </a>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outlineLight", size: "lg" }),
              "w-full sm:w-auto",
            )}
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
