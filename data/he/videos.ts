import { draft } from "./site";

export type HeVideo = {
  youtubeId: string;
  title: string;
  /** The English title as published on YouTube and the English site. */
  titleEn?: string;
  language: "he" | "en";
  context: string;
  /** Clips from the film, shown in their own group (added 2026-11-30). */
  group?: "film";
};

// From data/videos.ts (every id is checked against it by a test), except the
// ids in HE_ONLY_VIDEO_IDS below. Left out on purpose:
//  - (until 2026-11-30) the three clips about the film; they are now appended
//    below in their own group, since the owner put the film on the site;
//  - the reel in siteConfig.speakerReelId: data/videos.ts notes it was removed
//    from the English site as bureau-branded.
// The English site has no description per clip, only its section ("From the
// Stage", "The Story", "Quick Clips"), so the context line says only that.
// Hebrew-language clips, once there are any, sort first (orderVideos).
export const heVideos: HeVideo[] = [
  { youtubeId: "BDGQx1V1MK0", titleEn: "Stories and Lessons", title: draft("סיפורים ולקחים"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "RS3p_8di8WA", titleEn: "Innovation Is Key", title: draft("חדשנות היא המפתח"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "FINMVryLQmw", titleEn: "Nature Is the Answer", title: draft("הטבע הוא התשובה"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "_QyWIuCarUc", titleEn: "Dreamers", title: draft("חולמים"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "ebBx8fFMCSY", titleEn: "The Now Is Here", title: draft("העכשיו כבר כאן"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "hDQWgqtuGUw", titleEn: "Being a Dreamer and Making Dreams Come True", title: draft("להיות חולם ולהגשים חלומות"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "UepK6QniFgA", titleEn: "What We Really Search For", title: draft("מה אנחנו באמת מחפשים"), language: "en", context: draft("מהבמה.") },
  { youtubeId: "hZqjdbmyJKI", titleEn: "Surviving the Impossible", title: draft("לשרוד את הבלתי אפשרי"), language: "en", context: draft("יוסי מספר את הסיפור מהאמזונס הבוליביאני.") },
  { youtubeId: "N1ADswxJdVU", titleEn: "Once in a Lifetime — Amazon Expedition", title: draft("פעם בחיים: מסע לאמזונס"), language: "en", context: draft("מתוך הסיפור.") },
  { youtubeId: "bjfqeAGa7cg", titleEn: "Victim Is a Choice", title: draft("להיות קורבן זו בחירה"), language: "en", context: draft("קליפ קצר.") },
  { youtubeId: "R1-QtfpBxqI", titleEn: "Inspiring the Heroes", title: draft("לתת השראה לגיבורים"), language: "en", context: draft("קליפ קצר.") },
  { youtubeId: "Jc6-JiOZw1Q", titleEn: "Save the Amazon", title: draft("להציל את האמזונס"), language: "en", context: draft("קליפ קצר.") },
  // Appended last so existing rows keep their position in the copy deck; it
  // still shows first, because orderVideos puts "he" before "en". Source: the
  // public YouTube video on Calcalist's channel, title "ועידת התיירות 2018 -
  // יוסי גינסברג". Not played: "he" here means an Israeli stage, and the
  // spoken language is NOT confirmed, so no text says it is in Hebrew.
  // Blanked 2026-12-07 (owner): one lone talk from 2018 looks poor. A row with no title is not shown.
  { youtubeId: "4nKdAjljNhU", title: "", language: "he", context: "" },
  // Added 2026-11-30: the film clips, from data/videos.ts ("story" category),
  // each on Yossi's own YouTube channel (oEmbed, 2026-11-30). In English.
  { youtubeId: "Zlztb8QXGTg", titleEn: "Jungle — Official Trailer", title: draft("הטריילר של הסרט"), language: "en", context: draft("הטריילר הרשמי של הסרט, באנגלית."), group: "film" },
  { youtubeId: "Tn-lbqRLdcE", titleEn: "Jungle — The Turtle", title: draft("הצב"), language: "en", context: draft("סצנה מהסרט, באנגלית."), group: "film" },
  { youtubeId: "HruuP7Q90vg", titleEn: "Behind the Scenes with Daniel Radcliffe", title: draft("מאחורי הקלעים עם דניאל רדקליף"), language: "en", context: draft("יוסי ודניאל רדקליף על הסט, באנגלית."), group: "film" },
];

/** Videos on the Hebrew site that are not on the English site, each with its
 *  source. The test that ties every other id to data/videos.ts stays strict. */
export const HE_ONLY_VIDEO_IDS: Record<string, string> = {
  "4nKdAjljNhU": "Calcalist's public YouTube channel (youtube.com/@Calcalist)",
};

/** Hebrew clips first, English after. Order inside each language is kept. */
export function orderVideos(videos: readonly HeVideo[]): HeVideo[] {
  return [...videos.filter((v) => v.language === "he"), ...videos.filter((v) => v.language !== "he")];
}

export const heVideosPage = {
  metaTitle: draft("סרטונים"),
  metaDescription: draft("קטעים מהרצאות של יוסי גינסברג, מהבמות בעולם."),
  title: draft("סרטונים"),
  intro: draft("קטעים מהרצאות של יוסי, מהבמות בעולם."),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  // "בישראל", not "בעברית": the spoken language of the clip is not confirmed.
  hebrewHeading: draft("בישראל"),
  englishHeading: draft("בעולם"),
  englishNote: draft("קטעים מהבמות בחו\"ל, מתוך הסיפור וקליפים קצרים. כל הסרטונים כאן באנגלית."),
  filmHeading: draft("מתוך הסרט Jungle"),
  filmNote: draft("הסרט ההוליוודי על פי הספר, 2017. הקטעים באנגלית."),
  embedTitlePrefix: draft("סרטון"),
};
