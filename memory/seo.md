# SEO Strategy — Dr Jyotsana Bajaj Website

## Non-negotiables (every page)
- Unique `<title>` (≤60 chars) + meta description (≤155 chars), written for humans first.
- One H1 per page containing the primary keyword + location, e.g. "Dietitian in [City] | Dr Jyotsana Bajaj".
- Clean URLs: `/services/weight-management`, not `/page?id=12`.
- Alt text on every image, descriptive filenames (`dr-jyotsana-bajaj-clinic.jpg`).
- Mobile-first, Core Web Vitals: LCP <2.5s, CLS <0.1, images lazy-loaded + compressed (WebP).
- Internal links between related pages/services/blog posts.

## Sitemap rule (user-mandated)
- **Update `sitemap.xml` every time a new article/page is created** — never defer. Add URL + `<lastmod>` in the same commit as the new content, before pushing. Same for removing pages.

## Local SEO (critical for a doctor/clinic)
- NAP (Name, Address, Phone) identical everywhere: site footer, Google Business Profile, directories.
- `LocalBusiness`/`Physician` JSON-LD schema with address, geo, opening hours.
- City + specialty keywords in titles, H1s, and naturally in copy. One topic per page — no keyword stuffing.
- Encourage Google reviews; add review/testimonial section with schema markup.

## Content plan
- Service pages: one per service (weight management, diabetes, PCOS, thyroid, child nutrition, etc. — confirm actual services).
- Blog: answer real patient questions ("best diet for...", "foods to avoid for..."). 2–4 posts/month.
- Each blog post: question-style title, direct answer in first 100 words, FAQ section with FAQPage schema.

## Technical
- `sitemap.xml` + `robots.txt` committed to repo root. Submit sitemap to Google Search Console.
- HTTPS everywhere, no mixed content. Canonical tags if content is near-duplicated.
- Track: Google Search Console + GA4 (or lightweight Plausible). Verify ownership, report monthly.

## Off-page (later phase)
- Google Business Profile optimization, consistent listings on healthcare directories (Practo, Justdial etc. if India-based — confirm region first).
