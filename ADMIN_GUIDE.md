# Prosync Global — Admin & Launch Handover Guide

## 1. Repository & Domain
- **Project Directory**: `prosync-global`
- **Production Domain**: `https://global.prosyncindia.com`
- **Cross-Linked Group Site**: `https://prosyncindia.com` (Prosync India)

## 2. Routine Content Updates
All core copy and structured data are modularized in `src/data/` and `src/constants/`:
- `src/data/globalCompanyData.js` — Brand name, contact email, cross-links, and priority markets.
- `src/data/homeData.js` — Delivery steps, "Why Prosync Global" pillars, featured insights, and illustrative sample reports.
- `src/data/aboutData.js` — Operating principles and leadership profiles (replace placeholders only with approved, verifiable credentials).
- `src/data/whoWeServeData.js` — Client segments and priority market descriptions.
- `src/data/servicesData.js` — All 6 service verticals, scope, deliverables, target users, and GEO FAQs.

## 3. Environment & Analytics Setup
Copy `.env.example` to `.env` in production / Vercel project settings and configure:
- `VITE_GA4_MEASUREMENT_ID` — Google Analytics 4 measurement ID (`G-...`)
- `VITE_GSC_VERIFICATION` — Google Search Console verification meta token
- `VITE_BING_VERIFICATION` — Bing Webmaster Tools verification meta token
- `VITE_INDEXNOW_KEY` — IndexNow key (when enabled)
- `VITE_API_BASE_URL` — Backend API URL for enquiry & CMS persistence

## 4. Pre-Launch Checklist
1. Confirm approved leadership bios, images, and downloadable PDF sample reports are added.
2. Verify all 6 `/services/*` pages, `/who-we-serve`, `/about`, `/insights`, and `/contact` -> `/thank-you` flows on desktop, tablet, and mobile.
3. Submit `https://global.prosyncindia.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
4. Validate JSON-LD structured data (`Organization`, `WebSite`, `BreadcrumbList`, `Service`, `FAQPage`, `Article`, `Person`) using Google Rich Results Test.
5. Verify `/admin` and `/thank-you` remain `noindex, nofollow` (configured in `SEO.jsx`, `public/robots.txt`, and `vercel.json`).
6. Run `npm run lint` and `npm run build` before every deployment.
