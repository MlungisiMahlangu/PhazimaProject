import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { nav, REGISTRATION_LINE, SHOW_REGISTRATIONS, site, socials } from "@/data/site";
import { services } from "@/data/services";
import type { LucideIcon } from "lucide-react";

const socialIcons: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
};

export function Footer() {
  const year = new Date().getFullYear();
  const highlights = [
    SHOW_REGISTRATIONS ? REGISTRATION_LINE : null,
    "SANS 10142-1",
    "OHS Act",
    "Springs, Gauteng",
  ].filter((item): item is string => Boolean(item));

  return (
    <footer className="pylon-texture relative bg-ink-900 text-white">
      <div className="h-1 bg-safety-500" />
      <div className="container-page py-14 pb-24 lg:py-16 md:pb-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Industrial and commercial electrical contracting from Springs, Gauteng.
              Installations, switchboards, standby power, solar and certification — carried
              out to standard and properly documented.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/15 px-3 py-1.5 text-[0.7rem] font-medium tracking-wide text-white/70"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-safety-400 uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-safety-400 uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {service.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-safety-400 uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                <a
                  href={site.mapDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.postalCode}
                </a>
              </li>
              <li>
                <a
                  href={site.phone.href}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                  WhatsApp {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                <span>
                  Mon–Fri 09:00–16:30
                  <br />
                  Closed weekends &amp; public holidays
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-4 text-xs text-white/50 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li aria-hidden className="text-white/25">
                |
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li aria-hidden className="text-white/25">
                |
              </li>
              <li>
                <a href="/sitemap.xml" className="transition-colors hover:text-white">
                  Sitemap
                </a>
              </li>
            </ul>
            <div className="flex items-center gap-4">
              <p>{site.websiteBy}</p>
              {socials.length > 0 ? (
                <ul className="flex items-center gap-3">
                  {socials.map((social) => {
                    const Icon = socialIcons[social.icon] ?? MessageCircle;
                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-safety-500 hover:text-safety-400"
                        >
                          <Icon className="h-4 w-4" aria-hidden />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
