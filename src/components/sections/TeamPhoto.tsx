import Image from "next/image";
import { getImageOrNull } from "@/lib/images";

/**
 * Owner/team photo slot. Add an optimised image to the manifest under
 * `team-photo` (public/images/team-photo.webp) and it will render here.
 * Until a real photograph is supplied, nothing is shown.
 */
export function TeamPhoto() {
  const image = getImageOrNull("team-photo");
  if (!image) return null;

  return (
    <figure className="mt-8 overflow-hidden rounded-2xl border border-mist-200">
      <Image
        quality={90}
        src={image.src}
        alt="The Phazima Electrical Projects team"
        width={image.width}
        height={image.height}
        sizes="(min-width: 1024px) 40vw, 90vw"
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        className="h-auto w-full"
      />
      <figcaption className="bg-white px-4 py-3 text-xs text-ink-500">
        The Phazima Electrical Projects team.
      </figcaption>
    </figure>
  );
}
