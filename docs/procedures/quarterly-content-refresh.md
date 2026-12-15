# Quarterly Content Refresh

Why: AI search and Google favour fresh content. Pages not updated in about three months lose citations. This procedure runs every quarter (early January, April, July, October).

## Scope

- Every post in `data/posts.ts` whose `updated` (or `date` if there is no `updated`) is older than 90 days.
- Landing pages and `public/llms.txt`: check the facts, fix what changed.

## Steps

1. Branch from main: `seo/content-refresh-YYYY-QN`. Never work on main.
2. List stale posts: compare `updated ?? date` to today, oldest first. Do the oldest 8 to 10 per quarter if there are many.
3. For each stale post, check every time-sensitive or checkable claim: years, "this year", counts, fees, audience sizes, named agencies and contacts, scientific or market statistics, prices, links.
   - Verify checkable facts against a real source. Fix what is wrong or out of date.
   - Facts about Yossi himself (his story, numbers, residence, ventures): never guess. If the post disagrees with `data/siteConfig.ts`, `data/keynotes.ts` or `public/llms.txt`, align it to those. If those do not settle it, add it to the "Open questions for Yossi" list below and leave the text alone.
   - Follow the Real Story Rule in CLAUDE.md. No embellishing, no new superlatives.
   - Brand rules: short sentences, no em dashes, never "transformative", "innovative", "world-class" or "leverage".
4. Only when the text actually changed, set `updated: "YYYY-MM-DD"` on that post. Do not bump the date on a post you only read. A fake date is worse than an old one.
5. Check contact details and bureau names against `data/siteConfig.ts` and `public/llms.txt`. Update `public/llms.txt` if the site changed.
6. Run `npx tsc --noEmit` and `npm run build`. Both must pass.
7. Push the branch. Confirm with `git log origin/<branch>..HEAD` that it is empty. Check the preview URL before anything goes near production.
8. Send Yossi a short push notification that a refresh branch is waiting for his yes, and list the open questions. Do not merge to main without his approval.

## Open questions for Yossi (update each quarter)

- Weight lost in the Amazon: posts say 18 kg (several places), "nearly 20 kg" (amazon-rainforest-survival-story) and 12 kg (leadership-under-uncertainty, possibly an interim figure on day eleven). Pick one number and label the interim one.
- best-keynote-speakers-australia says Yossi lived in Byron Bay for many years. Still the right wording?
- why-im-building-a-retreat-in-south-crete places Lino Cambi near Agios Nikolaos on the Libyan Sea. Confirm the location wording.
- "25 years of speaking" appears in several posts. Confirm the current count and wording.

## Log

- 2026-12-16: first run. Fixed the Amazon age (was "four billion years", sources say at least 55 million) in laws-of-the-jungle-leadership. Softened the species claim there. Fixed "Forty years later" in the Crete retreat post. Added the `updated` field, "Updated" date on posts, dateModified in schema, and lastmod in the sitemap.
