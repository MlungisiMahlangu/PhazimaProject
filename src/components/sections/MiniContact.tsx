import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MiniContact() {
  return (
    <section className="bg-paper py-16 lg:py-20">
      <div className="container-page">
        <div className="grid gap-8 rounded-2xl border border-mist-200 bg-white p-6 md:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3 text-2xl font-semibold text-ink-900 sm:text-3xl">
              Speak to the team directly.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
              For quotes, site assessments and standby plant maintenance, call or send the
              details through. Based in Springs, serving the East Rand and greater Gauteng.
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <a
                href={site.phone.href}
                className={cn(buttonVariants({ variant: "dark", size: "md" }), "w-full sm:w-auto")}
              >
                <Phone className="h-4 w-4" aria-hidden />
                {site.phone.display}
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "md" }),
                  "w-full sm:w-auto",
                )}
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp
              </a>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "md" }),
                  "w-full sm:w-auto",
                )}
              >
                All contact details
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 border-t border-mist-200 pt-6 sm:grid-cols-2 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                <Clock className="h-3.5 w-3.5 text-safety-700" aria-hidden />
                Hours
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">
                Mon–Fri 09:00–16:30
                <br />
                <span className="text-ink-500">Closed weekends &amp; public holidays</span>
              </p>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                <MapPin className="h-3.5 w-3.5 text-safety-700" aria-hidden />
                Visit
              </p>
              <a
                href={site.mapDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm leading-relaxed text-ink-700 hover:text-safety-700"
              >
                {site.address.line1}
                <br />
                {site.address.line2}, {site.address.city}, {site.address.postalCode}
              </a>
            </div>
            <div className="sm:col-span-2">
              <a
                href={site.emailHref}
                className="flex items-center gap-2 text-sm break-all text-ink-700 hover:text-safety-700"
              >
                <Mail className="h-4 w-4 shrink-0 text-safety-700" aria-hidden />
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
