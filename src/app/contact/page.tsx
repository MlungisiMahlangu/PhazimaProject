import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { Accordion } from "@/components/ui/Accordion";
import { contactFaqs } from "@/data/faqs";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Phazima Electrical Projects cc in Modder East, Springs. Call 082 549 7550, WhatsApp, email or send the enquiry form for industrial and commercial electrical work in Gauteng.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  "We review the details you send through.",
  "We contact you to arrange a site assessment where needed.",
  "You receive a clear scope and a written quote.",
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const defaultService =
    service && services.some((item) => item.slug === service) ? service : "";

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", url: site.url },
      { name: "Contact", url: `${site.url}/contact` },
    ]),
    faqJsonLd(contactFaqs),
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Tell us what the site needs."
        description="Send the detail through, call, or WhatsApp. We will come back to you during business hours with the next practical step."
        imageId="substation-sunset-hero"
        imageAlt="Electrical substation at sunset"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-paper py-16 lg:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 xl:col-span-8">
            <span className="eyebrow">Enquiry form</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink-900 sm:text-4xl">
              Request a quote or a site assessment.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-500">
              No prices are published because every site is different. Give us the location
              and the work required, and we will assess it properly.
            </p>
            <div className="mt-8">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="overflow-hidden rounded-2xl bg-ink-900 text-white">
              <div className="h-1 bg-safety-500" />
              <div className="p-6">
                <h2 className="font-display text-xl font-semibold">Direct contact</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  For urgent site issues or standby plant problems, call or WhatsApp.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={site.phone.href}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                    {site.phone.display}
                  </a>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.08]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                    WhatsApp {site.whatsapp.display}
                  </a>
                  <a
                    href={site.emailHref}
                    className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-sm font-semibold break-all text-white transition-colors hover:bg-white/[0.08]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                    {site.email}
                  </a>
                </div>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.12em] text-white/40 uppercase">
                        Address
                      </dt>
                      <dd className="mt-1 text-white/75">
                        {site.address.line1}, {site.address.line2}
                        <br />
                        {site.address.city}, {site.address.postalCode}
                      </dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-safety-400" aria-hidden />
                    <div>
                      <dt className="text-xs font-semibold tracking-[0.12em] text-white/40 uppercase">
                        Business hours
                      </dt>
                      <dd className="mt-1 text-white/75">
                        Mon–Fri 09:00–16:30
                        <br />
                        Closed weekends &amp; public holidays
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-mist-200 bg-white p-6">
              <h3 className="font-display text-base font-semibold text-ink-900">
                What happens next
              </h3>
              <ol className="mt-4 space-y-3">
                {nextSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2.5 text-sm text-ink-600">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-safety-700"
                      aria-hidden
                    />
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-500">{site.serviceArea}</p>
          </aside>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Find us</span>
              <h2 className="mt-3 text-2xl font-semibold text-ink-900 sm:text-3xl">
                Modder East, Springs
              </h2>
              <p className="mt-2 text-sm text-ink-500">{site.address.full}</p>
            </div>
            <a
              href={site.mapDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-safety-700 hover:text-safety-800"
            >
              Get directions
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-mist-200">
            <iframe
              src={site.mapEmbed}
              title="Map showing Phazima Electrical Projects at 25D Outeniqua Avenue, Modder East, Springs"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </div>
          <p className="mt-3 text-xs text-ink-500">
            Please call ahead before visiting — the team is often on site.
          </p>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">Questions</span>
            <h2 className="mt-4 text-2xl font-semibold text-ink-900 sm:text-3xl">
              Before you send an enquiry
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              The questions we are asked most often. If yours is not here,{" "}
              <Link href="/contact" className="font-semibold text-safety-700">
                ask us directly
              </Link>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={contactFaqs} className="rounded-2xl bg-white px-6 py-2" />
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
