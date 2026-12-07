# Panacea Medcare — Australian dental tourism landing page

Next.js 15 (App Router), TypeScript, Tailwind CSS v4. Main page: `/australia-dental-implants` (`/` redirects there).

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev
npm run build && npm start
```

## Environment variables

See `.env.example`. `NEXT_PUBLIC_*` and the pricing rate are read at **build time**, so rebuild after changing them.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical and Open Graph base URL |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager. If set, configure GA4 and Google Ads inside GTM |
| `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GADS_ID`, `NEXT_PUBLIC_GADS_CONVERSION_LABEL` | Used only when GTM is not set |
| `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` | Lead email recipient and verified sender |
| `RESEND_API_KEY` or `SMTP_HOST/PORT/USER/PASS` | Email delivery |
| `LEAD_DATA_DIR` | Private folder for lead records and uploads |
| `LEAD_ADMIN_TOKEN` | Enables the lead status endpoint |
| `INR_TO_AUD_RATE`, `PRICE_RATE_DATE` | INR per 1 AUD, and the date of that rate. Without both, no prices are shown |

## Editing content

| What | File |
|---|---|
| Brand, coordinator, phone, hours, response time, clinic name | `src/config/site.ts` |
| Prices (raw INR) | `src/data/pricing.ts` |
| Treatments, providers, doctors, FAQs, journey, guide | `src/data/*.ts` |
| Photos and alt text | `src/data/media.ts`, files in `public/images/` |
| Form options | `src/data/options.ts` |
| Colours | `@theme` in `src/app/globals.css` (Tailwind v4 has no config file) |

Section headings and most section copy are in `src/components/sections/`.

**Exchange rate:** change `INR_TO_AUD_RATE` and `PRICE_RATE_DATE`, then rebuild.

**Stella's photo:** save a square image to `public/images/stella.webp`, set `coordinator.photo: "/images/stella.webp"`.

**Logo:** replace `public/brand/panacea-logo.png` (or point `brand.logo` at an SVG and update `logoWidth`/`logoHeight`). Favicons are `src/app/icon.png` and `apple-icon.png`.

**Videos (off by default):** originals are the client's video files, not kept in this project. After consent and content review, copy them to `public/videos/` and set `media.artemisVideo` / `media.kapoorVideos`.

## Leads

`POST /api/lead` validates, stores one JSON line per lead in `LEAD_DATA_DIR/leads.jsonl`, saves uploads in `LEAD_DATA_DIR/uploads/`, and emails the lead (with the upload attached) to `LEAD_TO_EMAIL`. A submission succeeds if at least one of storage or email works.

**Hosting:** file storage needs a persistent disk (VPS or similar). On serverless hosts (e.g. Vercel) the files are not kept, so configure email and replace the adapter. Serverless request size limits may also apply to uploads. The rate limiter is per server instance and trusts `x-forwarded-for`, so run behind a proxy that sets it.

**Connecting a CRM or Google Sheet:** implement the `LeadStore` interface in `src/lib/leadStore.ts` (`save`, `setStatus`) and use it in the two API routes.

**Updating status** (`qualified_lead`, `treatment_quote_issued`, `patient_converted`, ...):

```bash
curl -X POST https://YOUR-DOMAIN/api/lead/status \
  -H "Authorization: Bearer $LEAD_ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"id":"<lead id>","status":"qualified_lead"}'
```

## Analytics

`dataLayer` events: `form_submit`, `phone_click`, `whatsapp_click`, `assessment_request`, `quote_request`, `provider_selected` (provider button or link click, or the form dropdown). `consultation_booked` is defined but never fires: the site has no booking step. Send it from your booking tool or GTM.

Parameters are limited to `provider`, `treatment` (category) and `section_id`. Never add names, contact details or free text. In GTM, create triggers for these events and use the `/thank-you` page view or `form_submit` as the conversion (not both). Consent Mode v2 defaults to denied until the visitor accepts.
