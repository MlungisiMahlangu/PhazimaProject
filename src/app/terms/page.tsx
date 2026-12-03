import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Website Terms",
  description:
    "Terms of use for the Phazima Electrical Projects cc website, including the basis on which information is published and quotes are provided.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-ink-900 pt-14 pb-12 text-white sm:pt-16">
        <div className="container-page">
          <p className="eyebrow eyebrow-light">Legal</p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Website terms</h1>
          <p className="mt-3 text-sm text-white/50">Last updated: 3 December 2026</p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container-page">
          <div className="max-w-3xl text-sm leading-relaxed text-ink-600">
            <p>
              These terms apply to your use of this website, operated by {site.name}. By
              using the site, you accept these terms.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Information on this website
            </h2>
            <p className="mt-3">
              The content is provided for general information about our services. It is not
              a quotation, offer or technical specification for any particular installation.
              Electrical work must be assessed on site, and no price is quoted until the
              scope has been established.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Quotes and work
            </h2>
            <p className="mt-3">
              Any quote we provide is based on the information and site conditions available
              at the time. Work is carried out according to the agreed scope, applicable
              standards and the conditions of the quote or contract. This website does not
              create a contract for electrical work.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Accuracy and availability
            </h2>
            <p className="mt-3">
              We take care to keep the information accurate and the site available, but we do
              not warrant that the site will be uninterrupted or error-free. Contact details
              may change; the details published here are the current details at the time of
              updating.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Intellectual property
            </h2>
            <p className="mt-3">
              The company name, logo, photographs and text on this site belong to{" "}
              {site.name} or are used with permission. You may not copy or reuse them for
              commercial purposes without written permission.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              External links
            </h2>
            <p className="mt-3">
              Links to third-party sites, such as Google Maps, are provided for convenience.
              We are not responsible for the content or privacy practices of those sites.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Liability
            </h2>
            <p className="mt-3">
              To the extent permitted by law, we are not liable for loss or damage arising
              from reliance on the general information on this website. Nothing in these
              terms limits rights that cannot be limited under South African law.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Governing law
            </h2>
            <p className="mt-3">These terms are governed by the laws of South Africa.</p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Contact
            </h2>
            <p className="mt-3">
              {site.name}, {site.address.full}. Telephone {site.phone.display}. Email{" "}
              <a href={site.emailHref} className="font-semibold text-safety-700">
                {site.email}
              </a>
              .
            </p>

            <p className="mt-10">
              See also our{" "}
              <Link href="/privacy-policy" className="font-semibold text-safety-700">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
