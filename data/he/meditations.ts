import { ok } from "./site";

// The meditations page, "לשבת ביחד" (brief: docs/plans/2026-12-27-meditations-page-brief.md).
// The story is his, from the voice call of 2026-12-27. Nothing is added to it: no numbers
// beyond his own, no quotes, no claims of healing. Every line is ok() until he edits it
// on the page. The page stays hidden (not in the menu, not indexed) until he says yes.

export type MeditationDay = {
  day: number;
  title: string;
  /** YouTube video ID, filled in only once the video is live on the channel. */
  videoId: string;
  /** Running time as shown, for example "24:30". */
  duration: string;
};

/** Days 1 to 100. Empty until the Agency's YouTube playlist is live; the page shows "coming soon". */
export const heMeditationDays: MeditationDay[] = [];

/** The channel or playlist address, once it exists. Empty hides the link. */
export const heMeditationsPlaylistUrl = "";

export const heMeditations = {
  metaTitle: ok("לשבת ביחד, מאה מדיטציות מודרכות בעברית"),
  metaDescription: ok("מאה מדיטציות מודרכות בעברית, בקולו של יוסי גינסברג, מתנה לכל מי שרוצה."),
  title: ok("לשבת ביחד"),
  lead: ok("מאה מדיטציות מודרכות בעברית, בקולי. מתנה, בחינם."),
  storyTitle: ok("איך זה התחיל"),
  // Rewritten 2026-12-27 on his correction: "the people need it" read as pompous. Plain and
  // humble: a few friends asked. His tone for the project: not pretentious, from the heart, soothing.
  story: [
    ok("אחרי השבעה באוקטובר 2023 כמה חברים התקשרו וביקשו שאחזור לעשות מדיטציה עם אנשים."),
    ok("פתחתי קבוצת וואטסאפ, \"לשבת יחד עם יוסי גינסברג\", ואמרתי לעצמי: מדיטציה אחת בכל יום, מאה ימים. עם הזמן הצטרפו כחמש מאות איש."),
    ok("בכל בוקר בחמש וחצי נכנסתי לחדר, עם הציפורים בחוץ, וישבתי בלי שום תכנון. פשוט התחלתי לדבר מהלב. כל מדיטציה הוקלטה בטייק אחד, בלי עריכה."),
    ok("עשיתי את זה כדי להרגיע קצת את הלב, את הלבבות השבורים של כולנו."),
    ok("עכשיו כל המאה כאן, בחינם, לכל מי שרוצה לשבת איתי."),
  ],
  howTitle: ok("איך מקשיבים"),
  // His daily opening, in his own words (STORY_IN_HIS_WORDS.md, 2026-12-27). Keep verbatim.
  how: [
    ok("מה שצריך לעשות זה שום דבר. לא צריך לעשות כלום."),
    ok("אין טכניקה ואין חוקים. אפשר לשבת, לשכב, ללכת, איך שנוח."),
    ok("כל מדיטציה נמשכת כעשרים וחמש דקות. אחת ביום, או מתי שצריך."),
  ],
  daysTitle: ok("מאה הימים"),
  dayLabel: ok("יום"),
  playLabel: ok("להאזנה, יום"),
  comingSoon: ok("המדיטציות עולות בקרוב. כאן יופיעו כל מאה הימים, ואפשר יהיה להקשיב להן ישירות מהעמוד."),
  playlistLabel: ok("לכל המדיטציות ביוטיוב"),
  home: ok("לעמוד הבית"),
};
