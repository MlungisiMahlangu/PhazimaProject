import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-ink-950 py-32 text-white">
      <div className="absolute inset-0 grid-lines opacity-25" />
      <div className="absolute -top-24 right-0 h-96 w-96 rounded-full bg-safety-500/10 blur-3xl" />
      <div className="container-page relative">
        <Logo onDark className="h-8 sm:h-12" />
        <p className="mt-12 font-display text-[6rem] leading-none font-bold text-white/[0.08] sm:text-[9rem]">
          404
        </p>
        <h1 className="mt-2 max-w-xl text-3xl font-semibold sm:text-4xl">
          That circuit does not go anywhere.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-white/60">
          The page you are looking for has moved or no longer exists. Head back to the home
          page, or contact us directly and we will point you in the right direction.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full sm:w-auto")}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to home
          </Link>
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
        </div>
      </div>
    </section>
  );
}
