# Skills — Working Rules for This Project

## Workflow
1. Check memory files first (context, stack, seo, design, unslop). Never re-ask what's recorded.
2. Build → verify locally (open/render pages, check links, mobile widths) → commit → push to `main` → Hostinger auto-deploys.
3. Small, frequent commits. Message format: `type: summary` (feat/fix/content/style/seo).
4. Never commit secrets (FTP passwords, API keys) to git. Store deploy secrets only in Hostinger/hPanel or GitHub Secrets.
5. After any task, update the relevant memory .md if anything durable changed (new facts, decisions, credentials location, URLs).

## Efficiency (user demands low token use, high output)
- No fluff in replies or code. No redundant comments, no unused files, no repeated explanations.
- Prefer editing existing files over creating new ones. One file > three.
- Batch questions to user: ask everything in one message, not drip-feed.
- Give decisions with reasoning in ≤3 lines each; skip disclaimers.

## Quality bar
- If a page/component isn't checked in a browser at mobile + desktop width, it's not done.
- Ship complete, working features — no placeholders, no TODO stubs, no dead links/buttons.
- English is the site's default language unless user says otherwise; tone rules in unslop.md apply.
