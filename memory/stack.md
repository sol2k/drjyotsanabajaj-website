# Stack & Deployment

## Git
- Remote: `git@github.com:sol2k/drjyotsanabajaj-website.git` (SSH).
- Deploy key: `kimi-agent-drjyotsana` (ed25519) — user must add to GitHub → repo Settings → Deploy keys → **Allow write access**.
- Branch: `main`. Push to `main` triggers deploy.
- Local clone: `/mnt/agents/output/drjyotsanabajaj-website/`.

## Hosting
- Hostinger shared hosting. Auto-deploy via hPanel → Git (connect GitHub repo → set deploy path to `public_html` → enable auto-deploy on push). **Status: not yet configured — needs hPanel access.**
- Alternative: GitHub Action deploying over FTP/SSH (needs secrets in repo settings: FTP_HOST, FTP_USER, FTP_PASS). Prefer hPanel Git if available on the plan.

## Site stack (default, confirm before building)
- Static HTML/CSS/JS — fastest, cheapest on shared hosting, zero build step.
- Single shared CSS file, vanilla JS, no frameworks unless a need appears.
- Assets: compressed WebP images, lazy loading.
- Contact form: Hostinger-formmail-compatible or formsubmit endpoint (no backend on shared hosting).

## Credentials
- Never stored in git. If user shares Hostinger/GitHub tokens in chat, use them for the session and record only WHERE they live (e.g. "in GitHub Secrets"), never the values.
