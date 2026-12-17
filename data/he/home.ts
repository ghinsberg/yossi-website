import { draft, ok } from "./site";

// Home page strings. Every fact here traces to the English site; the source
// map is docs/plans/2026-11-24-hebrew-content-sources.md. Every line is draft();
// the claims Yossi must confirm are listed there under "Claims for Yossi to
// confirm" (until 2026-11-24 they carried a visible stamp, ph()).

/** Client logos shown in the proof strip: every organisation in the English
 *  site's client list (data/clients.ts), in its order. Yossi, 2026-11-28: show
 *  all the international organisations; most are known and present in Israel.
 *  Latin brand names, not copy. */
export const heProofClientNames = [
  "Google",
  "Apple",
  "Microsoft",
  "Coca-Cola",
  "BMW",
  "American Express",
  "Citibank",
  "BP",
  "General Motors",
  "MDRT",
  "All Blacks",
  "Singularity University",
] as const;

/** Client logos that exist in public/images/clients but are not in the English
 *  list. Each file was viewed and shows the named organisation. Added on the
 *  same instruction; Yossi to confirm each is a client he wants shown. */
export const heExtraClients = [
  { name: "Jeunesse", slug: "jeunesse", ext: "png" },
  { name: "Fuji Xerox", slug: "fuji-xerox", ext: "png" },
  { name: "Sigma", slug: "sigma", ext: "png" },
  // Added 2026-11-28 on Yossi's instruction: the internationally recognised
  // organisations from his own client slide (stage/logo-wall-stage.jpg). He
  // asked to omit Nikken, AMP and Telstra (not known in Israel). Logo tiles were
  // rendered from Wikimedia Commons files and each was viewed. YPO is not here:
  // no real YPO logo file exists (the one in images/logos is typed text).
  { name: "IBM", slug: "ibm", ext: "png" },
  { name: "HP", slug: "hp", ext: "png" },
  { name: "Philips", slug: "philips", ext: "png" },
  { name: "Nokia", slug: "nokia", ext: "png" },
  { name: "P&G", slug: "pg", ext: "png" },
  { name: "Hilton", slug: "hilton", ext: "png" },
  { name: "AXA", slug: "axa", ext: "png" },
  { name: "Bayer", slug: "bayer", ext: "png" },
  { name: "Bristol Myers Squibb", slug: "bms", ext: "png" },
  { name: "Olympus", slug: "olympus", ext: "png" },
  { name: "RE/MAX", slug: "remax", ext: "png" },
] as const;

export const heHome = {
  metaDescription: ok(
    "יוסי גינסברג מרצה לארגונים ולכנסים, בעברית ובאנגלית. ההרצאות, הסרטונים, ההמלצות והזמנת הרצאה.",
  ),
  hero: {
    title: ok("\"בחזרה מטואיצ׳י״ קראתם את הספר?! צפיתם בסרט?"),
    // Second line under the headline, lighter type (owner split it, 2026-12-06).
    lead: ok("הגיע הזמן לשמוע את יוסי מדבר ישירות אליכם - יוסי הוא מספר מוכשר ושמעביר את הקהל חוויה מרתקת ובלתי נשכחת."),
    sub: ok("יוסי גינסברג מרצה לחברות ולארגונים בכנסים בארץ ובכל רחבי העולם כבר 25 שנה. הוא מדבר על מנהיגות כשאין ודאות, על חוסן ועל התמודדות עם מצבי לחץ ומשברים, מתוך מה שלמד באמזונאס ובעשורים שאחריו."),
    primaryCta: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
    secondaryCta: ok("קטעי וידאו מהרצאות של יוסי בארץ ובעולם "),
    secondaryHref: "/video",
    imageAlt: ok("יוסי גינסברג על במה, במקטורן ועם מיקרופון ראש. הוא מחייך ומרים אצבע תוך כדי דיבור. ברקע אורות במה ירוקים"),
    // Cleared 2026-11-24: no Hebrew talk film exists yet, so the hero shows the
    // photo alone. Fill this slot only together with a film.
    footagePlaceholder: "",
  },
  // The river itself, above the hero (owner chose this photograph, 2026-12-17).
  // Timor Raz, Tuichi river, 2016: his watermark in the picture is the credit,
  // so it must never be cropped out. Not 1981: never date this photograph.
  river: {
    label: draft("נהר הטואיצ'י, בוליביה"),
    imageAlt: draft("זריחה מעל נהר הטואיצ'י בבוליביה. השמש עולה מבעד לערפל, והג'ונגל וההרים כהים מולה."),
  },
  proof: {
    // 2026-11-28 (benchmark item 6, review wording): says these are
    // organisations abroad, so an Israeli reader does not take the strip for a
    // local client list. No count.
    // Yossi's own wording, given 2026-11-28. Approved text: ok(), not draft().
    title: ok("בין הארגונים שיוסי הרצה בהם בארץ וברחבי העולם"),
    // Israeli organisations, from a document in his files (census 2026-11-23).
    // Not yet confirmed by Yossi; each name is a row on the story page's list.
    // Removed 2026-11-28 with the Israeli list (Yossi's instruction).
    israelLine: "",
  },
  // The talk at Calcalist's tourism conference, 2018 (public YouTube video on
  // Calcalist's channel; also in data/he/videos.ts). Spoken language not confirmed.
  israelVideo: {
    title: ok("מהבמה בישראל"),
    caption: ok("ועידת התיירות של כלכליסט, 2018"),
    youtubeId: "4nKdAjljNhU",
  },
  endorsement: {
    title: ok("מה אומרים על ההרצאות שלו..."),
    cta: ok("לכל ההמלצות"),
    href: "/hamlatzot",
  },
  after: {
    title: ok("מעבר לסיפור "),
    body: ok("הסיפור לא נגמר ביציאה מהג'ונגל, הוא רק התחיל. ארבע שנות לימודים באוניברסיטת תל אביב. נישואים ראשונים ואבהות ראשונה. פתיחת משרד פרסום בתל אביב, מעבר לארה׳ב, שלוש שנים בהוליווד, מעבר לבוליביה בניית כפר נופש אקולוגי ושימור הסביבה באמזונס ביחד עם בני שבט האוצ'ופיאמונס. נישואים שניים. הקמת שנים עשר מרכזי גמילה מהתמכרויות ב 12 ערים שונות ברחבי העולם, מעבר לאוסטרליה נישואים שלישיים ואבא לעוד שלושה ילדים. מעבר לישראל, גלריה לעיצוב בר קיימא, קולקטאקו. יזמות חברות הזנק, בתל אביב וסיליקון ואלי. מעבר לכרתים לשם בניית מתחם אירוח, התפתחות וצמיחה. שני ספרים, שני אלבומי מוזיקה, ועוד"),
    cta: ok("הסיפור המלא"),
    href: "/hasipur",
    // Added 2026-11-30: the three pages about what came after.
    linksTitle: ok("ועוד:"),
    links: [
      { label: ok("מעבר לבמה: צ'אלאלאן, השגרירות והקהילה"), href: "/meever-labama" },
      { label: ok("חוקי הג'ונגל, עם המוזיקה המקורית"), href: "/hukei-hajungle" },
      { label: ok("שתי הטכניקות לכיבוי הלחץ"), href: "/shtei-hatechnikot" },
    ] as { label: string; href: string }[],
  },
  // Added 2026-11-30 (owner: "a hero's journey led by a hero"). The film, from
  // components/sections/FilmSection.tsx and en/story. The clip is
  // public/videos/the-ants.mp4 (47 s, viewed; transcribed with Whisper: no
  // dialogue, only cries), so it plays here; its poster is the on-set photo.
  film: {
    title: ok("הסיפור הפך לסרט הוליוודי."),
    body: ok("ב-2017 ביים גרג מקלין את Jungle, ודניאל רדקליף גילם בו את יוסי."),
    festival: ok("הסרט פתח את פסטיבל הסרטים הבינלאומי של מלבורן."),
    videoLabel: ok("קטע מהסרט Jungle, בלי דיאלוג"),
    caption: ok("קטע מהסרט. בתמונה: יוסי ודניאל רדקליף על הסט, 2016."),
    cta: ok("הטריילר וקטעים נוספים"),
    href: "/video",
  },
  // Added 2026-11-30. One fact per line, quiet type (owner's tone). Figures:
  // owner-confirmed 2026-11-30 (25 years, more than 30 countries, MDRT 6,000);
  // CoreNet from en/story ("6.6 / 7.0, CoreNet Global rating"); the three names
  // from en/story ("Clinton · Branson · Taleb, Same programmes"). No rank.
  stature: {
    title: "",
    lines: [
      "",
      "",
      "",
      "",
    ] as string[],
  },
  keynotes: {
    title: ok("ההרצאות"),
    body: ok("שלוש הרצאות. כל אחת נבנית מחדש לקהל, לנושא האירוע ולמה שאתם רוצים שיקרה בו."),
    cta: ok("עוד אודות ההרצאות"),
    href: "/hartzaot",
    imageAlt: ok("במה גדולה בכנס: על מסך ענק דיוקן של יוסי גינסברג, והוא עצמו עומד בקצה הבמה וידיו מורמות"),
  },
  reel: {
    title: ok("מהבמות בעולם"),
    caption: ok("קטעים מהרצאות של יוסי על במות בחו\"ל. הסרטון באנגלית."),
    videoLabel: ok("סרטון קטעים מהרצאות של יוסי גינסברג, באנגלית"),
    // 2026-11-28 (benchmark item 5): measured with ffprobe on
    // public/videos/speaker-reel.mp4 (75.3 seconds). No event or year: the
    // English site calls it only "the Reel".
    duration: ok("אורך: דקה ורבע."),
  },
  booking: {
    title: ok("מתכננים אירוע?"),
    body: ok("ספרו לנו על האירוע ונחזור אליכם."),
    cta: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  },
};
