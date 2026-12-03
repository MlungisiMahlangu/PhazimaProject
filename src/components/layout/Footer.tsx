import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Printer, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { nav, site } from "@/data/site";
import { services } from "@/data/services";
import { credentials } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink-950 text-white">
      <div className="phase-line" />
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Industrial and commercial electrical contracting from Springs, Gauteng.
              Installations, switchboards, standby power, solar and certification — carried
              out to standard and properly documented.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {credentials.slice(0, 4).map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/12 px-3 py-1.5 text-[0.7rem] font-medium tracking-wide text-white/65"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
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
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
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
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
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
                  <Phone className="h-4 w-4 shrink-0 text-brand-300" aria-hidden />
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
                  <MessageCircle className="h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                  WhatsApp {site.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="flex items-center gap-3 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                <span>
                  Mon–Fri 09:00–16:30
                  <br />
                  Closed weekends &amp; public holidays
                </span>
              </li>
              <li>
                <span className="flex items-center gap-3 text-white/45">
                  <Printer className="h-4 w-4 shrink-0" aria-hidden />
                  Fax {site.fax}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-4 text-xs text-white/45 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {year} {site.name}. All rights reserved.
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <span>Reg. No. {site.regNo}</span>
              <span>VAT No. {site.vatNo}</span>
              <span>Registered with ECB &amp; ECA</span>
            </p>
            <p>{site.websiteBy}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
