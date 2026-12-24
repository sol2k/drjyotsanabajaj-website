# SEO Strategy — Dr Jyotsana Bajaj Website (kimi-seo method adapted)

## Workflow surface (kimi-seo commands, run as checklists)
- New page → page-level: title ≤60 / meta ≤155 / one H1 with keyword+location / alt text / schema / internal links.
- Site health → full audit: technical (9 categories) + content E-E-A-T + schema + sitemap + images → one prioritized action plan.
- New article → content-brief FIRST (target keyword, outline, internal links) → then write.
- Local → GBP, citations (NAP consistency), reviews, map pack.
- GEO/AI search → question-based titles, direct answer in first 100 words, FAQPage schema, citable self-contained passages.
- Reports → write real markdown reports (audit/schema/geo) when auditing, not chat-only summaries.

## Method rules (kimi-seo)
- Every recommendation is falsifiable: include "how would we know this failed?" + a leading indicator.
- Ground claims in Google primary sources (Search Essentials, QRG, AI Optimization Guide). No deprecated metrics: INP replaced FID (2024) — never cite FID.
- E-E-A-T: Experience (first-hand photos, case studies) > Expertise (credentials) > Authority (citations) > Trust (NAP, HTTPS, dates). YMYL: medical content held to the highest bar.

## Non-negotiables (every page)
- Unique title + meta description, one H1, clean extensionless URLs (/page, never /page.html), canonical + OG on https://bajajwomenhospital.com, alt text, WebP + lazy-load, mobile-first CWV (LCP <2.5s, CLS <0.1), internal links.

## Sitemap rule (user-mandated)
- Update `sitemap.xml` in the SAME commit as every new article/page (URL + `<lastmod>`), before pushing.

## Local SEO (critical for a doctor/clinic)
- NAP identical everywhere. `Physician`/`MedicalClinic` JSON-LD (address, geo, hours, sameAs). City + specialty keywords natural in titles/H1/copy — one topic per page.
- Reviews: Google Business Profile + on-site links to real Google reviews (never fake quotes).

## Content plan
- One service page per service. Blog answers real patient questions, 2–4 posts/month, question-style titles, direct answer early, FAQ schema.

## Technical
- `sitemap.xml` + `robots.txt` in repo root; submit to Search Console (domain: bajajwomenhospital.com). HTTPS only. Track via GSC + GA4/Plausible; report monthly.
