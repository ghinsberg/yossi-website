import { draft, ok } from "./site";
import type { HeEndorsement } from "./endorsements";

export type HeKeynote = {
  /** The English keynote slug in data/keynotes.ts (checked by a test). */
  slug: string;
  /** Hebrew title PROPOSAL, for Yossi to approve or rename. */
  title: string;
  /** The English title, shown small so Yossi and the agents can match them. */
  titleEn: string;
  forWhom: string;
  takeaway: string;
  /** A page that goes deeper into this talk (added 2026-11-30). */
  link?: { label: string; href: string };
  // Added 2026-11-30 from data/keynotes.ts (subtitle, description, solves,
  // testimonial). Description: the English text, translated, with the lines
  // that shout left out (see the source map, "Hero pages, 2026-11-30").
  subtitle?: string;
  description?: string;
  solves?: string[];
  /** The talk's featured endorsement. The quote is the version in the
   *  `testimonials` list of data/testimonials.ts (the rule the endorsements
   *  page follows); author, title and company exactly as there (tested). */
  endorsement?: HeEndorsement;
};

// One entry per keynote in data/keynotes.ts, in the same order. Hebrew titles
// are proposals (listed in the source map; stamped with ph() until 2026-11-24). The flagship's English name is changing from "From
// Survival to Legacy" to "The Map Has Run Out" (owner decision); the Hebrew
// proposal follows the new name. Source map: docs/plans/2026-11-24-hebrew-content-sources.md
/** Hebrew title proposals, unstamped, so other pages (the FAQ) can name a talk
 *  without a second literal. heKeynotes wraps them in draft(). */
export const heKeynoteNames = {
  map: ok("איך מנווטים כשאין מפה?"),
  laws: ok("תשעת חוקי הג'ונגל"),
  realVsImaginary: draft("הישרדות אמיתית, הישרדות מדומיינת"),
};

export const heKeynotes: HeKeynote[] = [
  {
    slug: "be-brave-in-a-new-world",
    title: ok(heKeynoteNames.map),
    titleEn: "The Map Has Run Out",
    subtitle: draft("בונים מתוך הנפילה"),
    description: draft(
      "המפה נגמרה. כל ארגון מנווט היום בשטח שלא היה קיים לפני חמש שנים: טלטלות, תנודתיות, והתמוטטות שקטה של הוודאות ככלי ניהולי. ב-1981 היה יוסי גינסברג עשרים יום לבד באמזונס הבוליביאני. בלי מפה, בלי אוכל, בלי חילוץ בדרך. לא הייתה לו שיטה. היו לו אינסטינקט, רצון, וסירוב להפסיק לנוע. הוא יצא משם עם משהו שאף קורס לא מלמד. זה מה שההרצאה הזו נותנת: לא תיאוריה ולא אופטימיות, אלא דרך חשיבה שעובדת כשאין ודאות.",
    ),
    solves: [draft("חוסר יצירתיות"), draft("החלטות גרועות תחת לחץ"), draft("פחד משינוי"), draft("קיפאון בהנהגה")],
    endorsement: {
      quote: draft("הקהל שלנו היה נפעם מהסיפור שלך, ביראה מכל מה שעברת ומכל מה שגברת עליו. השארת רושם, בלי ספק."),
      name: "Dee Knopp",
      roleEn: "Executive Director",
      organization: "Diversity Alliance for Science",
      consentOnRecord: true,
      translatedFrom: "en",
    },
    forWhom: draft(
      "ארגונים שחיים בשינוי מתמיד: הייטק, פיננסים, שירותים מקצועיים, וכל ארגון שהוודאות של פעם כבר לא עובדת בו וחייב להתאים את עצמו לעולם החדש.",
    ),
    takeaway: draft(
      "המפה היא זיכרון: כל תוכנית מתארת שטח שכבר השתנה. בונים מתוך הנפילה: כשהתוכנית אובדת, שם מתחילים, לא שם נגמרים. וזזים לפני שבטוחים: בג'ונגל הסכנה הייתה לעמוד במקום, ולהחליט בלי כל המידע זו מיומנות שאפשר ללמוד. אחרי ההרצאה מנהלים מקבלים החלטות מהר יותר וסומכים על שיקול הדעת שלהם, וצוותים מפסיקים לחכות שהמפה תחזור ומתחילים לנווט בשטח שלפניהם.",
    ),
  },
  {
    slug: "made-not-broken",
    title: ok(heKeynoteNames.laws),
    titleEn: "The Laws of the Jungle",
    subtitle: draft("עקרונות הטבע למנהיגות, לתרבות ארגונית ולמורשת שנשארת אחריכם"),
    description: draft(
      "עשרים יום לבד באמזונס. בלי אוכל, בלי חילוץ, בלי ודאות שישרוד. מה שקרה בעשרים הימים האלה הפך לספר, לסרט, ול-25 שנה של עמידה מול אנשים שהיו צריכים לשמוע אותו. זו לא הרצאה על הג'ונגל. זו הרצאה עליכם. על הרגע שבו מפסיקים לחכות לחילוץ ומתחילים להועיל. על ההבדל בין כאב לסבל. על מה שעדיין אפשרי מעבר לדבר שהייתם בטוחים שישבור אתכם.",
    ),
    solves: [draft("מורל נמוך"), draft("שחיקה"), draft("לחץ וחרדה"), draft("חוסן נמוך"), draft("צוותים תחת לחץ קיצוני")],
    endorsement: {
      quote: draft("זו הייתה הרצאה מרגשת ונוגעת ללב, כנראה הטובה ביותר ששמעתי אי פעם. האורחים שלנו התרגשו, היו עצובים וקיבלו השראה, הכול בבת אחת."),
      name: "Francesco Prandoni",
      roleEn: "Event Producer",
      role: draft("מפיק אירועים"),
      organization: "DOC-Events",
      consentOnRecord: true,
      translatedFrom: "en",
    },
    link: { label: draft("תשעת החוקים, עם המוזיקה המקורית"), href: "/hukei-hajungle" },
    forWhom: draft(
      "כל קהל ארגוני: פיננסים, ביטוח, הייטק, בריאות, ארגונים מקצועיים. במיוחד צוותים שחוקים, צוותים שעובדים תחת לחץ קיצוני, ומקומות שהמורל בהם נמוך.",
    ),
    takeaway: draft(
      "ההבדל בין כאב לסבל. למה התנגדות גדולה היא סימן שאתם בדרך הנכונה. איך עוברים משיתוק לתועלת. צוותים שחוקים מוצאים מחדש טעם ומניע, אנשים מפסיקים להתחמק משיחות קשות ומהחלטות קשות, וחוסן מנטלי הופך למיומנות ולא לתכונת אופי.",
    ),
  },
  {
    slug: "real-vs-imaginary-survival",
    title: draft(heKeynoteNames.realVsImaginary),
    titleEn: "Real Survival vs Imaginary Survival",
    subtitle: draft("מבטו של שורד על לחץ כרוני, והדרך חזרה לביצועים מיטביים"),
    description: draft(
      "רוב ההרצאות על לחץ ניתנות על ידי מומחים. את זו נותן שורד. הישרדות אמיתית היא לא האויב: סכנה אמיתית מוציאה מאיתנו את הטוב ביותר. החושים מתחדדים, ההחלטות מהירות יותר, האומץ מופיע. מה שרובנו חווים הוא הישרדות מדומיינת. אין דוב. יש רק השחיקה של היומיום, והלחץ היומיומי שבא איתה. הגוף לא יודע להבדיל, ומערכת ההישרדות נדלקת בכל זאת. לזה אנחנו קוראים לחץ.",
    ),
    solves: [draft("שחיקה"), draft("לחץ כרוני"), draft("חרדה ועומס"), draft("צוותים שרצים על ריק"), draft("ניתוק")],
    endorsement: {
      quote: draft("ההרצאה של יוסי הייתה משב רוח רענן, מנה של חמצן שצוותי המכירות וההנהלה שלנו היו זקוקים לה מאוד."),
      name: "Bert Wong",
      roleEn: "CEO",
      role: draft("מנכ\"ל"),
      organization: "Fuji Xerox",
      consentOnRecord: true,
      translatedFrom: "en",
    },
    forWhom: draft(
      "כל קהל ארגוני, ובמיוחד צוותי הנהלה, ארגוני מכירות, אנשי מקצועות הבריאות, וכל צוות שעובד על טורים גבוהים כבר יותר מדי זמן.",
    ),
    takeaway: draft(
      "ההבחנה בין סכנה אמיתית לבין הלחץ היומיומי שהגוף מפרש כסכנה. כלים מעשיים להתמודדות עם מצבי לחץ: לכבות את תגובת הלחץ בזמן אמת, דרך הגוף ולא דרך המחשבה, כולל שתי טכניקות שיוסי מלמד רק בהרצאה הזו ובסדנה. מנהלים מורידים עומס מהצוות בלי לוותר על ביצועים, והארגון מקבל שפה משותפת להבין מה זה לחץ באמת.",
    ),
    link: { label: draft("שתי הטכניקות, מקרוב"), href: "/shtei-hatechnikot" },
  },
];

export const heKeynotesPage = {
  metaTitle: draft("הרצאות"),
  metaDescription: draft(
    "שלוש ההרצאות של יוסי גינסברג: על מנהיגות כשאין ודאות, על חוסן ועל לחץ. למי כל הרצאה מתאימה ומה הקהל לוקח ממנה.",
  ),
  title: draft("הרצאות"),
  intro: draft(
    "שלוש הרצאות. כל אחת נבנית מחדש לקהל, לנושא האירוע ולמה שאתם רוצים שיקרה בו. בישראל ההרצאות בעברית.",
  ),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  forWhomLabel: draft("למי זה מתאים"),
  takeawayLabel: draft("מה לוקחים מזה"),
  titleEnLabel: draft("השם באנגלית:"),
  // Added 2026-11-28 (benchmark items 2 and 3). One shared set for every talk:
  // the English data gives the same length, languages and formats for all three.
  // Length: only what both English sources support (60 minutes standard, plus
  // the 20-30 minute moderated conversation); the 45-90 range is left out.
  // Technical needs: the English site states none, so none here.
  facts: {
    lengthLabel: draft("אורך"),
    length: draft("60 דקות, ואפשר להוסיף שיחה מונחית של 20 עד 30 דקות"),
    languagesLabel: draft("שפה"),
    languages: draft("עברית או אנגלית"),
    formatsLabel: draft("פורמט"),
    formats: draft("באולם, מרחוק או בשילוב של השניים"),
  },
  // Event types, only those the English site names for his talks in general
  // (en/book-yossi: "keynote, conference, or leadership event"; en/keynotes:
  // "main-stage plenary"). No occasion, season or holiday.
  eventsLabel: draft("סוגי אירועים"),
  events: draft("כנסים, הרצאות מליאה ואירועי מנהלים"),
  bookCta: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  // The full-day workshop, from app/(en)/keynotes/page.tsx (section "workshop").
  workshopTitle: draft("יום סדנה מלא"),
  workshopBody: draft(
    "הרצאה סוחפת אולם לשעה. ביום שלם אנשים עוברים תהליך שנשאר איתם. לארגונים שרוצים יותר מהרצאה, יוסי בונה ומנחה יום סדנה סביב התוצאה שאתם רוצים להשיג, במשרדים שלכם או מחוצה להם. האורך, המקום והמבנה נקבעים יחד איתכם, אחרי תדריך מעמיק.",
  ),
  workshopFit: draft("מתאים לימי הנהלה, לכנסי מכירות ולצוותים שעוברים שינוי."),
  // Added 2026-11-30.
  solvesLabel: draft("מה זה פותר"),
  // Three formats, from en/keynotes/page.tsx (format options, the workshop)
  // and en/faq/page.tsx:48 (the pre-event brief). Audience range in the lowest
  // form: the FAQ's wording without numbers (en/faq/page.tsx:52).
  formatsTitle: draft("שלוש דרכים לעבוד יחד"),
  formats: [
    {
      name: draft("הרצאה"),
      body: draft(
        "60 דקות, לבמה הראשית של כנס או לאירוע מנהלים, ממפגשי הנהלה קטנים ועד אולמות של אלפים. אפשר להוסיף שיחה מונחית של 20 עד 30 דקות.",
      ),
    },
    {
      name: draft("יום סדנה מלא"),
      body: draft("יום שלם סביב התוצאה שאתם מחפשים. יוסי מוביל אותו, ומעביר בעצמו את שתי הטכניקות שלו."),
    },
    {
      name: draft("תדריך לפני האירוע"),
      body: draft(
        "כל הזמנה מתחילה בתדריך. יוסי לומד את הקהל שלכם, את נושא האירוע ואת התוצאה שאתם רוצים, וההרצאה נבנית סביבם.",
      ),
    },
  ],
};
