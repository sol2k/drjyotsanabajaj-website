# Project Context — Dr Jyotsana Bajaj Website

## Goal
Build + market the website for **Dr. Jyotsana Bajaj**. Site v1 launched 2026-12-23 (9 pages, static HTML/CSS/JS). Rebranded same day to real brand palette after user feedback. Real logo + all reference-site images integrated same day. Ongoing: content/blog for topical authority, GMB alignment, marketing.

## Domain — FINAL (user-confirmed 2026-12-23)
**https://bajajwomenhospital.com** is THE live domain. All canonicals, OG tags, schema, sitemap.xml and robots.txt use it. The old moccasin-buffalo-530326.hostingersite.com URL is retired; never reference it again.

## Verified clinic facts (from GMB, safe to use in copy/schema)
- Clinic: **Bajaj IVF Fertility and Women's Clinic**, Sector 104, Noida.
- Doctor: Dr. Jyotsana Bajaj, Fertility & IVF Specialist, Gynecologist.
- Address: 1st Floor, HA-111, above VR Diagnostic, Hazipur, Sector 104, Noida, UP 201304.
- Phone/WhatsApp: +91 88516 21887. Instagram: instagram.com/dr.jyotsanabajaj.
- GMB: 5.0 rating, 69 reviews. Hours: Mon & Thu 9–8; Tue/Wed/Fri/Sat 11–8; Sun 11–3.
- Services: IVF & ICSI, IUI, fertility evaluation, male infertility, PCOS & hormonal health, recurrent pregnancy loss, egg/embryo preservation, laparoscopy/hysteroscopy, women's wellness.
- Facilities: on-site parking, accessible seating/washroom, feeding room, hearing-accessible, LGBTQ+ friendly, cards/mobile payments.
- Brand palette: CTA orange #F08F35, terracotta #985C5A, ink #463832, cocoa #33211B/#4A2F24, cream #FDF9F5, peach #FBE3CF. Green was a mistaken sample, never reuse.
- Fonts: Fraunces + Outfit. Signature: ECG heartbeat line.
- Home hero H1 (user-approved 2026-12-23, keep short, name + keywords): "Dr. Jyotsana Bajaj, gynaecologist & IVF specialist in Noida." Old long tagline ("Some dreams begin with a heartbeat...") was replaced at user request; heartbeat motif survives only in the hero-heart card.

## Real imagery (in assets/img/)
- bajaj-ivf-logo.png (full logo, footer white .logo-tile), bajaj-ivf-logo-mark.png (header brand mark), favicon.png.
- dr-jyotsana-bajaj-ivf-specialist-noida.webp (headshot, about + Physician schema), bajaj-ivf-clinic-reception-noida.webp + bajaj-ivf-clinic-waiting-room-noida.webp, bajaj-ivf-success-story-twins.webp (home hero .hero-photo with .hero-heart overlay).
- featured-01..06.png: The Tribune, Practo, Cancer Rounds, Big News Network, Healthshots, Lybrate — grayscale "Featured in" strip on home.

## Still missing (ask user; never invent)
- Dr Bajaj's degrees/qualifications, years of experience, real testimonials, IVF/IUI price ranges, email address.

## Site structure (all at repo root)
index, about, services (detailed 9-service sections + MedicalService ItemList schema), ivf-treatment-noida, iui-treatment-noida, pcos-treatment-noida, recurrent-pregnancy-loss-noida, womens-wellness-noida, locate-us (hyper-local: map embed, hours, NAP, FAQ), 404. Plus sitemap.xml, robots.txt, site.webmanifest, .htaccess (blocks /memory/, gzip, caching, clean-URL rewrites), cache-refresh.php (purge endpoint), assets/{css,js,img}.

## URLs — CLEAN, no .html (user rule, 2026-12-23)
Files stay .html on disk, but ALL links/canonicals/OG/breadcrumbs/sitemap are extensionless (/about, /ivf-treatment-noida). .htaccess mod_rewrite: 301 redirect /page.html -> /page, /index.html -> /, and serve /page from /page.html. Every new page/link must follow this.

## Known conventions
- NO em dashes anywhere (user-mandated). Copy uses only GMB facts; reviews link out to Google instead of fake quotes.
- Repo root = public_html; /memory/ is blocked from public via .htaccess + robots.
- Pages are plain static files, edit in place.
- After every push: Kimi auto-purges the Hostinger cache (see stack.md) and updates sitemap.xml in the same commit as any new page.

## Doctor credentials (user-confirmed 2026-12-28)
MBBS, MS (OBGY), MRCOG (Part I), Fellowship in Reproductive Medicine. 18+ years experience, 10,000+ successful fertility cases. Former consultant: Cloudnine, Max, Artemis. Special interests: recurrent IVF failure, recurrent pregnancy loss, poor ovarian reserve, male infertility, fertility preservation, minimally invasive gynaec procedures. Template artifacts on old site (Paul Packard signature, Michelle Obama quote) are NOT real, never copy.
