# Stratmere Digital website

Static marketing site for stratmeredigital.co.uk. Astro 5 + Tailwind CSS 4, no UI framework, zero JS apart from three small inline scripts (mobile nav, contact form, reveal-on-scroll).

## Setup

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev            # http://localhost:4321
npm run build          # outputs to dist/
npm run preview
```

## Environment variables

| Name | Purpose |
|---|---|
| `PUBLIC_N8N_WEBHOOK_URL` | n8n Webhook node URL that receives contact form submissions |
| `PUBLIC_ANALYTICS_ID` | Optional. Plausible domain. Leave empty to load no analytics |

## Contact form → n8n

The form on `/contact` POSTs JSON to `PUBLIC_N8N_WEBHOOK_URL` and redirects to `/thank-you` on a 2xx. Without JS it falls back to a normal form POST to the same URL.

In n8n: add a **Webhook** node (POST, path `stratmere-lead`), set **Allowed Origins (CORS)** to `https://www.stratmeredigital.co.uk`, and use a **Respond to Webhook** node returning `200 {"ok":true}`. A honeypot field (`company_url`) silently drops bots.

Example payload:

```json
{
  "form_name": "contact", "name": "Jane Smith", "email": "jane@example.co.uk",
  "phone": "07700 900123", "company": "Smith & Co Plumbing", "website": "https://smithplumbing.co.uk",
  "service": "AI chatbot or receptionist", "budget": "£1,000 to £3,000",
  "message": "We miss calls when we're on jobs...", "consent": true, "page": "/contact",
  "utm_source": "google", "utm_medium": "cpc", "utm_campaign": "", "utm_term": "", "utm_content": "",
  "referrer": "https://www.google.com/", "submitted_at": "2026-12-01T10:15:00Z"
}
```

## Editing content

- Business details (phone, email, company number, socials, flags): `src/data/site.ts`
- Services, automations, FAQs, process and stats: `src/data/*.ts`
- Colours and fonts: `@theme` in `src/styles/global.css`

Placeholders still to fill: `[PHONE]`, `[EMAIL]`, `[ADDRESS]`, `[NUMBER]`, `[FOUNDER NAME]`/bio/photo, booking link (`bookingUrl`), and the privacy/cookie policy text. Schema skips any value still in `[BRACKETS]`.

## Landing pages

See `src/pages/lp/_README.md`. Build `/lp/<slug>` pages with `LandingLayout` and the section components. They are `noindex` and out of the sitemap by default.

## Deploy

**Vercel:** import the repo, framework preset Astro, add the env vars. `vercel.json` sets security and cache headers.

**Cloudflare Pages:** build command `npm run build`, output `dist`, add env vars. `public/_headers` sets the headers.

Update the CSP `connect-src` and `form-action` in both files if your n8n isn't on `*.app.n8n.cloud`.
