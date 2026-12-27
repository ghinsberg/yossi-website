import { draft } from "./site";

// The meditations page, "לשבת ביחד" (brief: docs/plans/2026-12-27-meditations-page-brief.md).
// The story is his, from the voice call of 2026-12-27. Nothing is added to it: no numbers
// beyond his own, no quotes, no claims of healing. Every line is draft() until he edits it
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
  metaTitle: draft("לשבת ביחד, מאה מדיטציות מודרכות בעברית"),
  metaDescription: draft("מאה מדיטציות מודרכות בעברית, בקולו של יוסי גינסברג, מתנה לכל מי שרוצה."),
  title: draft("לשבת ביחד"),
  lead: draft("מאה מדיטציות מודרכות בעברית, בקולי. מתנה, בחינם."),
  storyTitle: draft("איך זה התחיל"),
  // Rewritten 2026-12-27 on his correction: "the people need it" read as pompous. Plain and
  // humble: a few friends asked. His tone for the project: not pretentious, from the heart, soothing.
  story: [
    draft("אחרי השבעה באוקטובר 2023 כמה חברים התקשרו וביקשו שאחזור לעשות מדיטציה עם אנשים."),
    draft("פתחתי קבוצת וואטסאפ, \"לשבת יחד עם יוסי גינסברג\", ואמרתי לעצמי: מדיטציה אחת בכל יום, מאה ימים. עם הזמן הצטרפו כחמש מאות איש."),
    draft("בכל בוקר בחמש וחצי נכנסתי לחדר, עם הציפורים בחוץ, וישבתי בלי שום תכנון. פשוט התחלתי לדבר מהלב. כל מדיטציה הוקלטה בטייק אחד, בלי עריכה."),
    draft("עשיתי את זה כדי להרגיע קצת את הלב, את הלבבות השבורים של כולנו."),
    draft("עכשיו כל המאה כאן, בחינם, לכל מי שרוצה לשבת איתי."),
  ],
  howTitle: draft("איך מקשיבים"),
  // His daily opening, in his own words (STORY_IN_HIS_WORDS.md, 2026-12-27). Keep verbatim.
  how: [
    draft("מה שצריך לעשות זה שום דבר. לא צריך לעשות כלום."),
    draft("אין טכניקה ואין חוקים. אפשר לשבת, לשכב, ללכת, איך שנוח."),
    draft("כל מדיטציה נמשכת כעשרים וחמש דקות. אחת ביום, או מתי שצריך."),
  ],
  daysTitle: draft("מאה הימים"),
  dayLabel: draft("יום"),
  playLabel: draft("להאזנה, יום"),
  comingSoon: draft("המדיטציות עולות בקרוב. כאן יופיעו כל מאה הימים, ואפשר יהיה להקשיב להן ישירות מהעמוד."),
  playlistLabel: draft("לכל המדיטציות ביוטיוב"),
  home: draft("לעמוד הבית"),
};
