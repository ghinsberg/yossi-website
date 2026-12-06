import { draft, ok } from "./site";

export type HeMediaItem = {
  /** Latin outlet name, as the English site writes it (rendered in <bdi>). */
  outlet: string;
  /** The English title of the item, exactly as the English site writes it
   *  (tested); MediaList shows its em dash as a comma. */
  titleEn?: string;
  /** One Hebrew line saying what the item is. */
  title: string;
  /** A link that appears in the English media or story page source (tested). */
  url: string;
  year?: number;
};

// From app/(en)/media/page.tsx and app/(en)/story/page.tsx. Israeli items are
// in heIsraelMedia below, from the librarian's census, not the English site.
// The film: left out of this list; since 2026-11-30 it has its own block on
// the page (heMediaPage.film), with the trailer.
export const heMedia: HeMediaItem[] = [
  {
    outlet: "Discovery Channel / Animal Planet",
    titleEn: "I Shouldn't Be Alive",
    title: draft("שחזור דרמטי של הסיפור לסדרת התעודה. עונה 1, פרק 3, \"Escape from the Amazon\"."),
    url: "https://www.youtube.com/watch?v=myPx-zAA_1Q",
    year: 2005,
  },
  {
    outlet: "Wondery / Amazon Podcasts",
    titleEn: "Against The Odds — Season 32",
    title: draft("\"Lost in the Rainforest\", סדרת פודקאסט עלילתית בארבעה פרקים."),
    url: "https://wondery.com/shows/against-the-odds/season/32/",
    year: 2023,
  },
];

/** Outlets the English media page lists under "As Seen In" (names only, no
 *  links there). TechCrunch is left out under the project rule in CLAUDE.md.
 *  Each name is checked against data/clients.ts mediaLogos by a test. */
export const heAsSeenIn = [
  "The Washington Post",
  "Newsweek",
  "Variety",
  "The Hollywood Reporter",
  "CNN",
  "Los Angeles Times",
  "Discovery Channel",
  "BBC",
  "National Geographic",
] as const;

/** An Israeli media item. url and year only where known. */
export type HeIsraelMediaItem = {
  outlet: string;
  title: string;
  url?: string;
  year?: number;
  /** The title is a published headline, copied exactly, not our copy. */
  publishedHeadline?: true;
};

// The podcast: from the census of his files (2026-11-23), the only Israeli item
// its podcast log marks as confirmed (booked or signed items are not shown as
// aired). The two ynet items: headlines copied exactly as his agent's public
// page (gilataviv.co.il, "מה אמרו בתקשורת") shows them, with its links; the
// articles were not opened, so no year and no summary. The first ynet headline
// is about the film, so the film appears twice on the site (it and the story
// sentence); listed for Yossi in the source map.
export const heIsraelMedia: HeIsraelMediaItem[] = [
  { outlet: draft("הפודקאסט של ערן שטרן"), title: draft("פרק בהשתתפות יוסי."), year: 2021 },
  {
    outlet: "ynet",
    title: draft(`"בחזרה מטואיצ'י", גרסת המסך הגדול: "טיול בפארק לעומת המציאות"`),
    url: "https://www.ynet.co.il/articles/0,7340,L-5124308,00.html",
    publishedHeadline: true,
  },
  {
    outlet: "ynet",
    // Held back until Yossi confirms (review ruling 2026-11-24): the article is
    // about his home. A blank title renders nothing, not even the link.
    title: "",
    url: "https://www.ynet.co.il/articles/0,7340,L-4023042,00.html",
    publishedHeadline: true,
  },
];

export const heMediaPage = {
  metaTitle: draft("בתקשורת"),
  metaDescription: draft("יוסי גינסברג בתקשורת, בישראל ובעולם: טלוויזיה, עיתונות ופודקאסטים."),
  title: draft("בתקשורת"),
  intro: draft("יותר מארבעים שנה אחרי, הסיפור עדיין מסופר: בטלוויזיה, בעיתונות ובפודקאסטים."),
  israelTitle: draft("בישראל"),
  // Cleared 2026-11-24: the Israeli section shows heIsraelMedia, or nothing.
  israelPlaceholder: "",
  worldTitle: draft("בעולם"),
  asSeenInTitle: draft("סיקרו את הסיפור:"),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  readCta: draft("לפריט המקורי"),
  // Added 2026-11-30 (hero pages). Sources: en/media/page.tsx (books, film,
  // television, music) and his Hebrew bios for the Hebrew titles and publisher.
  // Covers: no Hebrew cover exists in public/, so the international covers are
  // shown with a caption that says so.
  booksTitle: draft("הספרים"),
  books: [
    {
      title: draft("בחזרה מטואיצ'י"),
      titleEn: "Jungle",
      body: draft("הספר על המסע. יצא בעברית ב-1985, ותורגם לעשרים שפות."),
      cover: "/images/books/jungle-book.jpg",
      coverWidth: 660,
      coverHeight: 1042,
      coverAlt: draft("כריכת המהדורה הבינלאומית, Jungle: דניאל רדקליף מזוקן ורטוב בג'ונגל, ומעליו שם הספר באותיות גדולות"),
      coverCaption: draft("כריכת המהדורה הבינלאומית, Jungle"),
    },
    {
      title: ok("תשעת חוקי הג'ונגל"),
      titleEn: "Laws of the Jungle",
      body: draft("ספר תובנות, שיצא בעברית בהוצאת כנרת זמורה ביתן. תשעה עקרונות מהאמזונס, למנהיגות ולחיים."),
      cover: "/images/books/laws-of-the-jungle-book.jpg",
      coverWidth: 529,
      coverHeight: 597,
      coverAlt: draft("כריכה שחורה של Laws of the Jungle, עם השם באותיות בהירות וסימני שריטה זהובים"),
      coverCaption: draft("כריכת המהדורה באנגלית"),
    },
  ],
  filmTitle: draft("הסרט"),
  film: {
    titleEn: "Jungle",
    year: 2017,
    body: draft("סרט הוליוודי בבימוי גרג מקלין, בכיכובו של דניאל רדקליף בתפקיד יוסי, על פי הספר."),
    trailerId: "Zlztb8QXGTg",
    trailerTitle: draft("הטריילר של הסרט Jungle, באנגלית"),
    trailerNote: draft("הטריילר באנגלית."),
  },
  // The episode's streaming links, as on en/media/page.tsx (Television).
  tvLinksTitle: draft("הפרק זמין גם ב:"),
  tvLinks: [
    { label: "Tubi", url: "https://tubitv.com/tv-shows/540753/s01-e03-escape-from-the-amazon" },
    { label: "Amazon Prime Video", url: "https://www.primevideo.com/detail/0MQBI5Y0ZM4LQ4P0UD5KKPLQZB" },
    { label: "Apple TV", url: "https://tv.apple.com/show/i-shouldnt-be-alive/umc.cmc.198vh3o8m0352lj4f33whq4f" },
  ],
  albumTitle: draft("מוזיקה"),
  album: {
    titleEn: "Mr Sleep and the Flying Green Toad",
    year: 2008,
    body: draft("אלבום של מוזיקת עולם, עם המוזיקאים Avishai Barnatan ו-Amir Paiss. שלושה עשר שירים, ואת כל המילים כתב יוסי."),
  },
  albumLinks: [
    { label: "Spotify", url: "https://open.spotify.com/track/5itX3vGLG1W2Ym8kEbisEB" },
    { label: "Apple Music", url: "https://music.apple.com/au/album/mr-sleep-and-the-flying-green-toad/275222572" },
  ],
};
