# Brief: Meditations page on the Hebrew site ("לשבת ביחד")

From: Vandam, for the Hebrew site builder. Filed 2026-12-27, on Yossi's word on the voice call: "on my Hebrew only website... a page for it... we reflect the channel as a web page... with all the story... make a prompt for me."
Status: BRIEF, nothing built. Repo `~/yossi-website-hebrew`, branch `hebrew-site`. Read `docs/plans/2026-11-23-hebrew-site-design.md` and `-decisions.md` first.

## What the page is

A page on the Hebrew site that mirrors the YouTube playlist of his 100 guided meditations, free to everyone. Visitors listen on the page, and the player is the embedded YouTube video. The page holds no audio files of its own.

## The story to tell (his words, 2026-12-27; Hebrew copy to be written and approved by him)

After 7 October 2023 people called him and said the people need his meditations. He set himself a challenge: one guided meditation a day for 100 days, in a WhatsApp group called "לשבת יחד עם יוסי גינסברג". About 500 people joined (his figure). It was done to soothe broken hearts. Now all 100 are given away free.
Do not add anything to this: no numbers, no quotes and no healing claims he did not make.

## Structure

1. **Opening.** The series name "לשבת ביחד", one line on what it is, and a play button for day 1.
2. **The story.** Three or four short paragraphs, in his voice, written in Hebrew, RTL.
3. **How to listen.** Closed eyes, about 25 minutes, headphones, one a day or as you need.
4. **The 100.** A grid or list of days 1 to 100: day number, title, thumbnail (from the Agency's thumbnail system), and a click to play it embedded. Lazy-load the YouTube embeds (a click-to-load facade) so the page stays fast. Use youtube-nocookie.
5. **Gentle close.** A way to follow the channel. Optional: a link to his talks. Nothing salesy.

## Data

One data file (for example `data/meditations.ts`): day, title (Hebrew), YouTube video ID, duration, and original date. It is filled in only once the videos are live. Until then, show a "coming soon" state, or keep the page hidden from the nav.

## Rules

- Hebrew, RTL, in the site's existing design system and brand. Look in the same family as the cover art: the seated figure and the daily colour pairs. Calm, not psychedelic, on the page itself.
- No em dashes and no exclamation marks.
- SEO: Hebrew title and description, VideoObject or ItemList schema.
- Work on a preview deploy. Do not ship to production without Yossi's yes to the exact page.
- Every image is checked by sight. Current photos only.
- The Hebrew copy goes to Yossi to edit on the page itself, not in a doc.

## Depends on

The YouTube playlist from the Agency brief: `~/The Agency/01_Yossi-Ghinsberg/04_campaigns/2026-12_meditations-youtube/BRIEF.md`. The thumbnails and video IDs come from there.
