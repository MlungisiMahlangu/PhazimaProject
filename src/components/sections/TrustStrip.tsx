import { ShieldCheck, BadgeCheck, Hash, Building2 } from "lucide-react";
import { site } from "@/data/site";

const items = [
  { icon: ShieldCheck, label: "ECB registered" },
  { icon: BadgeCheck, label: "ECA registered" },
  { icon: Hash, label: `Reg. ${site.regNo}` },
  { icon: Building2, label: "Industrial • Commercial • Project work" },
];

export function TrustStrip() {
  return (
    <section aria-label="Credentials" className="border-b border-mist-200 bg-white">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-5 py-6 md:grid-cols-4 md:py-7">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist-100">
              <Icon className="h-4 w-4 text-brand-600" aria-hidden />
            </span>
            <span className="text-[0.78rem] leading-snug font-semibold text-ink-700">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
