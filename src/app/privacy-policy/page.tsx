import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Phazima Electrical Projects cc collects, uses and protects personal information submitted through this website, in line with POPIA.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-ink-950 pt-32 pb-12 text-white sm:pt-36">
        <div className="container-page">
          <p className="eyebrow eyebrow-light">Legal</p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">Privacy policy</h1>
          <p className="mt-3 text-sm text-white/50">Last updated: 3 December 2026</p>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container-page">
          <div className="max-w-3xl text-sm leading-relaxed text-ink-600">
            <p>
              This policy explains how {site.name} handles personal information submitted
              through this website. It is aligned with the Protection of Personal Information
              Act, 2013 (POPIA).
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Who we are
            </h2>
            <p className="mt-3">
              {site.name}, company registration {site.regNo}, based at {site.address.full}.
              You can contact us about privacy matters at{" "}
              <a href={site.emailHref} className="font-semibold text-brand-600">
                {site.email}
              </a>{" "}
              or {site.phone.display}.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Information we collect
            </h2>
            <p className="mt-3">
              When you submit the enquiry form, we receive the information you provide:
              name, company name (optional), phone number, email address, the service you
              are interested in, and your message. If you tick the consent box, we record
              that consent.
            </p>
            <p className="mt-3">
              We do not ask for identity numbers, financial information or special personal
              information through this website. Please do not include such information in
              the message field.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Why we use it
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>To respond to your enquiry and provide a quote or site assessment.</li>
              <li>To communicate with you about the work you asked about.</li>
              <li>To keep a record of enquiries for ordinary business purposes.</li>
            </ul>
            <p className="mt-3">
              We do not sell personal information, and we do not use it for unrelated
              marketing without your consent.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Sharing and service providers
            </h2>
            <p className="mt-3">
              Enquiry emails are delivered through a transactional email provider (Resend),
              which processes the message content for the purpose of delivery. Website
              hosting and analytics are provided by Vercel. These providers process
              information on our behalf and under their own security and privacy
              commitments.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Cookies and analytics
            </h2>
            <p className="mt-3">
              This site uses privacy-friendly, aggregated analytics to understand how pages
              perform. It does not use advertising cookies or sell behavioural data. If this
              changes, this policy will be updated.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              How long we keep it
            </h2>
            <p className="mt-3">
              Enquiry records are kept only for as long as needed to deal with the enquiry,
              maintain ordinary business records, and meet legal or contractual obligations.
              Information that is no longer needed is deleted or securely disposed of.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Your rights
            </h2>
            <p className="mt-3">
              Under POPIA you may request access to the personal information we hold about
              you, ask us to correct or delete it, or object to its processing. Send the
              request to the contact details above and we will respond within a reasonable
              time.
            </p>
            <p className="mt-3">
              If you are not satisfied with our response, you may complain to the Information
              Regulator (South Africa) at{" "}
              <a
                href="https://inforegulator.org.za"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-600"
              >
                inforegulator.org.za
              </a>
              .
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Security
            </h2>
            <p className="mt-3">
              We take reasonable technical and organisational measures to protect the
              information submitted through this site. No transmission over the internet is
              completely secure, so please avoid sending sensitive information through the
              enquiry form.
            </p>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink-900">
              Changes
            </h2>
            <p className="mt-3">
              This policy may be updated from time to time. The date at the top shows the
              latest revision.
            </p>

            <p className="mt-10">
              See also our{" "}
              <Link href="/terms" className="font-semibold text-brand-600">
                website terms
              </Link>{" "}
              and{" "}
              <Link href="/contact" className="font-semibold text-brand-600">
                contact details
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
