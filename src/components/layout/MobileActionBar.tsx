"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export function MobileActionBar() {
  const pathname = usePathname();
  const message = encodeURIComponent(
    `Hello Phazima Electrical, I'm enquiring from your website (${pathname}).`,
  );

  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-900/97 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={site.phone.href}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-safety-500 text-sm font-bold text-ink-900"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Call us
        </a>
        <a
          href={`${site.whatsapp.href}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4 text-safety-400" aria-hidden />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
