# Email setup

The enquiry form sends two emails through [Resend](https://resend.com):

1. **Owner notification** — to the business, with reply/call/WhatsApp buttons.
2. **Visitor confirmation** — "we received your enquiry" with a reference number.

Until the client's domain is verified in Resend, everything runs in **sandbox mode**:
both emails are redirected to one test inbox and prefixed `[SANDBOX]`, so the client and
real visitors can never be emailed by accident.

---

## 1. Create the Resend account (with the test Gmail)

1. Sign up at <https://resend.com> using **shaunmlungisi4@gmail.com**.
2. Confirm the email address.
3. Resend → **API Keys** → **Create API Key** (Sending access is enough). Copy it — it is
   shown once.

> Why this address? Without a verified domain, Resend can only deliver to the address that
> owns the account. That is why sandbox mode uses this inbox.

---

## 2. Add the environment variables

### Locally

Copy `.env.example` to `.env.local` and fill in:

```dotenv
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL="Phazima Electrical <onboarding@resend.dev>"
CONTACT_TO_EMAIL=phazimaelectpro@vodamail.co.za
EMAIL_SANDBOX=true
EMAIL_SANDBOX_RECIPIENT=shaunmlungisi4@gmail.com
SEND_CONFIRMATION_EMAIL=true
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Restart `npm run dev` after changing `.env.local` (Next.js only reads it at boot).

### On Vercel

Project → **Settings → Environment Variables**. Add every variable above with:

- Environment: **Production _and_ Preview** (tick both).
- `NEXT_PUBLIC_SITE_URL`: for a test deployment use the Vercel URL, e.g.
  `https://phazima.vercel.app` (no trailing slash).

Then **Deployments → ⋯ → Redeploy**. Environment changes do not apply to existing
deployments until you redeploy.

---

## 3. Test from your phone

1. Open the deployed URL on your phone.
2. Fill in the enquiry form. Use **shaunmlungisi4@gmail.com** as the visitor email.
3. Send it.
4. Open the Gmail app. Check **Primary**, **Promotions** and **Spam**.
5. You should receive **two** emails, both starting with `[SANDBOX]`:
   - `[SANDBOX] New enquiry: … | …`
   - `[SANDBOX] We've received your enquiry | Phazima Electrical Projects`

### Test checklist

- [ ] Both emails arrive (check spam too).
- [ ] The page shows a reference number, e.g. `PEP-20261204-K7X2`.
- [ ] Replying to the owner email addresses the visitor.
- [ ] Replying to the confirmation goes to the test inbox (not the client).
- [ ] **Reply by email**, **Call** and **WhatsApp** buttons work on the phone.
- [ ] Logo **and** the PHAZIMA wordmark are visible with images blocked (Gmail asks;
      use "Display images below" and check both states).
- [ ] Gmail light mode and dark mode both readable on mobile.
- [ ] Nothing lands in spam.

### Without an API key

In development an empty `RESEND_API_KEY` is not an error. The form succeeds and the
rendered emails are written to `.email-previews/` (git-ignored). You can also open:

- `http://localhost:3000/api/dev/email-preview?type=owner`
- `http://localhost:3000/api/dev/email-preview?type=confirmation`

These routes return **404 in production**.

### Command-line test

```bash
npm run email:test          # sandbox: sends both emails to EMAIL_SANDBOX_RECIPIENT
npm run email:test -- --live  # only when you really mean LIVE mode
```

It prints the mode, reference and Resend message IDs. It refuses to run in live mode
without `--live`.

---

## 4. Going live

Complete these in order:

1. **Register the domain** (e.g. `phazima.co.za`).
2. Resend → **Domains → Add Domain**. Add the **SPF**, **DKIM** and (recommended)
   **DMARC** records at the registrar or in Vercel DNS. Wait for **Verified**.
3. Set the sender to an address on that domain:
   ```dotenv
   CONTACT_FROM_EMAIL="Phazima Electrical <enquiries@phazima.co.za>"
   ```
4. Keep `CONTACT_TO_EMAIL=phazimaelectpro@vodamail.co.za`. Optionally set
   `CONTACT_BCC_EMAIL` to a backup inbox for the first few weeks.
5. Set:
   ```dotenv
   EMAIL_SANDBOX=false
   ```
6. Redeploy.
7. Send a real test. In Gmail open the message → **Show original**. Confirm
   `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS`.
8. Run a deliverability score at <https://www.mail-tester.com>.
9. Confirm the vodamail inbox receives the enquiry (check its junk folder) and ask the
   client to mark the sender as safe.

> The server **refuses to run live** while `CONTACT_FROM_EMAIL` still uses
> `onboarding@resend.dev`. That failure is deliberate: it prevents accidental bounces and
> protects the client's inbox. The API returns `unconfigured` and the form shows the
> call/WhatsApp fallback.

---

## 5. Optional hardening

### Distributed rate limiting (recommended on serverless)

The built-in limiter is per-instance. For consistent limits add an Upstash Redis database
and set:

```dotenv
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Limits applied: 5 submissions per IP per 10 minutes and 3 per email address per hour.

### Cloudflare Turnstile (optional CAPTCHA)

1. Create a Turnstile site at <https://dash.cloudflare.com> → Turnstile.
2. Set **both** values (client and server):
   ```dotenv
   NEXT_PUBLIC_TURNSTILE_SITE_KEY=
   TURNSTILE_SECRET_KEY=
   ```
3. Redeploy. The widget appears above the submit button and the server verifies the token.
   The Content-Security-Policy automatically allows Cloudflare's domains only when the
   public key is set.

If either value is blank the form behaves exactly as before.

---

## 6. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `403 You can only send testing emails to your own email address` | Unverified domain, or sandbox recipient is not the Resend account owner | Use `shaunmlungisi4@gmail.com` in sandbox, or verify the domain and go live |
| API returns `unconfigured` | Missing/invalid env, or live mode with `onboarding@resend.dev` | Check Vercel env, then redeploy |
| Emails arrive in spam | New domain / weak reputation | Complete SPF+DKIM+DMARC, warm up gradually, ask recipients to whitelist |
| Env change has no effect | Deployment was not rebuilt | Redeploy after editing env vars |
| Confirmation missing but owner email arrived | Confirmation failed (logged server-side) | Check Resend logs; the enquiry is still delivered |
| Nothing at all, local dev | `RESEND_API_KEY` empty | Open `.email-previews/` or the preview route |
| `429` from Resend | Free tier / rate limit | The pipeline retries once after 700 ms; check Resend usage (free tier ≈ 100/day) |
| Form says "Please complete the verification check" | Turnstile enabled but token missing/expired | Reload and retry, or temporarily clear `TURNSTILE_SECRET_KEY` |

### Safety rules baked into the code

- Sandbox mode addresses **only** `EMAIL_SANDBOX_RECIPIENT`, and BCC is suppressed.
- Confirmation failures never fail the submission; owner failures always do.
- Provider error details are never returned to the browser.
- Request bodies, email addresses and message text are never logged — only reference
  numbers and error codes.
