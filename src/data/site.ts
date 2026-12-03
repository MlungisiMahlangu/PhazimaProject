export const site = {
  name: "Phazima Electrical Projects cc",
  shortName: "Phazima Electrical",
  wordmark: "PHAZIMA",
  wordmarkSub: "ELECTRICAL PROJECTS",
  tagline: "New Electrical Connection and Maintenance",
  owner: "“Phazima” Janjie Mahlangu",
  regNo: "2005/072560/23",
  vatNo: "4170224770",
  registeredSince: 2005,
  registrations: [
    "Registered with the Electrical Contracting Board (ECB)",
    "Registered with the Electrical Contractors' Association (ECA)",
  ],
  phone: {
    display: "082 549 7550",
    international: "+27 82 549 7550",
    href: "tel:+27825497550",
  },
  whatsapp: {
    href: "https://wa.me/27825497550",
    display: "082 549 7550",
  },
  fax: "086 578 7264",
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
  /** Client notes: domestic electrical work is discontinued. */
  offersDomestic: false,
  quoteServiceParam: "service",
  websiteBy: "Website by your studio",
} as const;

export type NavItem = { label: string; href: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const credentials = [
  "ECB registered",
  "ECA registered",
  `Reg. ${site.regNo}`,
  "VAT registered",
  "Registered 2005",
];
