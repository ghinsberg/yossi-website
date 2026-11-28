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
  metaDescription: draft(
    "יוסי גינסברג מרצה לארגונים ולכנסים, בעברית ובאנגלית. ההרצאות, הסרטונים, ההמלצות והזמנת הרצאה.",
  ),
  hero: {
    title: draft("מכירים את הסיפור. עכשיו תכירו את מה שבא אחריו."),
    sub: draft(
      "יוסי גינסברג מרצה לארגונים ולכנסים, בעברית ובאנגלית. הוא מדבר על מנהיגות כשאין ודאות, על חוסן ועל התמודדות עם מצבי לחץ ומשברים, מתוך מה שלמד בג'ונגל ובעשורים שאחריו.",
    ),
    primaryCta: draft("הזמנת הרצאה"),
    secondaryCta: draft("צפייה בסרטונים"),
    secondaryHref: "/video",
    imageAlt: draft("יוסי גינסברג על במה, במקטורן ועם מיקרופון ראש. הוא מחייך ומרים אצבע תוך כדי דיבור. ברקע אורות במה ירוקים"),
    // Cleared 2026-11-24: no Hebrew talk film exists yet, so the hero shows the
    // photo alone. Fill this slot only together with a film.
    footagePlaceholder: "",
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
    title: draft("מהבמה בישראל"),
    caption: draft("ועידת התיירות של כלכליסט, 2018"),
    youtubeId: "4nKdAjljNhU",
  },
  endorsement: {
    title: draft("מה אמרו עליו"),
    cta: draft("לכל ההמלצות"),
    href: "/hamlatzot",
  },
  after: {
    title: draft("אחרי הספר"),
    body: draft(
      "הספר נגמר ביציאה מהג'ונגל. החיים לא. אחריו באו יותר מארבעים שנה: כפר נופש אקולוגי באמזונס, שהקים יחד עם בני השבט שהצילו את חייו, חברות בסיליקון ואלי שלא שינו את העולם, אלבום, ובמות ברחבי העולם.",
    ),
    cta: draft("הסיפור המלא"),
    href: "/hasipur",
  },
  keynotes: {
    title: draft("ההרצאות"),
    body: draft("שלוש הרצאות. כל אחת נבנית מחדש לקהל, לנושא האירוע ולמה שאתם רוצים שיקרה בו."),
    cta: draft("לפירוט ההרצאות"),
    href: "/hartzaot",
    imageAlt: draft("במה גדולה בכנס: על מסך ענק דיוקן של יוסי גינסברג, והוא עצמו עומד בקצה הבמה וידיו מורמות"),
  },
  reel: {
    title: draft("מהבמות בעולם"),
    caption: draft("קטעים מהרצאות של יוסי על במות בחו\"ל. הסרטון באנגלית."),
    videoLabel: draft("סרטון קטעים מהרצאות של יוסי גינסברג, באנגלית"),
    // 2026-11-28 (benchmark item 5): measured with ffprobe on
    // public/videos/speaker-reel.mp4 (75.3 seconds). No event or year: the
    // English site calls it only "the Reel".
    duration: draft("אורך: דקה ורבע."),
  },
  booking: {
    title: draft("מתכננים אירוע?"),
    body: draft("ספרו לנו על האירוע ונחזור אליכם."),
    cta: draft("הזמנת הרצאה"),
  },
};
