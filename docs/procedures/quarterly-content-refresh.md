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

## Confirmed facts (from Yossi, 2026-12-16). Use these, do not re-ask.

- Weight lost in the Amazon: 20 kilograms. The 12 kilograms in leadership-under-uncertainty is the day eleven figure, keep it labelled as day eleven.
- Lived in Byron Bay, New South Wales for about eight years.
- Lino Cambi is in South Crete, between Melampes and Agia Galini.
- Speaking professionally since 2001. Write "since 2001" or "more than two decades", never "25 years", so the text does not go stale each January.

## Open questions for Yossi (update each quarter)

- why-im-building-a-retreat-in-south-crete (line about the first drive south) mentions the Lasithi plateau on the way to the Libyan Sea. Lasithi is in eastern Crete, far from Melampes and Agia Galini. Confirm the route or wording.
- public/yossi-ghinsberg-speaker-onesheet.html (built by scripts/generate-onesheet.py) still says "25 years". Change to "since 2001" when the one-sheet is next regenerated.

## Log

- 2026-12-16: first run. Fixed the Amazon age (was "four billion years", sources say at least 55 million) in laws-of-the-jungle-leadership. Softened the species claim there. Fixed "Forty years later" in the Crete retreat post. Added the `updated` field, "Updated" date on posts, dateModified in schema, and lastmod in the sitemap. Applied Yossi's confirmed facts (20 kg, Byron Bay about eight years, Lino Cambi location, speaking since 2001) across 9 more posts.
