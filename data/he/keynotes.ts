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
  map: ok("כשהמפה נגמרה"),
  laws: ok("תשעת חוקי הג'ונגל"),
  realVsImaginary: ok("הישרדות אמיתית, הישרדות מדומיינת"),
};

export const heKeynotes: HeKeynote[] = [
  {
    slug: "be-brave-in-a-new-world",
    title: ok(heKeynoteNames.map),
    titleEn: "The Map Has Run Out",
    subtitle: ok("בונים מתוך הנפילה"),
    description: ok(
      "המפה נגמרה. כל ארגון מנווט היום בשטח שלא היה קיים לפני חמש שנים: טלטלות, תנודתיות, והתמוטטות שקטה של הוודאות ככלי ניהולי. ב-1981 היה יוסי גינסברג עשרים יום לבד באמזונס הבוליביאני. בלי מפה, בלי אוכל, בלי חילוץ בדרך. לא הייתה לו שיטה. היו לו אינסטינקט, רצון, וסירוב להפסיק לנוע. הוא יצא משם עם משהו שאף קורס לא מלמד. זה מה שההרצאה הזו נותנת: לא תיאוריה ולא אופטימיות, אלא דרך חשיבה שעובדת כשאין ודאות.",
    ),
    solves: [ok("חוסר יצירתיות"), ok("החלטות גרועות תחת לחץ"), ok("פחד משינוי"), ok("קיפאון בהנהגה")],
    endorsement: {
      quote: ok("הקהל שלנו היה נפעם מהסיפור שלך, ביראה מכל מה שעברת ומכל מה שגברת עליו. השארת רושם, בלי ספק."),
      name: "Dee Knopp",
      roleEn: "Executive Director",
      organization: "Diversity Alliance for Science",
      consentOnRecord: true,
      translatedFrom: "en",
    },
    forWhom: ok(
      "ארגונים שחיים בשינוי מתמיד: הייטק, פיננסים, שירותים מקצועיים, וכל ארגון שהוודאות של פעם כבר לא עובדת בו וחייב להתאים את עצמו לעולם החדש.",
    ),
    takeaway: ok(
      "המפה היא זיכרון: כל תוכנית מתארת שטח שכבר השתנה. בונים מתוך הנפילה: כשהתוכנית אובדת, שם מתחילים, לא שם נגמרים. וזזים לפני שבטוחים: בג'ונגל הסכנה הייתה לעמוד במקום, ולהחליט בלי כל המידע זו מיומנות שאפשר ללמוד. אחרי ההרצאה מנהלים מקבלים החלטות מהר יותר וסומכים על שיקול הדעת שלהם, וצוותים מפסיקים לחכות שהמפה תחזור ומתחילים לנווט בשטח שלפניהם.",
    ),
  },
  {
    slug: "made-not-broken",
    title: ok(heKeynoteNames.laws),
    titleEn: "The Laws of the Jungle",
    subtitle: ok("עקרונות הטבע למנהיגות, לתרבות ארגונית ולמורשת שנשארת אחריכם"),
    description: ok(
      "עשרים יום לבד באמזונס. בלי אוכל, בלי חילוץ, בלי ודאות שישרוד. מה שקרה בעשרים הימים האלה הפך לספר, לסרט, ול-25 שנה של עמידה מול אנשים שהיו צריכים לשמוע אותו. זו לא הרצאה על הג'ונגל. זו הרצאה עליכם. על הרגע שבו מפסיקים לחכות לחילוץ ומתחילים להועיל. על ההבדל בין כאב לסבל. על מה שעדיין אפשרי מעבר לדבר שהייתם בטוחים שישבור אתכם.",
    ),
    solves: [ok("מורל נמוך"), ok("שחיקה"), ok("לחץ וחרדה"), ok("חוסן נמוך"), ok("צוותים תחת לחץ קיצוני")],
    endorsement: {
      quote: ok("זו הייתה הרצאה מרגשת ונוגעת ללב, כנראה הטובה ביותר ששמעתי אי פעם. האורחים שלנו התרגשו, היו עצובים וקיבלו השראה, הכול בבת אחת."),
      name: "Francesco Prandoni",
      roleEn: "Event Producer",
      role: ok("מפיק אירועים"),
      organization: "DOC-Events",
      consentOnRecord: true,
      translatedFrom: "en",
    },
    link: { label: ok("תשעת החוקים, עם המוזיקה המקורית"), href: "/hukei-hajungle" },
    forWhom: ok(
      "כל קהל ארגוני: פיננסים, ביטוח, הייטק, בריאות, ארגונים מקצועיים. במיוחד צוותים שחוקים, צוותים שעובדים תחת לחץ קיצוני, ומקומות שהמורל בהם נמוך.",
    ),
    takeaway: ok(
      "ההבדל בין כאב לסבל. למה התנגדות גדולה היא סימן שאתם בדרך הנכונה. איך עוברים משיתוק לתועלת. צוותים שחוקים מוצאים מחדש טעם ומניע, אנשים מפסיקים להתחמק משיחות קשות ומהחלטות קשות, וחוסן מנטלי הופך למיומנות ולא לתכונת אופי.",
    ),
  },
  {
    slug: "real-vs-imaginary-survival",
    title: draft(heKeynoteNames.realVsImaginary),
    titleEn: "Real Survival vs Imaginary Survival",
    subtitle: ok("מבטו של שורד על לחץ כרוני, והדרך חזרה לביצועים מיטביים"),
    description: ok(
      "רוב ההרצאות על לחץ ניתנות על ידי מומחים. את זו נותן שורד. הישרדות אמיתית היא לא האויב: סכנה אמיתית מוציאה מאיתנו את הטוב ביותר. החושים מתחדדים, ההחלטות מהירות יותר, האומץ מופיע. מה שרובנו חווים הוא הישרדות מדומיינת. אין דוב. יש רק השחיקה של היומיום, והלחץ היומיומי שבא איתה. הגוף לא יודע להבדיל, ומערכת ההישרדות נדלקת בכל זאת. לזה אנחנו קוראים לחץ.",
    ),
    solves: [ok("שחיקה"), ok("לחץ כרוני"), ok("חרדה ועומס"), ok("צוותים שרצים על ריק"), ok("ניתוק")],
    endorsement: {
      quote: ok("ההרצאה של יוסי הייתה משב רוח רענן, מנה של חמצן שצוותי המכירות וההנהלה שלנו היו זקוקים לה מאוד."),
      name: "Bert Wong",
      roleEn: "CEO",
      role: ok("מנכ\"ל"),
      organization: "Fuji Xerox",
      consentOnRecord: true,
      translatedFrom: "en",
    },
    forWhom: ok(
      "כל קהל ארגוני, ובמיוחד צוותי הנהלה, ארגוני מכירות, אנשי מקצועות הבריאות, וכל צוות שעובד על טורים גבוהים כבר יותר מדי זמן.",
    ),
    takeaway: ok(
      "ההבחנה בין סכנה אמיתית לבין הלחץ היומיומי שהגוף מפרש כסכנה. כלים מעשיים להתמודדות עם מצבי לחץ: לכבות את תגובת הלחץ בזמן אמת, דרך הגוף ולא דרך המחשבה, כולל שתי טכניקות שיוסי מלמד רק בהרצאה הזו ובסדנה. מנהלים מורידים עומס מהצוות בלי לוותר על ביצועים, והארגון מקבל שפה משותפת להבין מה זה לחץ באמת.",
    ),
    link: { label: ok("שתי הטכניקות, מקרוב"), href: "/shtei-hatechnikot" },
  },
];

export const heKeynotesPage = {
  metaTitle: ok("הרצאות"),
  metaDescription: ok(
    "שלוש ההרצאות של יוסי גינסברג: על מנהיגות כשאין ודאות, על חוסן ועל לחץ. למי כל הרצאה מתאימה ומה הקהל לוקח ממנה.",
  ),
  title: ok("הרצאות"),
  intro: ok(
    "שלוש הרצאות. כל אחת נבנית מחדש לקהל, לנושא האירוע ולמה שאתם רוצים שיקרה בו. בישראל ההרצאות בעברית.",
  ),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  forWhomLabel: ok("למי זה מתאים"),
  takeawayLabel: ok("מה לוקחים מזה"),
  titleEnLabel: ok("השם באנגלית:"),
  // Added 2026-11-28 (benchmark items 2 and 3). One shared set for every talk:
  // the English data gives the same length, languages and formats for all three.
  // Length: only what both English sources support (60 minutes standard, plus
  // the 20-30 minute moderated conversation); the 45-90 range is left out.
  // Technical needs: the English site states none, so none here.
  facts: {
    lengthLabel: ok("אורך"),
    length: ok("60 דקות, (אפשר להוסיף זמן שאלות עד 20 דקות)"),
    languagesLabel: ok("שפה"),
    languages: ok("עברית או אנגלית"),
    formatsLabel: ok("פורמט"),
    formats: ok("על במת האירוע, או מרחוק ב online"),
  },
  // Event types, only those the English site names for his talks in general
  // (en/book-yossi: "keynote, conference, or leadership event"; en/keynotes:
  // "main-stage plenary"). No occasion, season or holiday.
  eventsLabel: ok("סוגי אירועים"),
  events: ok("כנסים, הרצאות העשרה והשראה ואירועי מנהלים"),
  bookCta: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  // The full-day workshop, from app/(en)/keynotes/page.tsx (section "workshop").
  workshopTitle: ok("יום סדנה מלא"),
  workshopBody: ok(
    "הרצאה סוחפת אולם לשעה. ביום שלם אנשים עוברים תהליך שנשאר איתם. לארגונים שרוצים יותר מהרצאה, יוסי בונה ומנחה יום סדנה סביב התוצאה שאתם רוצים להשיג, במשרדים שלכם או מחוצה להם. האורך, המקום והמבנה נקבעים יחד איתכם, אחרי תדריך מעמיק.",
  ),
  workshopFit: ok("מתאים לימי הנהלה, לכנסי מכירות ולצוותים שעוברים שינוי."),
  // Added 2026-11-30.
  solvesLabel: ok("מה זה פותר"),
  // Three formats, from en/keynotes/page.tsx (format options, the workshop)
  // and en/faq/page.tsx:48 (the pre-event brief). Audience range in the lowest
  // form: the FAQ's wording without numbers (en/faq/page.tsx:52).
  formatsTitle: ok("שלוש דרכים לעבוד יחד"),
  formats: [
    {
      name: ok("הרצאה"),
      body: ok(
        "60 דקות, לבמה הראשית של כנס או לאירוע מנהלים, ממפגשי הנהלה קטנים ועד אולמות של אלפים. אפשר להוסיף שיחה מונחית של 20 עד 30 דקות.",
      ),
    },
    {
      name: ok("יום סדנה מלא"),
      body: ok("יום שלם סביב התוצאה שאתם מחפשים. יוסי מוביל אותו, ומעביר בעצמו את שתי הטכניקות שלו."),
    },
    {
      name: ok("תדריך לפני האירוע"),
      body: ok(
        "כל הזמנה מתחילה בתדריך. יוסי לומד את הקהל שלכם, את נושא האירוע ואת התוצאה שאתם רוצים, וההרצאה נבנית סביבם.",
      ),
    },
  ],
};
