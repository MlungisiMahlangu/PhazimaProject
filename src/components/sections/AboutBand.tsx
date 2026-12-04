import Image from "next/image";
import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { ABOUT_IMAGE, site } from "@/data/site";
import { getImage } from "@/lib/images";

const reasons = [
  "Specialist expertise across industrial and commercial power",
  "Workmanship that meets SANS 10142-1 requirements",
  "Safety-led planning on every site",
  "Reliable delivery and clear communication",
  "Client-focused service from assessment to handover",
];

export function AboutBand() {
  const image = getImage(ABOUT_IMAGE.id);

  return (
    <section className="bg-ink-900 py-20 text-white lg:py-28">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="about-clip relative aspect-4/3 w-full overflow-hidden rounded-2xl sm:aspect-video lg:aspect-4/3">
            <Image
              quality={90}
              src={image.src}
              alt={ABOUT_IMAGE.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
            <span className="absolute bottom-0 left-0 h-1.5 w-24 bg-safety-500" aria-hidden />
          </div>
        </Reveal>

        <div>
          <span className="eyebrow eyebrow-light">About Phazima</span>
          <h2 className="mt-4 text-3xl leading-[1.08] font-semibold sm:text-4xl">
            Your Trusted Electrical Contractor
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65">
            {site.name} handles industrial and commercial projects from first assessment through
            installation, testing and handover. Based in Springs and working across South
            Africa, we keep sites safe, compliant and running.
          </p>

          <div className="mt-7">
            <ButtonLink href="/about" variant="primary">
              About Phazima
            </ButtonLink>
          </div>

          <ul className="mt-9 space-y-3.5 border-t border-white/10 pt-8">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3 text-sm leading-relaxed text-white/75">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-safety-500 text-ink-900">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
