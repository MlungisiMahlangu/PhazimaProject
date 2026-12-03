import { services } from "@/data/services";

/**
 * Single source of truth for business details shown across the site.
 * Owner: “Phazima” Janjie Mahlangu
 *
 * Legal identifiers are intentionally not rendered anywhere in the UI or
 * structured data. Keep them here (commented) if they are ever needed again:
 *
 *   regNo: "2005/072560/23"
 *   vatNo: "4170224770"
 *   fax: "086 578 7264"
 *   registeredSince: 2005
 *   registrations: [
 *     "Registered with the Electrical Contracting Board (ECB)",
 *     "Registered with the Electrical Contractors' Association (ECA)",
 *   ]
 */
export const site = {
  name: "Phazima Electrical Projects cc",
  shortName: "Phazima Electrical",
  wordmark: "PHAZIMA",
  wordmarkSub: "ELECTRICAL PROJECTS",
  tagline: "Powering Industry. Connecting Possibilities.",
  owner: "“Phazima” Janjie Mahlangu",
  phone: {
    display: "082 549 7550",
    international: "+27 82 549 7550",
    href: "tel:+27825497550",
  },
  whatsapp: {
    href: "https://wa.me/27825497550",
    display: "082 549 7550",
  },
  email: "phazimaelectpro@vodamail.co.za",
  emailHref: "mailto:phazimaelectpro@vodamail.co.za",
  address: {
    line1: "25D Outeniqua Avenue",
    line2: "Modder East",
    city: "Springs",
    postalCode: "1560",
    province: "Gauteng",
    country: "South Africa",
    full: "25D Outeniqua Avenue, Modder East, Springs, 1560, Gauteng, South Africa",
    short: "Springs, Gauteng",
  },
  hours: [
    { days: "Monday – Friday", hours: "09:00 – 16:30" },
    { days: "Saturday, Sunday & public holidays", hours: "Closed" },
  ],
  hoursSummary: "Mon–Fri, 09:00–16:30",
  serviceArea:
    "Based in Springs, serving the East Rand and greater Gauteng. Larger projects considered further afield.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://phazima.co.za",
  mapEmbed:
    "https://maps.google.com/maps?q=25D%20Outeniqua%20Avenue%2C%20Modder%20East%2C%20Springs%2C%201560&t=&z=14&ie=UTF8&iwloc=&output=embed",
  mapDirections:
    "https://www.google.com/maps/dir/?api=1&destination=25D+Outeniqua+Avenue%2C+Modder+East%2C+Springs%2C+1560",
  quoteServiceParam: "service",
  websiteBy: "Website by your studio",
} as const;

/** Client notes: domestic electrical work is discontinued. Do not advertise it. */
export const OFFERS_DOMESTIC = false;

/** One modest registration line on About and in the footer. */
export const SHOW_REGISTRATIONS = true;
export const REGISTRATION_LINE = "Registered with the ECB & ECA";

/**
 * Optional Mission & Vision copy. Render only when non-empty.
 * Leave blank until the client supplies wording.
 */
export const mission = "";
export const vision = "";

/**
 * Home About-band image. This is the only AI-generated image on the site and
 * must never be captioned as company work. Swap `id` for a real team photo
 * once the client supplies one.
 */
export const ABOUT_IMAGE = {
  id: "about-electrician-control-panel",
  alt: "Electrician servicing an industrial control panel in a plant.",
} as const;

/**
 * Social profiles. Only real URLs belong here — never use "#".
 * Add Facebook/Instagram entries when the client supplies the URLs.
 */
export const socials = [
  { label: "WhatsApp", href: site.whatsapp.href, icon: "whatsapp" as const },
  // { label: "Facebook", href: "https://www.facebook.com/...", icon: "facebook" as const },
  // { label: "Instagram", href: "https://www.instagram.com/...", icon: "instagram" as const },
];

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((service) => ({
      label: service.navTitle,
      href: `/services/${service.slug}`,
    })),
  },
  { label: "Projects", href: "/projects" },
  { label: "Contact Us", href: "/contact" },
];
