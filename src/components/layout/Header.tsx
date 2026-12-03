"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white transition-all duration-300",
        scrolled
          ? "border-mist-200 shadow-[0_8px_30px_-20px_rgba(6,19,43,0.45)]"
          : "border-transparent",
      )}
    >
      <div className="relative">
        <div
          className={cn(
            "container-page flex items-center justify-between gap-4 transition-all duration-300",
            scrolled ? "h-16" : "h-20",
            "xl:pr-[21rem]",
          )}
        >
          <Logo markClassName={scrolled ? "h-9 w-9" : "h-11 w-11"} />

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setServicesOpen(false);
                  }}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={cn(
                        "relative inline-flex items-center px-3 py-2 text-sm font-semibold transition-colors",
                        isActive(item.href)
                          ? "text-ink-900"
                          : "text-ink-600 hover:text-ink-900",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute inset-x-3 -bottom-1 h-[3px] rounded-full bg-safety-500 transition-transform duration-300",
                          isActive(item.href) ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                    <button
                      type="button"
                      aria-label="Show services"
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((value) => !value)}
                      className="-ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-mist-100 hover:text-ink-900"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-300",
                          servicesOpen && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>
                  </div>

                  <div
                    className={cn(
                      "absolute top-full left-1/2 z-50 w-[34rem] -translate-x-1/2 pt-4 transition-all duration-200",
                      servicesOpen
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0",
                    )}
                  >
                    <div className="overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-[0_30px_70px_-30px_rgba(6,19,43,0.5)]">
                      <div className="flex items-center justify-between border-b border-mist-200 bg-cloud px-5 py-3">
                        <p className="text-[0.65rem] font-bold tracking-[0.18em] text-ink-500 uppercase">
                          Electrical services
                        </p>
                        <Link
                          href="/services"
                          className="inline-flex items-center gap-1 text-[0.72rem] font-bold text-ink-900 hover:text-safety-700"
                        >
                          All services
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      </div>
                      <ul className="grid grid-cols-2 gap-1 p-3">
                        {services.map((service) => (
                          <li key={service.slug}>
                            <Link
                              href={`/services/${service.slug}`}
                              className="block rounded-lg px-3 py-2 text-[0.8rem] leading-snug font-medium text-ink-600 transition-colors hover:bg-mist-100 hover:text-ink-900"
                            >
                              {service.navTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2 text-sm font-semibold transition-colors",
                    isActive(item.href) ? "text-ink-900" : "text-ink-600 hover:text-ink-900",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-1 h-[3px] rounded-full bg-safety-500 transition-transform duration-300",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phone.href}
              className="hidden items-center gap-2 text-sm font-bold text-ink-900 hover:text-safety-700 lg:flex xl:hidden"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone.display}
            </a>

            <a
              href={site.phone.href}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-safety-500 px-4 text-[0.8rem] font-bold text-ink-900 transition-colors hover:bg-safety-400 lg:hidden"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call
            </a>

            <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-mist-300 text-ink-900 transition-colors hover:bg-mist-100 lg:hidden"
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" aria-hidden />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="menu-overlay fixed inset-0 z-[60] bg-ink-950/60 backdrop-blur-sm" />
                <Dialog.Content className="menu-panel fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col overflow-y-auto bg-ink-900 p-6 text-white shadow-2xl">
                  <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                  <div className="flex items-center justify-between">
                    <Logo onDark />
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
                        aria-label="Close menu"
                      >
                        <X className="h-5 w-5" aria-hidden />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile" className="mt-8 flex flex-col">
                    {nav.map((item) =>
                      item.children ? (
                        <details key={item.href} className="group border-b border-white/10">
                          <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-display text-lg font-semibold text-white">
                            {item.label}
                            <ChevronDown
                              className="h-4 w-4 text-safety-400 transition-transform group-open:rotate-180"
                              aria-hidden
                            />
                          </summary>
                          <div className="pb-3">
                            <Link
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              className="block py-2 text-[0.8rem] font-semibold text-safety-300"
                            >
                              All services
                            </Link>
                            <ul className="grid grid-cols-1 gap-0.5">
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="block rounded-lg px-2 py-2 text-[0.84rem] text-white/75 hover:bg-white/5 hover:text-white"
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </details>
                      ) : (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="border-b border-white/10 py-3.5 font-display text-lg font-semibold text-white/90 transition-colors hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ),
                    )}
                  </nav>

                  <QuoteButton size="lg" className="mt-6 w-full">
                    Request a Quote
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </QuoteButton>

                  <div className="mt-8 space-y-3.5 text-sm text-white/70">
                    <a href={site.phone.href} className="flex items-center gap-3 hover:text-white">
                      <Phone className="h-4 w-4 text-safety-400" aria-hidden />
                      {site.phone.display}
                    </a>
                    <a href={site.emailHref} className="flex items-center gap-3 break-all hover:text-white">
                      <Mail className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                      {site.email}
                    </a>
                    <a
                      href={site.whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4 text-safety-400" aria-hidden />
                      WhatsApp us
                    </a>
                    <p className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-safety-400" aria-hidden />
                      {site.hoursSummary}
                    </p>
                  </div>

                  <p className="mt-auto pt-8 text-xs leading-relaxed text-white/45">
                    {site.address.line1}, {site.address.line2}, {site.address.city},{" "}
                    {site.address.postalCode}
                  </p>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>

        {/* Angled navy contact panel, flush with the right edge on wide screens. */}
        <div className="header-panel absolute inset-y-0 right-0 hidden items-center gap-7 bg-ink-900 pr-6 pl-14 text-white xl:flex xl:pr-10">
          <a href={site.phone.href} className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-safety-400 transition-colors group-hover:bg-white/15">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.58rem] font-semibold tracking-[0.18em] text-white/50 uppercase">
                Call us
              </span>
              <span className="text-[0.82rem] font-bold">{site.phone.display}</span>
            </span>
          </a>
          <a href={site.emailHref} className="group flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-safety-500 text-ink-900">
              <Mail className="h-4 w-4" aria-hidden />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.58rem] font-semibold tracking-[0.18em] text-white/50 uppercase">
                Email us
              </span>
              <span className="max-w-[13rem] truncate text-[0.78rem] font-semibold text-white/90">
                {site.email}
              </span>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
