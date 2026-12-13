# Deployment, Google Analytics 4 & Search Console Guide – TC Travels

## 1. Verified Production URL & GitHub Pages Hosting

- Live GitHub Pages URL: `https://tctravelsmysore-stack.github.io/tctravles/`
- All canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` use this single verified URL (configurable via `VITE_SITE_URL`).
- Every build runs TypeScript checks, Vite client build, Vite SSR prerendering across all 21 routes, and generates `sitemap.xml`, `robots.txt`, and `404.html`.

---

## 2. Google Analytics 4 (GA4) Setup

1. Create a GA4 property at https://analytics.google.com and copy your **Measurement ID** (`G-XXXXXXXXXX`).
2. Add `VITE_GA4_MEASUREMENT_ID` to:
   - `.env` (for local builds), and
   - **GitHub → Settings → Secrets and variables → Actions → Variables** (`VITE_GA4_MEASUREMENT_ID`).
3. Events tracked automatically (with zero PII—never names, phones, or emails):
   - `page_view`
   - `lead_form_start`
   - `lead_form_submit_success`
   - `lead_form_submit_error`
   - `whatsapp_click`
   - `phone_call_click`
   - `vehicle_enquiry`
   - `package_enquiry`
   - `trip_planner_submission`

---

## 3. Google Search Console Indexing

1. Open [Google Search Console](https://search.google.com/search-console) and add property:
   `https://tctravelsmysore-stack.github.io/tctravles/`
2. Verify ownership using an HTML verification tag in `index.dev.html` (or Google Analytics verification).
3. Submit the sitemap URL:
   `https://tctravelsmysore-stack.github.io/tctravles/sitemap.xml`
4. Request indexing for key landing pages (`/vehicles`, `/driver-services`, `/tour-packages`, `/car-rental-in-mysore-with-driver`, `/innova-crysta-rental-mysore`, `/tempo-traveller-rental-mysore`, `/bus-rental-mysore`, `/driver-for-own-car-mysore`, `/mysore-to-coorg-cab`, `/mysore-to-ooty-taxi`, `/mysore-to-bangalore-airport-cab`).

---

## 4. Business Information Confirmation Checklist

Update `src/config/siteConfig.ts`, `src/data/vehicles.ts`, and `src/data/packages.ts` once confirmed by the business owner:
- `VITE_GOOGLE_SCRIPT_URL`: Live Google Apps Script Web App URL for lead collection.
- `VITE_GA4_MEASUREMENT_ID`: Live GA4 Measurement ID.
- Confirmed per-km rates, min km/day, driver allowance, fuel/toll/permit/tax rules in `src/data/vehicles.ts`.
- Confirmed starting prices in `src/data/packages.ts`.
- Customer-facing office street address, business hours, Google Maps embed URL, and Google Business Profile link in `src/config/siteConfig.ts` (keep empty if operating purely as a service-area business).
- Verified customer testimonials in `src/data/testimonials.ts`.
