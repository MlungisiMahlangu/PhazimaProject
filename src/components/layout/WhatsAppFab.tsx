"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function WhatsAppFab() {
  const pathname = usePathname();
  const message = encodeURIComponent(
    `Hello Phazima Electrical, I'm enquiring from your website (${pathname}).`,
  );

  return (
    <a
      href={`${site.whatsapp.href}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat to Phazima Electrical on WhatsApp"
      className="group fixed right-6 bottom-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full border-2 border-safety-500 bg-ink-900 text-safety-400 shadow-[0_18px_40px_-18px_rgba(6,19,43,0.8)] transition-transform duration-300 hover:scale-105 md:flex"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
      <span className="pointer-events-none absolute right-full mr-3 rounded-md bg-ink-900 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        Chat on WhatsApp
      </span>
    </a>
  );
}
