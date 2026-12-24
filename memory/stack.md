# Stack & Deployment

## Git
- Remote: `git@github.com:sol2k/drjyotsanabajaj-website.git` (SSH). ✅ Connected — deploy key `kimi-agent-drjyotsana` (ed25519) added by user with write access on 2026-12-23.
- Branch: `main`. Push to `main` triggers Hostinger auto-deploy. ✅ Live since 2026-12-23.
- Local clone: `/mnt/agents/output/drjyotsanabajaj-website/`.
- Git identity: Kimi Agent <kimi-agent@drjyotsanabajaj.com>.

## Hosting (Hostinger)
- Auto-deploy: hPanel Git connected to repo, deploys on push to `main`. ✅ Active.
- **Cache rule: clear Hostinger cache after EVERY push.** Tell user to purge via hPanel (Websites → Manage → Performance/Cache) or use LiteSpeed Purge if available; always mention cache-clearing when reporting a deploy.
- Alternative (if Git deploy fails): GitHub Action over FTP/SSH with secrets FTP_HOST/FTP_USER/FTP_PASS in repo settings.

## Site stack (default, confirm before building)
- Static HTML/CSS/JS — fastest, cheapest on shared hosting, zero build step.
- Single shared CSS file, vanilla JS, no frameworks unless a need appears.
- Assets: compressed WebP images, lazy loading.
- Contact form: Hostinger-formmail-compatible or formsubmit endpoint (no backend on shared hosting).

## Credentials
- Never stored in git. If user shares Hostinger/GitHub tokens in chat, use them for the session and record only WHERE they live (e.g. "in GitHub Secrets"), never the values.

## Auto cache purge (2026-12-24)
After every push, call `https://bajajwomenhospital.com/cache-refresh.php?key=bajaj-refresh-9f27c4d1` (sends X-LiteSpeed-Purge: *) and bump `?v=` on CSS/JS refs before committing. Never ask the user to purge manually.

## SSH key v2 (2026-12-24)
v1 key lost in sandbox reset. New private key at /mnt/agents/.keys/kimi-agent-drjyotsana; if push fails, re-add public key in GitHub repo Settings > Deploy keys.
