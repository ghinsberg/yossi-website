import { draft, ok } from "./site";

export type HeEndorsement = {
  quote: string;
  /** Latin, as on the English site (rendered inside <bdi>). */
  name: string;
  /** The person's title exactly as data/testimonials.ts has it (tested). */
  roleEn: string;
  /** Hebrew rendering of roleEn. When absent, the page shows roleEn in Latin. */
  role?: string;
  /** Latin company name, as on the English site (rendered inside <bdi>). */
  organization: string;
  consentOnRecord: true;
  /** Set when the quote is a Hebrew translation; the page shows a note. */
  translatedFrom?: "en";
};

// Translated faithfully from data/testimonials.ts (the `testimonials` list),
// same length, no added emphasis. Names and organizations are kept exactly as
// the English data spells them (a test compares them).
//
// consentOnRecord: these quotes are already published on Yossi's own English
// site (yossighinsberg.com/endorsements), which is the basis for `true` here.
// Yossi still approves each one for the Hebrew site before launch.
export const heEndorsements: HeEndorsement[] = [
  {
    quote: ok("מרהיב, מעורר השראה, מרגש, עוצר נשימה. אמליץ על יוסי כמרצה מרכזי בכל מקום ובכל פעם שאוכל."),
    name: "John Zaharakis",
    roleEn: "General Manager, Conferences & Events",
    role: ok("מנהל כללי, כנסים ואירועים"),
    organization: "American Express",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("בניסיון שלי, יוסי גינסברג במקום הראשון."),
    name: "Chris Varelas",
    roleEn: "Head of National Investment Bank",
    // Shown in English: the Hebrew interpretation of this title was not reliable (controller ruling).
    organization: "Citibank",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("כל מי שדיברתי איתו היה מרותק ושבוי. התובנות של יוסי יעזרו לנו לבנות את מערך השותפים שלנו."),
    name: "John Hennessey",
    roleEn: "General Manager, Small, Medium and Corporate Business",
    role: ok("מנהל כללי, עסקים קטנים, בינוניים ותאגידים"),
    organization: "Microsoft",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("לא פחות מקוסם. יוסי יצר באולם תחושת התרוממות רוח עצומה."),
    name: "Ron Yariv",
    roleEn: "Managing Director, International Sales",
    role: ok("מנהל כללי, מכירות בינלאומיות"),
    organization: "Hilton International",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("הסיפור של יוסי מעורר השראה ומלא בלקחים עסקיים מעשיים."),
    name: "Abe Peled",
    roleEn: "Chairman and CEO",
    role: ok("יו\"ר ומנכ\"ל"),
    organization: "NDS",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("בכל שנות הקריירה שלי לא ראיתי אולם מלא כל כך מרותק במושב של כנס."),
    name: "Bob Fuller",
    roleEn: "Tech Support Executive",
    role: ok("בכיר בתמיכה טכנית"),
    organization: "IBM",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("התרשמנו כל כך, שהזמנו את יוסי להרצאה נוספת למחרת. הוא מרצה בקליבר יוצא דופן."),
    name: "Elmo de Alwis",
    roleEn: "CEO and Managing Director",
    role: ok("מנכ\"ל ומנהל כללי"),
    organization: "Sigma Pharmaceuticals",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("המשובים מהמשתתפים היו פנטסטיים. הם היו מרותקים ולא רצו שיפסיק. המלצה בלי הסתייגות."),
    name: "Kerry McWhinnie",
    roleEn: "Event Organizer",
    role: ok("הפקת אירועים"),
    organization: "RE/MAX",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("הרגשתי שנלקחתי לעולם אחר. זה היה אישי מאוד ומרגש עמוקות."),
    name: "Gilbert Enoka",
    roleEn: "Mental Skills Coach",
    role: ok("מאמן מנטלי"),
    organization: "New Zealand All Blacks",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  // Added 2026-12-07 (owner asked for all of the English site's endorsements): clients first, bureaus last.
  {
    quote: ok("יוסי לא רק מספר סיפור הישרדות. הוא מזמין אתכם לעולם שבו ההישרדות הופכת לשינוי. המילים שלו לא נשמעות משוננות. הן נשמעות כמו זיכרון. ומתוך הזיכרון הזה הוא מוציא משהו שנוגע לכל אדם."),
    name: "Regina Bedoya, CLU, ChFC",
    roleEn: "Past President",
    role: ok("נשיאה לשעבר"),
    organization: "MDRT",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("ההרצאה של יוסי הייתה משב רוח רענן, וזריקת חמצן שצוותי המכירות וההנהלה שלנו היו זקוקים לה מאוד."),
    name: "Bert Wong",
    roleEn: "CEO",
    role: ok("מנכ\"ל"),
    organization: "Fuji Xerox",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("יוסי הביא חזון של האפשרי, והחזון הזה התחיל להתממש ברגע שהוא דיבר."),
    name: "Lisa Jensen",
    roleEn: "Marketing",
    role: ok("שיווק"),
    organization: "Procter & Gamble",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("ליוסי יש יכולת מדהימה להגיע אל אנשים ולגעת בפנימיות שלהם."),
    name: "Abhijit Das",
    roleEn: "Regional Business Leader, Asia Partner Sales",
    role: ok("מנהל עסקי אזורי, מכירות שותפים באסיה"),
    organization: "Microsoft",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("הסגנון של יוסי מרגש ומעורר השראה מאוד. את התוכן שלו קל לקהל לחבר למצבים שלו עצמו."),
    name: "Christopher Stenhouse",
    roleEn: "General Manager",
    role: ok("מנהל כללי"),
    organization: "Telstra",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("כולם נשארו לדבר על יוסי עוד זמן רב אחר כך, וזה סימן מצוין."),
    name: "Kerin Clancy",
    roleEn: "Event Manager",
    role: ok("מנהלת אירועים"),
    organization: "Commonwealth Bank",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("יוסי החזיק את כולם על קצה הכיסא. הוא היה אחד מנושאי השיחה המרכזיים של הכנס."),
    name: "Paul Woess",
    roleEn: "National Training Manager",
    role: ok("מנהל הדרכה ארצי"),
    organization: "Schwarzkopf",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("מרגש באמת, ועם זאת מעורר השראה."),
    name: "Dr. Santrupt B Misra",
    roleEn: "CEO",
    role: ok("מנכ\"ל"),
    organization: "Aditya Birla Corporation",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("ב-13 השנים האחרונות נסעתי בכל העולם, ראיתי והזמנתי מרצים מרכזיים ומרצי מוטיבציה, ומעולם לא ראיתי קהל מרותק למרצה כפי שהיה מרותק ליוסי. יש לו מתנה יוצאת דופן באמת: הקהל לא רק שומע, הוא מרגיש."),
    name: "Rachel McVinish",
    roleEn: "President Asia Pacific",
    role: ok("נשיאה, אסיה פסיפיק"),
    organization: "Jeunesse Global",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("ההרצאה שלך נתנה לנו את ההשראה ואת הכלים שנדרשים כדי להיות אמיצים ולנצח בעסק שלנו. הצוות שלנו יצא מוכן לפעול, לא רק להרגיש."),
    name: "Mark Wang",
    roleEn: "Executive President, Greater China & North America",
    role: ok("נשיא בפועל, סין רבתי וצפון אמריקה"),
    organization: "Jeunesse Global",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("ציונים מרביים בכל סעיף במשוב. החברים שלנו דירגו את המפגש הזה כמשפיע ביותר בתולדות הסניף."),
    name: "Juan Federico Salaverria Q.",
    roleEn: "Education Chair",
    role: ok("יו\"ר החינוך"),
    organization: "YPO El Salvador",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("לא רק דיברת. שינית את האולם. המשובים היו יוצאים מן הכלל, ומשתתפים רבים סיפרו שהסיפור שלך נשאר איתם זמן רב אחרי האירוע."),
    name: "Jakub Bejnarowicz",
    roleEn: "CFO Summit, Warsaw",
    role: ok("כנס מנהלי הכספים, ורשה"),
    organization: "AICPA & CIMA",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("יוסי הוא מהמרצים המרשימים ביותר שהיו לנו אי פעם. את המסר שלו אשא איתי תמיד."),
    name: "Jerry C. Meyer",
    roleEn: "President/COO",
    role: ok("נשיא ומנהל תפעול ראשי"),
    organization: "Aegis Living",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("התגובה של הקהל לא דמתה לשום מרצה שהיה לנו לפניו."),
    name: "Matt Perez",
    roleEn: "COO & Co-Founder",
    role: ok("מנהל תפעול ראשי ומייסד שותף"),
    organization: "Nearsoft",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("המשתתפים תיארו את ההרצאה של יוסי כאירוע משנה חיים."),
    name: "Peter Chenoweth",
    roleEn: "President",
    role: ok("נשיא"),
    organization: "CCIQ",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("הקהל שלנו נדהם מהסיפור שלך, והתמלא יראת כבוד מול כל מה שעברת ומה שהתגברת עליו. בהחלט השארת חותם."),
    name: "Dee Knopp",
    roleEn: "Executive Director",
    role: ok("מנהלת כללית"),
    organization: "Diversity Alliance for Science",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("תודה על דברי החוכמה, על טוב הלב ועל הענווה. הייתה להם השפעה עמוקה."),
    name: "Rastislav Geschwandtner",
    roleEn: "Founder",
    role: ok("מייסד"),
    organization: "TEDxBratislava",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("זו הייתה הרצאה מרגשת ונוגעת ללב, כנראה הטובה ביותר ששמעתי אי פעם. האורחים שלנו היו נרגשים, עצובים ומלאי השראה בעת ובעונה אחת."),
    name: "Francesco Prandoni",
    roleEn: "Event Producer",
    role: ok("מפיק אירועים"),
    organization: "DOC-Events",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("יוסי משאיר חותם בלב המשתתפים, חותם שלא יישכח גם בעוד שנים."),
    name: "Eugene De Villiers",
    roleEn: "Founder",
    role: ok("מייסד"),
    organization: "Extra Mile Company",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("יוסי גינסברג נמצא בלי ספק ברשימת חמשת המרצים הבלתי נשכחים שלי."),
    name: "Derek Sweeney",
    roleEn: "Director of Speaker Ideas",
    role: ok("מנהל רעיונות למרצים"),
    organization: "The Sweeney Agency",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("מרתק ומעורר השראה עצומה. יוסי מעביר מסרים שיכולים לשנות את דרך החשיבה של אדם, ולפעמים אפילו לשנות חיים."),
    name: "Marek Kriwald",
    roleEn: "Founder",
    role: ok("מייסד"),
    organization: "Parliament Speakers",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("יוסי הוא המרצה שמפיל את הקהל מהכיסא ומרים את האולם על הרגליים."),
    name: "Leanne Christie",
    roleEn: "CEO & Co-Founder",
    role: ok("מנכ\"לית ומייסדת שותפה"),
    organization: "ODE Management",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("האנרגיה המחשמלת שיוסי יוצר יוצאת דופן. הוא מדבר אל כל מי שעמד פעם על סף ויתור."),
    name: "Julie Masters",
    roleEn: "Co-Founder",
    role: ok("מייסדת שותפה"),
    organization: "ODE Management",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: ok("ליוסי יש המתנה הנדירה מאוד של מספר סיפורים גדול. אני מצפה לעבוד איתו שוב."),
    name: "Wendy Hand",
    roleEn: "Managing Partner",
    role: ok("שותפה מנהלת"),
    organization: "Big Yellow Suitcase",
    consentOnRecord: true,
    translatedFrom: "en",
  },
];

/** The one endorsement featured on the home page. */
const byName = (name: string): HeEndorsement => {
  const e = heEndorsements.find((x) => x.name === name);
  if (!e) throw new Error(`No endorsement by ${name}`);
  return e;
};

// Home page (owner, 2026-12-10): one box in which every endorsement takes its turn, with arrows
// to move faster. Order matters, since most visitors see only the first few: the Jeunesse one
// opens, his two named picks follow, then the rest in the endorsements page's order (clients
// first, bureaus last).
export const heFeaturedEndorsement: HeEndorsement = byName("Rachel McVinish");
const homeLead: HeEndorsement[] = [heFeaturedEndorsement, byName("Kerry McWhinnie"), byName("Gilbert Enoka")];
export const heRotatingEndorsements: HeEndorsement[] = [...homeLead, ...heEndorsements.filter((e) => !homeLead.includes(e))];

export const heEndorsementsPage = {
  // Read aloud by screen readers on the dots under the home page's rotating endorsements.
  // Blanked 2026-12-10: the dots became arrows.
  rotationDot: draft(""),
  rotationNext: draft("ההמלצה הבאה"),
  rotationPrev: draft("ההמלצה הקודמת"),
  rotationLabel: draft("המלצות נוספות"),
  metaTitle: ok("המלצות"),
  metaDescription: ok(
    "מה אמרו על הרצאות של יוסי גינסברג מנהלים ומארגני אירועים ב-American Express, Citibank, Microsoft, IBM ועוד.",
  ),
  title: ok("המלצות"),
  intro: ok("מה אמרו מי שהזמינו אותו, ומי שישבו באולם."),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  translatedNote: ok("תורגם מאנגלית"),
};
