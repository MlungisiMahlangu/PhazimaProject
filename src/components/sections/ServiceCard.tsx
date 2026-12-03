import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { getImage } from "@/lib/images";
import { serviceCardImages, serviceIcons } from "@/lib/service-icons";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
  priority = false,
  wide = false,
}: {
  service: Service;
  className?: string;
  priority?: boolean;
  wide?: boolean;
}) {
  const Icon = serviceIcons[service.slug];
  const image = getImage(serviceCardImages[service.slug] ?? "industrial-workshop-installation");

  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group card-hover flex flex-col overflow-hidden rounded-2xl border border-mist-200 bg-white",
        wide && "xl:min-h-[240px] xl:flex-row",
        className,
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden bg-mist-100",
          wide && "xl:aspect-auto xl:w-[42%] xl:shrink-0",
        )}
      >
        <Image
          src={image.src}
          alt={service.title}
          fill
          priority={priority}
          sizes={wide ? "(min-width: 1280px) 40vw, (min-width: 768px) 45vw, 92vw" : "(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"}
          placeholder="blur"
          blurDataURL={image.blurDataURL}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <span className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-ink-950/85 text-white backdrop-blur-sm">
          {Icon ? <Icon className="h-5 w-5" aria-hidden /> : null}
        </span>
        <span className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink-950/60 to-transparent" />
        <span className="absolute bottom-3 left-4 text-[0.65rem] font-semibold tracking-[0.16em] text-white/80 uppercase">
          {service.eyebrow}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col p-6",
          wide && "xl:justify-center xl:px-10 xl:py-8",
        )}
      >
        <h3 className="font-display text-lg leading-snug font-semibold text-ink-900">
          {service.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-500">
          {service.summary}
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-safety-700">
          Explore service
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
