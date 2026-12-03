import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const quoteHref = (service?: string) =>
  service ? `/contact?service=${encodeURIComponent(service)}` : "/contact";
