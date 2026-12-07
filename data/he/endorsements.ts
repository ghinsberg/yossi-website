import { draft } from "./site";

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
    quote: draft("מרהיב, מעורר השראה, מרגש, עוצר נשימה. אמליץ על יוסי כמרצה מרכזי בכל מקום ובכל פעם שאוכל."),
    name: "John Zaharakis",
    roleEn: "General Manager, Conferences & Events",
    role: draft("מנהל כללי, כנסים ואירועים"),
    organization: "American Express",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("בניסיון שלי, יוסי גינסברג במקום הראשון."),
    name: "Chris Varelas",
    roleEn: "Head of National Investment Bank",
    // Shown in English: the Hebrew interpretation of this title was not reliable (controller ruling).
    organization: "Citibank",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("כל מי שדיברתי איתו היה מרותק ושבוי. התובנות של יוסי יעזרו לנו לבנות את מערך השותפים שלנו."),
    name: "John Hennessey",
    roleEn: "General Manager, Small, Medium and Corporate Business",
    role: draft("מנהל כללי, עסקים קטנים, בינוניים ותאגידים"),
    organization: "Microsoft",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("לא פחות מקוסם. יוסי יצר באולם תחושת התרוממות רוח עצומה."),
    name: "Ron Yariv",
    roleEn: "Managing Director, International Sales",
    role: draft("מנהל כללי, מכירות בינלאומיות"),
    organization: "Hilton International",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("הסיפור של יוסי מעורר השראה ומלא בלקחים עסקיים מעשיים."),
    name: "Abe Peled",
    roleEn: "Chairman and CEO",
    role: draft("יו\"ר ומנכ\"ל"),
    organization: "NDS",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("בכל שנות הקריירה שלי לא ראיתי אולם מלא כל כך מרותק במושב של כנס."),
    name: "Bob Fuller",
    roleEn: "Tech Support Executive",
    role: draft("בכיר בתמיכה טכנית"),
    organization: "IBM",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("התרשמנו כל כך, שהזמנו את יוסי להרצאה נוספת למחרת. הוא מרצה בקליבר יוצא דופן."),
    name: "Elmo de Alwis",
    roleEn: "CEO and Managing Director",
    role: draft("מנכ\"ל ומנהל כללי"),
    organization: "Sigma Pharmaceuticals",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("המשובים מהמשתתפים היו פנטסטיים. הם היו מרותקים ולא רצו שיפסיק. המלצה בלי הסתייגות."),
    name: "Kerry McWhinnie",
    roleEn: "Event Organizer",
    role: draft("הפקת אירועים"),
    organization: "RE/MAX",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("הרגשתי שנלקחתי לעולם אחר. זה היה אישי מאוד ומרגש עמוקות."),
    name: "Gilbert Enoka",
    roleEn: "Mental Skills Coach",
    role: draft("מאמן מנטלי"),
    organization: "New Zealand All Blacks",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  // Added 2026-12-07 (owner asked for all of the English site's endorsements): clients first, bureaus last.
  {
    quote: draft("יוסי לא רק מספר סיפור הישרדות. הוא מזמין אתכם לעולם שבו ההישרדות הופכת לשינוי. המילים שלו לא נשמעות משוננות. הן נשמעות כמו זיכרון. ומתוך הזיכרון הזה הוא מוציא משהו שנוגע לכל אדם."),
    name: "Regina Bedoya, CLU, ChFC",
    roleEn: "Past President",
    role: draft("נשיאה לשעבר"),
    organization: "MDRT",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("ההרצאה של יוסי הייתה משב רוח רענן, וזריקת חמצן שצוותי המכירות וההנהלה שלנו היו זקוקים לה מאוד."),
    name: "Bert Wong",
    roleEn: "CEO",
    role: draft("מנכ\"ל"),
    organization: "Fuji Xerox",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("יוסי הביא חזון של האפשרי, והחזון הזה התחיל להתממש ברגע שהוא דיבר."),
    name: "Lisa Jensen",
    roleEn: "Marketing",
    role: draft("שיווק"),
    organization: "Procter & Gamble",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("ליוסי יש יכולת מדהימה להגיע אל אנשים ולגעת בפנימיות שלהם."),
    name: "Abhijit Das",
    roleEn: "Regional Business Leader, Asia Partner Sales",
    role: draft("מנהל עסקי אזורי, מכירות שותפים באסיה"),
    organization: "Microsoft",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("הסגנון של יוסי מרגש ומעורר השראה מאוד. את התוכן שלו קל לקהל לחבר למצבים שלו עצמו."),
    name: "Christopher Stenhouse",
    roleEn: "General Manager",
    role: draft("מנהל כללי"),
    organization: "Telstra",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("כולם נשארו לדבר על יוסי עוד זמן רב אחר כך, וזה סימן מצוין."),
    name: "Kerin Clancy",
    roleEn: "Event Manager",
    role: draft("מנהלת אירועים"),
    organization: "Commonwealth Bank",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("יוסי החזיק את כולם על קצה הכיסא. הוא היה אחד מנושאי השיחה המרכזיים של הכנס."),
    name: "Paul Woess",
    roleEn: "National Training Manager",
    role: draft("מנהל הדרכה ארצי"),
    organization: "Schwarzkopf",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("מרגש באמת, ועם זאת מעורר השראה."),
    name: "Dr. Santrupt B Misra",
    roleEn: "CEO",
    role: draft("מנכ\"ל"),
    organization: "Aditya Birla Corporation",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("ב-13 השנים האחרונות נסעתי בכל העולם, ראיתי והזמנתי מרצים מרכזיים ומרצי מוטיבציה, ומעולם לא ראיתי קהל מרותק למרצה כפי שהיה מרותק ליוסי. יש לו מתנה יוצאת דופן באמת: הקהל לא רק שומע, הוא מרגיש."),
    name: "Rachel McVinish",
    roleEn: "President Asia Pacific",
    role: draft("נשיאה, אסיה פסיפיק"),
    organization: "Jeunesse Global",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("ההרצאה שלך נתנה לנו את ההשראה ואת הכלים שנדרשים כדי להיות אמיצים ולנצח בעסק שלנו. הצוות שלנו יצא מוכן לפעול, לא רק להרגיש."),
    name: "Mark Wang",
    roleEn: "Executive President, Greater China & North America",
    role: draft("נשיא בפועל, סין רבתי וצפון אמריקה"),
    organization: "Jeunesse Global",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("ציונים מרביים בכל סעיף במשוב. החברים שלנו דירגו את המפגש הזה כמשפיע ביותר בתולדות הסניף."),
    name: "Juan Federico Salaverria Q.",
    roleEn: "Education Chair",
    role: draft("יו\"ר החינוך"),
    organization: "YPO El Salvador",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("לא רק דיברת. שינית את האולם. המשובים היו יוצאים מן הכלל, ומשתתפים רבים סיפרו שהסיפור שלך נשאר איתם זמן רב אחרי האירוע."),
    name: "Jakub Bejnarowicz",
    roleEn: "CFO Summit, Warsaw",
    role: draft("כנס מנהלי הכספים, ורשה"),
    organization: "AICPA & CIMA",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("יוסי הוא מהמרצים המרשימים ביותר שהיו לנו אי פעם. את המסר שלו אשא איתי תמיד."),
    name: "Jerry C. Meyer",
    roleEn: "President/COO",
    role: draft("נשיא ומנהל תפעול ראשי"),
    organization: "Aegis Living",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("התגובה של הקהל לא דמתה לשום מרצה שהיה לנו לפניו."),
    name: "Matt Perez",
    roleEn: "COO & Co-Founder",
    role: draft("מנהל תפעול ראשי ומייסד שותף"),
    organization: "Nearsoft",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("המשתתפים תיארו את ההרצאה של יוסי כאירוע משנה חיים."),
    name: "Peter Chenoweth",
    roleEn: "President",
    role: draft("נשיא"),
    organization: "CCIQ",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("הקהל שלנו נדהם מהסיפור שלך, והתמלא יראת כבוד מול כל מה שעברת ומה שהתגברת עליו. בהחלט השארת חותם."),
    name: "Dee Knopp",
    roleEn: "Executive Director",
    role: draft("מנהלת כללית"),
    organization: "Diversity Alliance for Science",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("תודה על דברי החוכמה, על טוב הלב ועל הענווה. הייתה להם השפעה עמוקה."),
    name: "Rastislav Geschwandtner",
    roleEn: "Founder",
    role: draft("מייסד"),
    organization: "TEDxBratislava",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("זו הייתה הרצאה מרגשת ונוגעת ללב, כנראה הטובה ביותר ששמעתי אי פעם. האורחים שלנו היו נרגשים, עצובים ומלאי השראה בעת ובעונה אחת."),
    name: "Francesco Prandoni",
    roleEn: "Event Producer",
    role: draft("מפיק אירועים"),
    organization: "DOC-Events",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("יוסי משאיר חותם בלב המשתתפים, חותם שלא יישכח גם בעוד שנים."),
    name: "Eugene De Villiers",
    roleEn: "Founder",
    role: draft("מייסד"),
    organization: "Extra Mile Company",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("יוסי גינסברג נמצא בלי ספק ברשימת חמשת המרצים הבלתי נשכחים שלי."),
    name: "Derek Sweeney",
    roleEn: "Director of Speaker Ideas",
    role: draft("מנהל רעיונות למרצים"),
    organization: "The Sweeney Agency",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("מרתק ומעורר השראה עצומה. יוסי מעביר מסרים שיכולים לשנות את דרך החשיבה של אדם, ולפעמים אפילו לשנות חיים."),
    name: "Marek Kriwald",
    roleEn: "Founder",
    role: draft("מייסד"),
    organization: "Parliament Speakers",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("יוסי הוא המרצה שמפיל את הקהל מהכיסא ומרים את האולם על הרגליים."),
    name: "Leanne Christie",
    roleEn: "CEO & Co-Founder",
    role: draft("מנכ\"לית ומייסדת שותפה"),
    organization: "ODE Management",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("האנרגיה המחשמלת שיוסי יוצר יוצאת דופן. הוא מדבר אל כל מי שעמד פעם על סף ויתור."),
    name: "Julie Masters",
    roleEn: "Co-Founder",
    role: draft("מייסדת שותפה"),
    organization: "ODE Management",
    consentOnRecord: true,
    translatedFrom: "en",
  },
  {
    quote: draft("ליוסי יש המתנה הנדירה מאוד של מספר סיפורים גדול. אני מצפה לעבוד איתו שוב."),
    name: "Wendy Hand",
    roleEn: "Managing Partner",
    role: draft("שותפה מנהלת"),
    organization: "Big Yellow Suitcase",
    consentOnRecord: true,
    translatedFrom: "en",
  },
];

/** The one endorsement featured on the home page. */
export const heFeaturedEndorsement: HeEndorsement = heEndorsements[0];

export const heEndorsementsPage = {
  metaTitle: draft("המלצות"),
  metaDescription: draft(
    "מה אמרו על הרצאות של יוסי גינסברג מנהלים ומארגני אירועים ב-American Express, Citibank, Microsoft, IBM ועוד.",
  ),
  title: draft("המלצות"),
  intro: draft("מה אמרו מי שהזמינו אותו, ומי שישבו באולם."),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  translatedNote: draft("תורגם מאנגלית"),
};
