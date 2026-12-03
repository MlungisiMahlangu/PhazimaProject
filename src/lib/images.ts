import manifest from "@/data/image-manifest.json";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
};

const images = manifest as Record<string, SiteImage>;

export function getImage(id: string): SiteImage {
  const image = images[id];
  if (!image) throw new Error(`Unknown image: ${id}`);
  return image;
}

export function getImageOrNull(id: string): SiteImage | null {
  return images[id] ?? null;
}

export const heroImage = getImage("substation-sunset-hero");
export const ctaImage = getImage("substation-golden-hour");
