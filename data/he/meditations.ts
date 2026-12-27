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
  story: [
    draft("אחרי השבעה באוקטובר 2023 התקשרו אליי אנשים ואמרו שהעם צריך את המדיטציות שלי."),
    draft("הצבתי לעצמי אתגר: מדיטציה מודרכת אחת בכל יום, במשך מאה ימים, בקבוצת וואטסאפ בשם \"לשבת יחד עם יוסי גינסברג\". הצטרפו כחמש מאות איש."),
    draft("עשיתי את זה כדי להרגיע את הלבבות, את הלבבות השבורים של כולנו."),
    draft("עכשיו אני נותן את כל המאה, בחינם, לכל מי שרוצה."),
  ],
  howTitle: draft("איך מקשיבים"),
  how: [
    draft("בעיניים עצומות."),
    draft("כל מדיטציה נמשכת כעשרים וחמש דקות."),
    draft("עם אוזניות, אם אפשר."),
    draft("אחת ביום, או מתי שצריך."),
  ],
  daysTitle: draft("מאה הימים"),
  dayLabel: draft("יום"),
  playLabel: draft("להאזנה, יום"),
  comingSoon: draft("המדיטציות עולות בקרוב. כאן יופיעו כל מאה הימים, ואפשר יהיה להקשיב להן ישירות מהעמוד."),
  playlistLabel: draft("לכל המדיטציות ביוטיוב"),
  home: draft("לעמוד הבית"),
};
