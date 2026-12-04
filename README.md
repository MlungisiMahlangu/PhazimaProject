# Phazima Electrical Projects cc

Production website for **Phazima Electrical Projects cc**, an industrial and commercial
electrical contractor based in Modder East, Springs, Gauteng.

The site is a statically rendered Next.js App Router build with a small server route for
enquiry emails. It publishes no prices, no invented credentials and no fabricated
testimonials.

- **Business:** 082 549 7550 · phazimaelectpro@vodamail.co.za
- **Address:** 25D Outeniqua Avenue, Modder East, Springs, 1560
- **Hours:** Mon–Fri, 09:00–16:30

## Stack

| Area      | Choice                                                     |
| --------- | ---------------------------------------------------------- |
| Framework | Next.js 16 (App Router, Turbopack)                         |
| Language  | TypeScript, strict + `noUncheckedIndexedAccess`            |
| Styling   | Tailwind CSS v4 with tokenised theme, custom utilities     |
| UI        | Radix Dialog/Accordion, lucide-react, Motion               |
| Forms     | react-hook-form + zod, server-side re-validation           |
| Email     | Resend — owner notification + visitor confirmation, sandbox-first |
| Images    | Sharp pipeline → WebP + blur placeholders, `next/image`    |
| Hosting   | Vercel (Analytics + Speed Insights)                        |

## Design system

The site uses a navy and safety-yellow identity defined as Tailwind v4 theme tokens in
`src/app/globals.css`:

- `--color-ink-*` — navy scale used for text, headers and dark sections.
- `--color-safety-*` — yellow used for primary actions and accents. Yellow text only
  appears on navy backgrounds; links on white use the darker `safety-700`.
- `--color-steel-*`, `--color-mist-*`, `--color-cloud` — neutrals.
- Type: Sora (display), Manrope (body), Playfair Display (wordmark only).

Custom utilities include `.header-panel` (angled contact panel), `.hero-tag`,
`.about-clip`, `.pylon-texture` and `.eyebrow` / `.eyebrow-light`. The sticky header
condenses on scroll, and every quote CTA opens the global Radix dialog from
`src/components/quote/`.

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
| `npm run email:test`| Send both sample emails through the real pipeline  |
| `npm run brand`     | Rebuild the logo lockups, favicons and brand exports |

## Brand assets

The logo is a vector recreation of the client business card: the name sits on the
busbar line, three phase conductors fan from the node and the earth symbol is brown.
Run `npm run brand` after changing `src/components/brand/logo-geometry.ts` or the
colours in `logo-colors.ts`; it rebuilds the favicons, PWA icons, OG lockup and the
static exports in `public/brand/`. See `docs/BRAND.md`. If the client supplies
original vector artwork, the lockup components can be swapped for it.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For email | Resend API key |
| `CONTACT_FROM_EMAIL` | For email | Sender. Sandbox: `onboarding@resend.dev`. Live: an address on the verified domain |
| `CONTACT_TO_EMAIL` | For email | Real business inbox (intended recipient in sandbox) |
| `CONTACT_BCC_EMAIL` | No | Extra owner copy (comma-separated allowed) |
| `CONTACT_REPLY_TO` | No | Reply-to for the visitor confirmation (defaults to `CONTACT_TO_EMAIL`) |
| `EMAIL_SANDBOX` | Yes | `true` redirects **every** email to the sandbox inbox. Safe default |
| `EMAIL_SANDBOX_RECIPIENT` | For sandbox | The only inbox that can receive before a domain is verified |
| `SEND_CONFIRMATION_EMAIL` | No | `false` disables the visitor confirmation |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical origin, no trailing slash (metadata, sitemap, email links) |
| `NEXT_PUBLIC_GSC_VERIFICATION` | No | Google Search Console verification token |
| `UPSTASH_REDIS_REST_URL` / `_TOKEN` | No | Distributed rate limiting on serverless |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | No | Cloudflare Turnstile CAPTCHA (set both) |

Only `NEXT_PUBLIC_*` values are exposed to the browser.

### Email delivery

On a valid enquiry the API sends the **owner notification first** (the delivery of record)
and then a **visitor confirmation**. The response includes a reference such as
`PEP-20261204-K7X2` and whether the confirmation was sent. Failed confirmations never fail
the submission; failed owner emails always do.

- Sandbox mode addresses both emails to `EMAIL_SANDBOX_RECIPIENT`, prefixes subjects with
  `[SANDBOX]` and adds a banner. It is **impossible** to email the client by accident.
- Live mode refuses to start while `CONTACT_FROM_EMAIL` still uses `onboarding@resend.dev`.
- Without a key in development, emails are written to `.email-previews/` and the preview
  routes render them in the browser:
  `/api/dev/email-preview?type=owner|confirmation` (404 in production).
- Full step-by-step, phone test script, going-live checklist and troubleshooting:
  **[docs/EMAIL_SETUP.md](docs/EMAIL_SETUP.md)**.

## Editing content

Most copy lives in typed data files, not in JSX.

| File                        | What it controls                                                  |
| --------------------------- | ----------------------------------------------------------------- |
| `src/data/site.ts`          | Phone, WhatsApp, email, address, hours, nav, map, credit          |
| `src/data/services.ts`      | The ten services, summaries, inclusions, applications and FAQs    |
| `src/data/company.ts`       | Sector list, process steps and differentiators                    |
| `src/data/projects.ts`      | Gallery projects, categories, captions and featured selections    |
| `src/app/*/page.tsx`        | Page-specific headings, intro copy and metadata                   |
| `src/lib/structured-data.ts`| JSON-LD (Electrician, Service, FAQ, Breadcrumb)                   |

In `src/data/site.ts`:

- `SHOW_REGISTRATIONS` / `REGISTRATION_LINE` gate the single ECA credit line.
- `mission` and `vision` render only when given copy — they are intentionally blank.
- `websiteByPrefix` / `websiteByName` / `websiteByHref` drive the footer credit link (WEB-IN).
- `ABOUT_IMAGE` points at the home About-band photo. Swap its `id` for a real team photo
  once one is available; the current photo is the only AI-generated image on the site.
- Registration and VAT numbers, fax and founding year are deliberately not displayed.


Page metadata (title, description, canonical) is exported from each `page.tsx`; the
title template lives in `src/app/layout.tsx`.

### Photos

Source photographs are kept out of git in `_source/picss/`, with the home About-band
image under `_source/picss2/pics2/`. To refresh the site imagery:

1. Drop the originals into `_source/picss/` (or the folder named in the script).
2. Update the `file → slug` map at the top of `scripts/optimize-images.mjs` — entries can
   override `dir` per image.
3. Run `npm run images`.

The script writes optimised WebP files to `public/images/`, regenerates
`src/data/image-manifest.json` (dimensions + blur placeholder) and rebuilds the favicons
and writes the image manifest. Icons and logo exports are rebuilt separately with
`npm run brand`. Reference images by slug through `getImage()` in `src/lib/images.ts`.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository. The framework is detected
   automatically; no build overrides are needed.
3. Add the environment variables above for the Production (and Preview) environment.
4. Deploy. `NEXT_PUBLIC_SITE_URL` must match the live origin or canonical URLs and the
   sitemap will point at the wrong host.
5. Leave `EMAIL_SANDBOX=true` for the first deployment and test from a phone (see
   [docs/EMAIL_SETUP.md](docs/EMAIL_SETUP.md)). Verify the sending domain in Resend before
   switching `EMAIL_SANDBOX=false`.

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
- The enquiry endpoint validates with zod on the server, includes a honeypot, a 3-second
  time trap, an IP/email rate limit (Upstash when configured, in-memory fallback) and
  optional Turnstile. It never echoes unsanitised input into email HTML and never logs
  message bodies or addresses.
- Preview deployments (`VERCEL_ENV !== "production"`) send `noindex, nofollow`.

## Notes

- The business does **not** offer domestic electrical work (`offersDomestic: false`).
- No prices are published anywhere. Quotes follow a site assessment.
