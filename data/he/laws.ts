import { draft, ok } from "./site";

// The Laws of the Jungle page (/hukei-hajungle). Source: app/(en)/laws/page.tsx,
// components/sections/LawsPageClient.tsx and data/laws.ts. The English page
// picks one of five passages per law at random; the Hebrew page shows ONE fixed
// passage per law (so it can be edited in place), translated from the English
// passage named in `passageEn` (its index in data/laws.ts, checked by a test).
// The law titles are our translations, to be replaced by the titles of the
// Hebrew book if Yossi wants them. The book line: data/he/story.ts
// ventures.album (HE4 2019, HE5 2020). Source map:
// docs/plans/2026-11-24-hebrew-content-sources.md, "Hero pages, 2026-11-30".

export type HeLaw = {
  /** The law number in data/laws.ts (1 to 9, tested). */
  number: number;
  /** "The first law", written out. */
  label: string;
  title: string;
  /** The English title, exactly as data/laws.ts has it (tested). */
  titleEn: string;
  /** Index of the English passage this translates, in data/laws.ts (tested). */
  passageEn: number;
  passage: string;
  /** The score's name, Latin, exactly as data/laws.ts musicTitle (tested). */
  musicTitle: string;
  /** Shared file under /audio/laws, as data/laws.ts audioSrc (tested). */
  audioSrc: string;
  /** His own YouTube video for this law, only where data/laws.ts has one. */
  videoId?: string;
};

export const heLaws: HeLaw[] = [
  {
    number: 1,
    label: draft("החוק הראשון"),
    title: draft("כדי להיות אדם, צריך קודם להיות חיה"),
    titleEn: "If You Want to Be Human, Be a Beast First",
    passageEn: 3,
    passage: ok("כל אורגניזם עושה בדיוק את מה שהוא צריך לעשות כדי לשרוד, חוץ מבני האדם. המציאות שלמדנו היא מציאות של נפרדות, ואילו האמת של קיומנו היא אחדות. אנחנו רואים את הטבע כנפרד מאיתנו, ולא חיים בתוך הקשר והתלות ההדדית שבו. "),
    musicTitle: "Human Beast",
    audioSrc: "/audio/laws/01-human-beast.mp3",
  },
  {
    number: 2,
    label: draft("החוק השני"),
    title: draft("להיות המוזיקה, לא המנצח"),
    titleEn: "Be the Music, Not the Conductor",
    passageEn: 3,
    passage: ok("החיים הם סימפוניה, כל היצורים החיים תורמים את המנגינות, ההרמוניות והמקצבים הייחודיים להם כמו כלי נגינה בתזמורת. אם נוותר על היצר להיות המנצח, נבין שיעודנו כאן הוא לתרום את חלקנו למוזיקה הרמונית, מרפאה וטהורה. "),
    musicTitle: "Be the Music",
    audioSrc: "/audio/laws/02-be-the-music.mp3",
  },
  {
    number: 3,
    label: draft("החוק השלישי"),
    title: draft("עץ התאנה לא יניב מנגו"),
    titleEn: "The Fig Tree Will Never Bear Mangos",
    passageEn: 0,
    passage: ok("אם נולדת תאנה, לא תניב מנגו, גם אם תתאמץ מאוד. אולי תצליח לשכנע כמה אנשים, לרגע, שהשתנית והפכת למישהו אחר, אבל בהגיע שעתך לתת פרי, על ענפיך יצמחו תאנים, עדיין תהיה אתה."),
    musicTitle: "Being Me",
    audioSrc: "/audio/laws/03-being-me.mp3",
  },
  {
    number: 4,
    label: draft("החוק הרביעי"),
    title: draft("העונות תמיד מתחלפות"),
    titleEn: "The Seasons Always Change",
    passageEn: 3,
    passage: ok("אף חיה לא מתלוננת על התנאים המשתנים,  לא מנסה להיאחז בישן. או להדוף את הקרב ובא. כשהעונה מתחלפת, הם מסתגלים מיד ובאופן טבעי לעונה החדשה. גלי השינוי עצומים , אם נתנגד נשבר. את הכוח הזה לא ניתן לאלף, לא ניתן לשלוט בו או להתנגד לו — זהו כוח הבריאה עצמה. "),
    musicTitle: "The Seasons Always Change",
    audioSrc: "/audio/laws/04-seasons-always-change.mp3",
  },
  {
    number: 5,
    label: draft("החוק החמישי"),
    title: draft("דלת הכלוב פתוחה"),
    titleEn: "The Cage Door Is Open",
    passageEn: 3,
    passage: ok("הקופסה היא כלוב שבנינו כדי להגן על עצמנו מפני איתני הטבע. אנחנו חיים בביטחון המדומה של הכלוב, מפחדים מהעולם שהתנכרנו לו. אנחנו לכודים, כמו חיות בגן חיות. ואת הכלוב הזה אנחנו מכנים ציוויליזציה. "),
    musicTitle: "We Are Born Free",
    audioSrc: "/audio/laws/05-we-are-born-free.mp3",
  },
  {
    number: 6,
    label: draft("החוק השישי"),
    title: draft("האבולוציה נבראת"),
    titleEn: "Evolution Is Created",
    passageEn: 0,
    passage: ok("אבולוציה היא היכולת של מין לזרום כל הזמן עם השינוי ולהסתגל לנסיבות. מי שנאמן לחוק השינוי שורד. אבל ההסתגלות וההתפתחות שלו מקודדות במבנה שלו, ואת זה המדע לבדו לא יודע להסביר. נדמה שהאבולוציה נבראה."),
    musicTitle: "Evolution Is Created",
    audioSrc: "/audio/laws/06-evolution-is-created.mp3",
  },
  {
    number: 7,
    label: draft("החוק השביעי"),
    title: draft("החיים שלמים בשלמותם"),
    titleEn: "Life Is Perfectly Perfect",
    passageEn: 0,
    passage: ok("ההפרדה היא אשליה. סבלו של היחיד הוא סבלם של הכול, בדיוק כמו שאושרו של היחיד תורם לאושרם של הכול. עוולות וזוועות אינן מבודדות או אזוריות. הכלל הוא כמו הגוף האנושי; אם אתם חשים כאב ביד, שאר חלקי הגוף אינם אדישים לכאב המקומי הזה. אין מנצחים אלא אם כולם מנצחים "),
    musicTitle: "Perfectly Perfect",
    audioSrc: "/audio/laws/07-perfectly-perfect.mp3",
  },
  {
    number: 8,
    label: draft("החוק השמיני"),
    title: draft("הזמן הוא עכשיו"),
    titleEn: "The Time Is Now",
    passageEn: 0,
    passage: ok("אין זמן אחר מלבד הרגע הנוכחי החמקמק. חלוף הזמן — הקיום של העתיד והעבר — הוא אשליה. הנצח כולו הוא רגע אחד, הרגע הזה"),
    musicTitle: "The Time Is Now",
    audioSrc: "/audio/laws/08-the-time-is-now.mp3",
  },
  {
    number: 9,
    label: draft("החוק התשיעי"),
    title: draft("תכלית החיים היא המוות"),
    titleEn: "The Purpose of Life Is Death",
    passageEn: 0,
    passage: draft("החיים האלה אינם ההתחלה, והמוות אינו הסוף."),
    musicTitle: "The Purpose of Life Is Death",
    audioSrc: "/audio/laws/09-purpose-of-life-is-death.mp3",
    // His own channel (YouTube oEmbed, 2026-11-30: title "The Purpose of Life
    // is Death", author "Yossi Ghinsberg"), the same video the English page embeds.
    videoId: "t6C09HhI6wU",
  },
];

export const heLawsPage = {
  metaTitle: ok("תשעת חוקי הג'ונגל"),
  metaDescription: draft(
    "תשעה חוקים מהג'ונגל של יוסי גינסברג, לכל אחד מוזיקה מקורית. העקרונות שעליהם נשענות ההרצאות שלו.",
  ),
  eyebrow: draft("יוסי גינסברג"),
  title: ok("תשעת חוקי הג'ונגל"),
  intro: draft(
    "לא מטפורות, ולא פילוסופיה שאולה מספרים. תשעה עקרונות שכתובים בקוד של החיים עצמם. יוסי למד אותם בשנים שחי בלב האמזונס, וליווה אותם במוזיקה שנושאת את מה שמילים לבדן לא מצליחות לשאת.",
  ),
  hint: draft("לכל חוק יש מוזיקה מקורית, עם שירה ובלי קריינות. לחצו על כפתור ההשמעה."),
  // The Hebrew edition, from his own Hebrew texts (HE4 2019, HE5 2020; story
  // ventures.album). No purchase link: none is known for the Hebrew edition.
  book: draft("יוסי כתב על החוקים האלה ספר, \"חוקי הג'ונגל\". בעברית הוא יצא בהוצאת כנרת זמורה ביתן."),
  musicLabel: draft("מוזיקה מקורית"),
  // {title} is replaced with the law's Hebrew title.
  playLabel: draft("השמעת המוזיקה של החוק: {title}"),
  pauseLabel: draft("עצירת המוזיקה של החוק: {title}"),
  videoTitle: draft("סרטון: {title}"),
  videoCaption: draft("החוק בסרטון, מהערוץ של יוסי ביוטיוב."),
  closing: {
    eyebrow: draft("לשמוע אותם בהרצאה"),
    title: ok("החוקים נשמעים אחרת כשיוסי שוזר תובנות בסיפורי מסעות."),
    body: draft("כל הרצאה של יוסי נשענת על תשעת העקרונות האלה."),
    cta: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
    talksCta: draft("ההרצאה חוקי הג'ונגל"),
    talksHref: "/hartzaot",
  },
};
