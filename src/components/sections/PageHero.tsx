import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { getImage } from "@/lib/images";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, onDark = false }: { items: Crumb[]; onDark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-xs",
          onDark ? "text-white/55" : "text-ink-500",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 ? <ChevronRight className="h-3 w-3 opacity-50" aria-hidden /> : null}
            {item.href ? (
              <Link
                href={item.href}
                className={cn(
                  "transition-colors",
                  onDark ? "hover:text-white" : "hover:text-ink-900",
                )}
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={onDark ? "text-white/80" : "text-ink-800"}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  imageId?: string;
  imageAlt?: string;
  breadcrumbs?: Crumb[];
  size?: "md" | "lg";
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageId = "substation-sunset-hero",
  imageAlt = "Electrical substation at sunset",
  breadcrumbs,
  size = "md",
  children,
}: PageHeroProps) {
  const image = getImage(imageId);

  return (
    <section className="relative isolate overflow-hidden bg-ink-950 text-white">
      <Image
        quality={90}
        src={image.src}
        alt={imageAlt}
        fill
        preload
        sizes="100vw"
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        className="object-cover object-[62%_50%] opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/30" />
      <div className="absolute inset-0 grid-lines opacity-25" />

      <div
        className={cn(
          "container-page relative flex flex-col justify-end",
          size === "lg"
            ? "min-h-[440px] pb-14 md:min-h-[500px] md:pb-16"
            : "min-h-[340px] pb-12 md:min-h-[380px] md:pb-14",
        )}
      >
        <div className="pt-10 md:pt-14">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} onDark /> : null}
          <p className="eyebrow eyebrow-light mt-6">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-[2.35rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
