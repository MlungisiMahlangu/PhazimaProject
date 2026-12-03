# Phazima Electrical Projects cc

Production website for **Phazima Electrical Projects cc**, an industrial and commercial
electrical contractor based in Modder East, Springs, Gauteng.

The site is a statically rendered Next.js App Router build with a small server route for
enquiry emails. It publishes no prices, no invented credentials and no fabricated
testimonials.

- **Business:** 082 549 7550 · phazimaelectpro@vodamail.co.za
- **Address:** 25D Outeniqua Avenue, Modder East, Springs, 1560
- **Hours:** Mon–Fri 09:00–16:30 (closed weekends and public holidays)

## Stack

| Area      | Choice                                                     |
| --------- | ---------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack)                         |
| Language  | TypeScript, strict + `noUncheckedIndexedAccess`            |
| Styling   | Tailwind CSS v4 with tokenised theme, custom utilities     |
| UI        | Radix Dialog/Accordion, lucide-react, Motion               |
| Forms     | react-hook-form + zod, server-side re-validation           |
| Email     | Resend (server-only, graceful 503 when unconfigured)       |
| Images    | Sharp pipeline → WebP + blur placeholders, `next/image`    |
| Hosting   | Vercel (Analytics + Speed Insights)                        |

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in what you need
npm run dev
```

Open http://localhost:3000.

The enquiry form and email need a Resend API key to work. Without one the API returns a
clear `503` and the UI tells the visitor to call or WhatsApp instead — the rest of the site
is fully functional.

### Scripts

| Command             | Purpose                                            |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Local development server                           |
| `npm run build`     | Production build                                   |
| `npm run start`     | Serve the production build locally                 |
| `npm run lint`      | ESLint                                             |
| `npm run typecheck` | TypeScript, no emit                                |
| `npm run format`    | Prettier (Tailwind class sorting)                  |
| `npm run images`    | Rebuild WebP images, blur data and icons           |

## Environment variables

| Variable               | Required | Purpose                                                    |
| ---------------------- | -------- | ---------------------------------------------------------- |
| `RESEND_API_KEY`       | For email | Resend API key                                             |
| `CONTACT_TO_EMAIL`     | For email | Inbox that receives enquiries                              |
| `CONTACT_FROM_EMAIL`   | For email | Verified Resend sender, e.g. `Phazima Website <web@domain>`|
| `NEXT_PUBLIC_SITE_URL` | Yes      | Canonical origin, no trailing slash (used in metadata/SEO) |

None of these are exposed to the browser except `NEXT_PUBLIC_SITE_URL`.

## Editing content

Most copy lives in typed data files, not in JSX.

| File                        | What it controls                                                  |
| --------------------------- | ----------------------------------------------------------------- |
| `src/data/site.ts`          | Phone, WhatsApp, email, address, hours, registrations, nav, map   |
| `src/data/services.ts`      | The ten services, summaries, inclusions, applications and FAQs    |
| `src/data/company.ts`       | Sector list, process steps and differentiators                    |
| `src/data/projects.ts`      | Gallery projects, categories, captions and featured selections    |
| `src/app/*/page.tsx`        | Page-specific headings, intro copy and metadata                   |
| `src/lib/structured-data.ts`| JSON-LD (Electrician, Service, FAQ, Breadcrumb)                   |

Page metadata (title, description, canonical) is exported from each `page.tsx`; the
title template lives in `src/app/layout.tsx`.

### Photos

Source photographs are kept out of git in `_source/picss/`. To refresh the site imagery:

1. Drop the originals into `_source/picss/`.
2. Update the `file → slug` map at the top of `scripts/optimize-images.mjs`.
3. Run `npm run images`.

The script writes optimised WebP files to `public/images/`, regenerates
`src/data/image-manifest.json` (dimensions + blur placeholder) and rebuilds the favicons
from the inline logo. Reference images by slug through `getImage()` in `src/lib/images.ts`.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository. The framework is detected
   automatically; no build overrides are needed.
3. Add the environment variables above for the Production (and Preview) environment.
4. Deploy. `NEXT_PUBLIC_SITE_URL` must match the live origin or canonical URLs and the
   sitemap will point at the wrong host.
5. Verify the sending domain in Resend, then send a test enquiry.

### Custom domain

1. Add the domain in **Vercel → Project → Settings → Domains**.
2. At the DNS provider:
   - apex/root (`example.co.za`): `A` record to Vercel's provided IP, or `ALIAS`/`ANAME`
     if the provider supports it;
   - `www`: `CNAME` to `cname.vercel-dns.com`.
3. Wait for Vercel to issue the TLS certificate, then set `NEXT_PUBLIC_SITE_URL` to the
   final HTTPS origin and redeploy.

## Security and SEO

- Security headers and a Content-Security-Policy are set in `next.config.ts`. The dev-only
  `unsafe-eval` allowance is gated on `NODE_ENV`; the Google Maps frame and Vercel
  Analytics/Speed Insights origins are explicitly allowed.
- `sitemap.ts`, `robots.ts`, `manifest.ts` and a generated OG image are included.
- Structured data covers the business, services, FAQs and breadcrumbs.
- The enquiry endpoint validates with zod on the server, includes a honeypot field and a
  basic in-memory rate limit. It never echoes unsanitised input into the email HTML.

## Notes

- The business does **not** offer domestic electrical work (`offersDomestic: false`).
- No prices are published anywhere. Quotes follow a site assessment.
