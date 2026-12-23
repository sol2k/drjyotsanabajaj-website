# SEO Strategy — Dr Jyotsana Bajaj Website (kimi-seo method adapted)

## Workflow surface (run as checklists)
- New page → title ≤60 / meta ≤155 / one H1 keyword+location / alt text / schema / internal links.
- Site health → full audit: technical + E-E-A-T content + schema + sitemap + images → one prioritized plan.
- New article → content-brief FIRST (keyword, outline, internal links) → then write.
- Local → GBP, citations (NAP consistency), reviews, map pack.
- GEO/AI search → question-based titles, direct answer in first 100 words, FAQPage schema, citable passages.
- Audits → write real markdown reports, not chat-only summaries.

## Method rules
- Every recommendation is falsifiable: "how would we know this failed?" + a leading indicator.
- Google primary sources only. INP replaced FID (2024) — never cite FID.
- E-E-A-T: Experience (first-hand photos, case studies) > Expertise (credentials) > Authority > Trust (NAP, HTTPS, dates). YMYL: medical content = highest bar.

## Non-negotiables (every page)
- Unique title + meta, one H1, clean URLs, alt text, WebP + lazy-load, mobile-first CWV (LCP <2.5s, CLS <0.1), internal links.

## Sitemap rule (user-mandated)
- Update `sitemap.xml` in the SAME commit as every new article/page (URL + `<lastmod>`), before pushing.

## Local SEO
- NAP identical everywhere. `Physician`/`LocalBusiness` JSON-LD. City + specialty keywords natural, one topic per page.

## Content plan
- One service page per service (confirm list with user). Blog: real patient questions, 2–4 posts/month, FAQ schema.

## Technical
- `sitemap.xml` + `robots.txt` in repo root; submit to Search Console when domain live. GSC + GA4/Plausible; monthly report.
