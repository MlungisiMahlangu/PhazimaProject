import { services } from "@/data/services";
import { site } from "@/data/site";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    telephone: site.phone.international,
    email: site.email,
    description:
      "Industrial and commercial electrical contractor in Springs, Gauteng. Installations, switchboard refurbishment, standby power, backup systems, solar, certification, load testing, LV jointing, overhead lines and underground cabling.",
    priceRange: "Quote on request",
    currenciesAccepted: "ZAR",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.province,
      postalCode: site.address.postalCode,
      addressCountry: "ZA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -26.2497,
      longitude: 28.4386,
    },
    areaServed: [
      { "@type": "City", name: "Springs" },
      { "@type": "City", name: "Brakpan" },
      { "@type": "City", name: "Benoni" },
      { "@type": "City", name: "Boksburg" },
      { "@type": "City", name: "Kempton Park" },
      { "@type": "AdministrativeArea", name: "East Rand" },
      { "@type": "AdministrativeArea", name: "Gauteng" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "16:30",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical contracting services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `${site.url}/services/${service.slug}`,
        },
      })),
    },
    knowsAbout: [
      "SANS 10142-1",
      "Occupational Health and Safety Act",
      "Electrical Certificates of Compliance",
      "Standby generator systems",
      "Low-voltage cable jointing",
      "Overhead line construction",
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export function serviceJsonLd(service: {
  title: string;
  summary: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": `${site.url}/#business` },
    areaServed: "Gauteng, South Africa",
    serviceType: service.title,
  };
}
