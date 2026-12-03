import { ShieldCheck, BadgeCheck, Building2, MapPin } from "lucide-react";
import { REGISTRATION_LINE, SHOW_REGISTRATIONS } from "@/data/site";

const items = [
  SHOW_REGISTRATIONS ? { icon: ShieldCheck, label: REGISTRATION_LINE } : null,
  { icon: BadgeCheck, label: "SANS 10142-1 workmanship" },
  { icon: Building2, label: "Industrial • Commercial • Project work" },
  { icon: MapPin, label: "Springs • East Rand • Gauteng" },
].filter((item): item is NonNullable<typeof item> => Boolean(item));

export function TrustStrip() {
  return (
    <section aria-label="How we work" className="border-b border-mist-200 bg-cloud">
      <div className="container-page grid grid-cols-1 gap-x-6 gap-y-4 py-5 sm:grid-cols-2 md:grid-cols-4 md:py-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-safety-700 ring-1 ring-mist-200">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-[0.76rem] leading-snug font-semibold text-ink-700">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
