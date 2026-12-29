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
  metaTitle: ok("לשבת ביחד עם יוסי, מדיטציות מודרכות"),
  metaDescription: ok("מאה מדיטציות מודרכות בעברית, בקולו של יוסי גינסברג, מתנה לכל מי שרוצה."),
  title: ok("לשבת ביחד עם יוסי"),
  lead: ok("מדיטציות מודרכות"),
  storyTitle: ok("מאה ימים של חמלה"),
  // His own text, pasted 2026-12-29. Only spelling and punctuation fixed; nothing added.
  story: [
    ok("מספר ימים לאחר 7/10 התקשרו אליי מספר חברים וביקשו ממני להקליט ולשחרר מדיטציות שיעזרו לכולנו למצוא מנוחה ונחמה."),
    ok("נעניתי בחיוב והחלטתי שלמשך מאה ימים אקליט כל יום סשן מודרך בקולי ואשחרר אותו דרך קבוצת וואטסאפ."),
    ok("במהרה הצטרפו לקבוצה כחמש מאות אישה ואיש."),
    ok("מדי יום קמתי בחמש וחצי ונכנסתי למשרד הקטן שבביתי. ישבתי בלי תוכנית ובלי אג׳נדה, הדלקתי מיקרופון ודיברתי בפשטות מהלב. עם הזריחה, דרך החלון, נשמעה שירת הציפורים. כל מדיטציה הוקלטה בטייק אחד, בלי עריכה."),
    ok("הלבשתי את ההקלטה על תדר שמייצר שלווה שהייתה נחוצה. עשיתי את זה כדי להרגיע קצת את הלב, את הלבבות השבורים של כולנו."),
    ok("רבים ביקשו ממני להקשיב שוב לאותן מדיטציות, ולפיכך כרכתי אותן כאן ובערוץ היוטיוב, והגישה אליהן חופשית."),
  ],
  howTitle: ok("איך מקשיבים"),
  how: [
    ok("מקשיבים רצוי עם אוזניות, ורצוי במקום פרטי ולבד. אך זאת המלצה בלבד. למעשה אפשר לעשות מה שרוצים, איך שרוצים, מתי שרוצים."),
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
