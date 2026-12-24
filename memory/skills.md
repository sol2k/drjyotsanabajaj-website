# Skills — Working Rules for This Project (humanize method adapted)

## Plan-first workflow (PolyArch/humanize)
1. Any non-trivial build starts with a short written plan: goal, pages/sections, content needed, design decisions, SEO targets. User confirms → then code.
2. Flow: draft → structured plan → refine plan against feedback → implement → review pass → ship.
3. Iterate in rounds: build → review against plan + impeccable critique → fix → only then commit. No one-shot dumps of unreviewed code.
4. Speak like a person in plans and replies: no filler, no buzzwords (unslop.md applies to Kimi's own output too).

## Standard workflow
1. Check memory files first (project-context, stack, seo, design, unslop, impeccable). Never re-ask what's recorded.
2. Build → verify locally (render pages at desktop + mobile width, check links) → critique/audit pass → bump asset `?v=` stamps → commit → push to `main` → Hostinger auto-deploys → **Kimi purges the server cache automatically** (see stack.md). Never ask the user to purge.
3. Small, frequent commits. Message format: `type: summary` (feat/fix/content/style/seo).
4. Never commit secrets. Store deploy secrets only in Hostinger/hPanel or GitHub Secrets; record only WHERE they live, never values.
5. After any task, update the relevant memory .md if anything durable changed, in BOTH the Kimi project memory store and this repo's memory/ folder.

## Efficiency (user demands low token use, high output)
- No fluff in replies or code. No redundant comments, no unused files, no repeated explanations.
- Prefer editing existing files over creating new ones. One file > three.
- Batch questions to user: everything in one message, not drip-feed.
- Decisions with reasoning in ≤3 lines each; skip disclaimers.

## Quality bar
- A page that hasn't been rendered and reviewed at mobile + desktop width is not done.
- No placeholders, no TODO stubs, no dead links/buttons.
- English is the site's default language unless user says otherwise.
