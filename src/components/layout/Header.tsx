"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Phone, X, MessageCircle, ArrowUpRight, Clock } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { buttonVariants } from "@/components/ui/button";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-white/10 bg-ink-950/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md"
          : "bg-gradient-to-b from-ink-950/75 via-ink-950/30 to-transparent",
      )}
    >
      <div className="phase-line opacity-90" />
      <div
        className={cn(
          "container-page flex items-center justify-between transition-all duration-500",
          solid ? "h-[68px]" : "h-[78px]",
        )}
      >
        <Logo onDark />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active ? "text-white" : "text-white/70 hover:text-white",
                )}
              >
                {item.label}
                {active ? (
                  <span
                    aria-hidden
                    className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-phase-red via-phase-yellow to-phase-blue"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={site.phone.href}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 xl:flex"
          >
            <Phone className="h-4 w-4 text-brand-300" aria-hidden />
            {site.phone.display}
          </a>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "primary", size: "sm" }), "hidden sm:inline-flex")}
          >
            Request a Quote
          </Link>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay fixed inset-0 z-[60] bg-ink-950/75 backdrop-blur-sm" />
              <Dialog.Content className="menu-panel fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col overflow-y-auto bg-ink-950 p-6 text-white shadow-2xl">
                <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                <div className="flex items-center justify-between">
                  <Logo onDark />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
                      aria-label="Close menu"
                    >
                      <X className="h-5 w-5" aria-hidden />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile" className="mt-10 flex flex-col gap-1">
                  {nav.map((item, index) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-white/10 py-4 font-display text-xl font-semibold text-white/90 transition-colors hover:text-white"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-[0.65rem] font-medium tracking-[0.2em] text-brand-300">
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300" />
                    </Link>
                  ))}
                </nav>

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-8 w-full")}
                >
                  Request a Quote
                </Link>

                <div className="mt-10 space-y-4 text-sm text-white/70">
                  <a href={site.phone.href} className="flex items-center gap-3 hover:text-white">
                    <Phone className="h-4 w-4 text-brand-300" aria-hidden />
                    {site.phone.display}
                  </a>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-brand-300" aria-hidden />
                    WhatsApp us
                  </a>
                  <p className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-brand-300" aria-hidden />
                    {site.hoursSummary}
                  </p>
                </div>

                <p className="mt-auto pt-10 text-xs leading-relaxed text-white/40">
                  {site.address.line1}, {site.address.line2}, {site.address.city},{" "}
                  {site.address.postalCode}
                </p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
