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
    title: ok("שחזור דרמטי של הסיפור לסדרת התעודה. עונה 1, פרק 3, \"Escape from the Amazon\"."),
    url: "https://www.youtube.com/watch?v=myPx-zAA_1Q",
    year: 2005,
  },
  {
    outlet: "Wondery / Amazon Podcasts",
    titleEn: "Against The Odds — Season 32",
    title: ok("\"Lost in the Rainforest\", סדרת פודקאסט עלילתית בארבעה פרקים."),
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
  { outlet: ok("הפודקאסט של ערן שטרן"), title: ok("פרק בהשתתפות יוסי."), year: 2021 },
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
  // Added at the owner's request, 2026-12-09, after the existing rows so their
  // positions (which tests and saved edits rely on) do not move. He named them from memory as
  // "the biology of winners" and "Yehudit Herskovitz, think right"; the shows'
  // own pages give the names below. Episode titles copied exactly as published.
  {
    outlet: draft("הביולוגיה של הווינרים, הפודקאסט של איתן עזריה"),
    title: draft("פרק 39: מהישרדות לחוסן – יוסי גינסברג על פיתוח מסוגלות ואומץ בעולם החדש"),
    url: "https://eitanazaria.co.il/podcast039/",
    year: 2020,
    publishedHeadline: true,
  },
  {
    outlet: draft("חושבים טוב, הפודקאסט של יהודית כץ"),
    title: draft(`פרק 40 - יוסי גינסברג ("בחזרה מטואיצ'י") על מסוגלות עצמית והרצון לחיות`),
    url: "https://www.youtube.com/watch?v=pzG_HBH6otI",
    year: 2018,
    publishedHeadline: true,
  },
  // Added at the owner's request, 2026-12-09. He remembered it as "בחזרה
  // לטואיצ'י" on Channel 12 in 2016 or 2017; Mako's own pages (09.06.17) call
  // it "החזרה לטואיצ'י", a film by Nesli Barda, shown after "עובדה". Keshet
  // was on Channel 2 then, so the channel number is left out. The link is
  // Mako's page with a clip; the full film was not found online.
  {
    outlet: draft("קשת, סרט תיעודי של נסלי ברדה"),
    title: draft("החזרה לטואיצ'י. יוסי חוזר אל הג'ונגל שבו אבד, יחד עם נסלי ברדה."),
    url: "https://www.mako.co.il/tv-doco/Article-e0c5920e34b8c51006.htm",
    year: 2017,
  },
];

export const heMediaPage = {
  metaTitle: ok("בתקשורת"),
  metaDescription: ok("יוסי גינסברג בתקשורת, בישראל ובעולם: טלוויזיה, עיתונות ופודקאסטים."),
  title: ok("בתקשורת"),
  intro: ok("יותר מארבעים שנה אחרי, הסיפור עדיין מסופר: בטלוויזיה, בעיתונות ובפודקאסטים."),
  israelTitle: ok("בישראל"),
  // Cleared 2026-11-24: the Israeli section shows heIsraelMedia, or nothing.
  israelPlaceholder: "",
  worldTitle: ok("בעולם"),
  asSeenInTitle: ok("סיקרו את הסיפור:"),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  readCta: ok("לפריט המקורי"),
  // Added 2026-11-30 (hero pages). Sources: en/media/page.tsx (books, film,
  // television, music) and his Hebrew bios for the Hebrew titles and publisher.
  // Covers: no Hebrew cover exists in public/, so the international covers are
  // shown with a caption that says so.
  booksTitle: ok("הספרים"),
  books: [
    {
      title: ok("בחזרה מטואיצ'י"),
      titleEn: "Jungle",
      body: ok("הספר על המסע. יצא בעברית ב-1985, ותורגם לעשרים שפות."),
      cover: "/images/books/jungle-book.jpg",
      coverWidth: 660,
      coverHeight: 1042,
      coverAlt: ok("כריכת המהדורה הבינלאומית, Jungle: דניאל רדקליף מזוקן ורטוב בג'ונגל, ומעליו שם הספר באותיות גדולות"),
      // Blanked at the owner's instruction, 2026-12-09 ("omit both"). A blank caption renders nothing.
      coverCaption: "",
    },
    {
      title: ok("תשעת חוקי הג'ונגל"),
      titleEn: "Laws of the Jungle",
      body: ok("ספר תובנות, שיצא בעברית בהוצאת כנרת זמורה ביתן. תשעה עקרונות מהאמזונס, למנהיגות ולחיים."),
      cover: "/images/books/laws-of-the-jungle-book.jpg",
      coverWidth: 529,
      coverHeight: 597,
      coverAlt: ok("כריכה שחורה של Laws of the Jungle, עם השם באותיות בהירות וסימני שריטה זהובים"),
      // Blanked at the owner's instruction, 2026-12-09 ("omit both"). A blank caption renders nothing.
      coverCaption: "",
    },
  ],
  filmTitle: ok("הסרט"),
  film: {
    titleEn: "Jungle",
    year: 2017,
    body: ok("סרט הוליוודי בבימוי גרג מקלין, בכיכובו של דניאל רדקליף בתפקיד יוסי, על פי הספר."),
    trailerId: "Zlztb8QXGTg",
    trailerTitle: ok("הטריילר של הסרט Jungle, באנגלית"),
    trailerNote: ok("הטריילר באנגלית."),
  },
  // The episode's streaming links, as on en/media/page.tsx (Television).
  tvLinksTitle: ok("הפרק זמין גם ב:"),
  tvLinks: [
    { label: "Tubi", url: "https://tubitv.com/tv-shows/540753/s01-e03-escape-from-the-amazon" },
    { label: "Amazon Prime Video", url: "https://www.primevideo.com/detail/0MQBI5Y0ZM4LQ4P0UD5KKPLQZB" },
    { label: "Apple TV", url: "https://tv.apple.com/show/i-shouldnt-be-alive/umc.cmc.198vh3o8m0352lj4f33whq4f" },
  ],
  albumTitle: ok("מוזיקה"),
  album: {
    titleEn: "Mr Sleep and the Flying Green Toad",
    year: 2008,
    body: ok("אלבום של מוזיקת עולם, עם המוזיקאים Avishai Barnatan ו-Amir Paiss. שלושה עשר שירים, ואת כל המילים כתב יוסי."),
  },
  albumLinks: [
    { label: "Spotify", url: "https://open.spotify.com/track/5itX3vGLG1W2Ym8kEbisEB" },
    { label: "Apple Music", url: "https://music.apple.com/au/album/mr-sleep-and-the-flying-green-toad/275222572" },
  ],
  // Owner, 2026-12-09: "my other album can be heard on the laws of the jungle
  // page - this is also the name of the album". Facts from the English /laws
  // page: nine original scores, one per law. No year or musicians are stated
  // there, so none are claimed. It is not on streaming services.
  lawsAlbum: {
    titleEn: "Laws of the Jungle",
    body: draft("האלבום השני נושא את שם הספר: תשע יצירות מקוריות, אחת לכל חוק. אפשר להאזין לו בעמוד Laws of the Jungle, באתר באנגלית."),
    linkLabel: draft("להאזנה בעמוד Laws of the Jungle"),
    url: "https://yossighinsberg.com/laws",
  },
};
