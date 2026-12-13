# Deployment, Indexing & Local SEO Guide – TC Travels Mysore

## 1. Build & Deploy

This project builds into static HTML, CSS, JavaScript, WebP images, `sitemap.xml`, and `robots.txt` inside `dist/`.

### Local Build
```bash
npm install
npm run build
```

### Recommended Hosting (Free SSL + Fast Global CDN)
- **Vercel / Cloudflare Pages / Netlify**:
  - Build command: `npm run build`
  - Output directory: `dist`
  - Environment variables:
    - `VITE_SITE_URL`: your canonical domain (e.g. `https://tctravelsmysore.com`)
    - `VITE_GOOGLE_SCRIPT_URL`: your deployed Google Apps Script Web App URL
    - `VITE_GA4_MEASUREMENT_ID`: optional Google Analytics 4 ID (`G-...`)
  - **SPA Routing Fallback**: The build already generates static `index.html` files for all 10 routes (`/about/index.html`, `/vehicles/index.html`, etc.) so crawlers and direct URL visits receive HTTP 200 with route-specific `<title>`, `<meta name="description">`, and `<link rel="canonical">`. You can still configure a fallback rewrite to `/index.html` if desired.

---

## 2. Google Search Console Indexing Checklist

1. Go to [Google Search Console](https://search.google.com/search-console) and add your domain property (`URL prefix` or `Domain`).
2. Verify ownership via DNS TXT record or HTML verification meta tag in `index.html`.
3. Submit your sitemap URL:
   `https://your-domain.com/sitemap.xml`
4. Use **URL Inspection → Request Indexing** for your highest-priority landing pages:
   - `/` (Home)
   - `/vehicles`
   - `/driver-services`
   - `/tour-packages`
   - `/custom-trip-planner`
   - `/contact`

---

## 3. Google Business Profile & Local SEO Checklist

1. Claim or update your **Google Business Profile** for **TC Travels** in **Mysore, Karnataka**.
2. Once verified:
   - Add your exact street address (`streetAddress`), Google Maps Embed URL (`googleMapsEmbedUrl`), Business Profile URL (`googleBusinessProfileUrl`), and Google Review link (`googleReviewUrl`) into `src/config/siteConfig.ts`.
   - Keep your **NAP** (Name, Address, Phone: `+91 9741422544`) identical across your website, Google Business Profile, Justdial, and social profiles.
3. Ask happy passengers to leave real Google Reviews after completing their trip; once collected, you can also add approved quotes into `src/data/testimonials.ts`.

---

## 4. Updating Fleet Prices, Availability & Registration Details

Open `src/data/vehicles.ts` or `src/data/packages.ts` to update:
- `availabilityStatus`
- `confirmedStartingPrice` (set to e.g. `'₹...'` only when confirmed)
- `registrationDetails` (optional)

---

## 5. Additional SEO Ideas to Grow Mysore Organic Traffic

Once your core 10 pages are indexed, consider adding dedicated destination/route landing pages or blog guides targeting high-intent Mysore searches:
- `/mysore-to-coorg-taxi` (distance, best stops like Golden Temple Bylakuppe & Dubare, vehicle options)
- `/mysore-to-bangalore-airport-cab` (BLR airport travel time via Mysore-Bengaluru Expressway, pickup guidance)
- `/mysore-to-ooty-cab-package` (Bandipur/Mudumalai forest gate timing rules!)
- `/tempo-traveller-mysore` (12 vs 17 vs 20 seater comparison for family & corporate groups)
- `/mysore-one-day-sightseeing-itinerary` (Mysore Palace, Chamundi Hills, Brindavan Gardens, St. Philomena's Church)

