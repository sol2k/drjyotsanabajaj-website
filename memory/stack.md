# Stack & Deployment

## Git
- Remote: `git@github.com:sol2k/drjyotsanabajaj-website.git` (SSH). Branch `main`. Push triggers Hostinger auto-deploy (active since 2026-12-23).
- Local clone: `/mnt/agents/output/drjyotsanabajaj-website/`. NOTE: sandbox resets wipe `.git` and `~/.ssh` — re-init (`git init -b main`, add remote, fetch, `git reset --soft origin/main`) when missing.
- Git identity: pass `-c user.name="Kimi Agent" -c user.email="kimi-agent@drjyotsanabajaj.com"` per commit.

## SSH deploy key (v2, 2026-12-24) — SANDBOX RECOVERY
- Private key persisted at `/mnt/agents/.keys/kimi-agent-drjyotsana` (comment kimi-agent-drjyotsana-v2); public key added as a deploy key with write access.
- After any sandbox reset, restore SSH with:
  `mkdir -p ~/.ssh && printf 'Host github.com\n  IdentityFile /mnt/agents/.keys/kimi-agent-drjyotsana\n  IdentitiesOnly yes\n' > ~/.ssh/config && chmod 600 ~/.ssh/config && ssh-keyscan github.com >> ~/.ssh/known_hosts`
  then `ssh -T git@github.com` should greet sol2k/drjyotsanabajaj-website.

## AUTOMATIC CACHE PURGE (user rule 2026-12-24: clear cache on every deployment, Kimi does it — never ask the user to purge manually)
After EVERY `git push`:
1. Bump asset version stamps BEFORE committing: `?v=YYYYMMDDx` on `/assets/css/style.css` and `/assets/js/main.js` references in all *.html, so browsers never serve stale assets.
2. Poll `curl -s "https://bajajwomenhospital.com/cache-refresh.php?key=bajaj-refresh-9f27c4d1"` every ~20s until it returns "cache purged" (404 = deploy not finished). The endpoint emits `X-LiteSpeed-Purge: *` which clears the Hostinger/LiteSpeed server cache. Not linked anywhere; 404 without the key. First live purge succeeded 2026-12-24.

## Hosting (Hostinger)
- hPanel Git auto-deploy on push to `main` (deploys within ~1 min). Live domain: https://bajajwomenhospital.com. Clean URLs verified live: /about 200, /about.html 301, /services 200.
- Alternative if Git deploy fails: GitHub Action over FTP/SSH with secrets FTP_HOST/FTP_USER/FTP_PASS.

## Site stack
- Static HTML/CSS/JS, single shared CSS, vanilla JS, no build step. Compressed WebP images, lazy loading.
- PHP available on Hostinger (used by cache-refresh.php).

## Verification
- /tmp scripts (verify_site.py, clean_server.py) are wiped with the sandbox; recreate as needed. Local test server must emulate clean URLs (/page -> /page.html) since python http.server ignores .htaccess.

## Credentials
- Never stored in git. Record only WHERE secrets live, never the values (except the cache-purge key, which is already public in the repo by design).
