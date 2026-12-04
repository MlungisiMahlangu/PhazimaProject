import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { QuoteButton } from "@/components/quote/QuoteButton";
import { CtaBand } from "@/components/sections/CtaBand";
import { getService, services } from "@/data/services";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { getImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/structured-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const image = getImage(service.heroImage);

  return {
    title: service.navTitle,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    keywords: service.keywords,
    openGraph: {
      title: `${service.title} | Phazima Electrical Projects`,
      description: service.summary,
      url: `/services/${service.slug}`,
      images: [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.title,
      description: service.summary,
      images: [image.src],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const supporting = service.supportingImages
    .map((id) => getProject(id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  const jsonLd = [
    serviceJsonLd(service),
    faqJsonLd(service.faqs),
    breadcrumbJsonLd([
      { name: "Home", url: site.url },
      { name: "Services", url: `${site.url}/services` },
      { name: service.navTitle, url: `${site.url}/services/${service.slug}` },
    ]),
  ];

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.summary}
        imageId={service.heroImage}
        imageAlt={service.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.navTitle },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <QuoteButton
            service={service.slug}
            source={`service-page:${service.slug}`}
            variant="primary"
            size="lg"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </QuoteButton>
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
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="eyebrow">Overview</span>
            <h2 className="mt-4 text-2xl font-semibold text-ink-900 sm:text-3xl">
              What the work involves
            </h2>
            <div className="prose-copy mt-5 max-w-3xl">
              <p>{service.intro}</p>
              <p>
                Work is carried out by an experienced team, coordinated around your
                operation, and tested before handover. Where certification applies, the
                installation is verified and documented.
              </p>
            </div>

            <div className="mt-10 grid gap-x-8 gap-y-4 border-t border-mist-200 pt-8 sm:grid-cols-2">
              {service.included.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-safety-500/15 text-ink-900">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  <p className="text-sm leading-relaxed text-ink-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 overflow-hidden rounded-2xl bg-ink-950 text-white">
              <div className="h-1 bg-safety-500" />
              <div className="p-6">
                <p className="eyebrow eyebrow-light">Next step</p>
                <h2 className="mt-3 font-display text-xl font-semibold">
                  Request a site assessment
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Send through the site details and the work required. We will assess what is
                  needed and quote on the scope — no prices are listed online because every
                  site is different.
                </p>
                <QuoteButton
                  service={service.slug}
                  source={`service-page:${service.slug}`}
                  variant="primary"
                  className="mt-6 w-full"
                >
                  Request a Quote
                </QuoteButton>
                <div className="mt-5 space-y-3 text-sm">
                  <a
                    href={site.phone.href}
                    className="flex items-center gap-3 text-white/75 hover:text-white"
                  >
                    <Phone className="h-4 w-4 text-safety-400" aria-hidden />
                    {site.phone.display}
                  </a>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white/75 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4 text-safety-400" aria-hidden />
                    WhatsApp us
                  </a>
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/60">
                  {site.hoursSummary}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-paper py-16 lg:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow">Applications</span>
              <h2 className="mt-4 text-2xl font-semibold text-ink-900 sm:text-3xl">
                Typical applications
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {service.applications.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-mist-300 bg-white px-4 py-2 text-[0.8rem] font-medium text-ink-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-mist-200 bg-white p-6">
                <h3 className="font-display text-base font-semibold text-ink-900">
                  Not sure whether this is the right scope?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  Describe the problem and we will point you to the correct work — even if
                  it is a smaller job than expected.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-safety-700 hover:text-safety-800"
                >
                  Talk to us
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {supporting.length > 0 ? (
        <section className="bg-white py-16 lg:py-20">
          <div className="container-page">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="eyebrow">On site</span>
                <h2 className="mt-3 text-2xl font-semibold text-ink-900 sm:text-3xl">
                  Related work
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900"
              >
                View the gallery
                <ArrowRight className="h-4 w-4 text-safety-700" aria-hidden />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {supporting.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.06}>
                  <figure className="overflow-hidden rounded-2xl border border-mist-200 bg-mist-50">
                    <Image
                      quality={90}
                      src={project.image.src}
                      alt={project.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                      placeholder="blur"
                      blurDataURL={project.image.blurDataURL}
                      className="h-auto w-full"
                    />
                    <figcaption className="px-4 py-3 text-xs font-medium text-ink-500">
                      {project.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow">Questions</span>
            <h2 className="mt-4 text-2xl font-semibold text-ink-900 sm:text-3xl">
              {service.navTitle} — common questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">
              If your question is not answered here, call or send it through and we will
              answer it directly.
            </p>
            <a
              href={site.phone.href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-safety-700 hover:text-safety-800"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {site.phone.display}
            </a>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={service.faqs} className="rounded-2xl bg-white px-6 py-2" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Also relevant</span>
              <h2 className="mt-3 text-2xl font-semibold text-ink-900 sm:text-3xl">
                Related services
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-900"
            >
              All services
              <ArrowRight className="h-4 w-4 text-safety-700" aria-hidden />
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} className="h-full" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
