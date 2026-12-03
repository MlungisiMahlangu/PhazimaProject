import { Phone, MessageCircle } from "lucide-react";
import { site } from "@/data/site";

export function MobileActionBar() {
  return (
    <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-950/97 px-3 pt-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={site.phone.href}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4 text-brand-300" aria-hidden />
          Call us
        </a>
        <a
          href={site.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 text-sm font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
