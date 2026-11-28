import { draft } from "./site";
import { heKeynoteNames } from "./keynotes";

export type HeFaqItem = { q: string; a: string };

// From app/(en)/faq/page.tsx and app/(en)/keynotes/page.tsx, adjusted only as
// the brief allows: the talk is in Hebrew in Israel, booking goes through the
// Hebrew booking page, nothing about fees, currency or where he lives. The
// English FAQ says nothing about technical needs or travel to Israel, so
// neither is answered here. Source map: docs/plans/2026-11-24-hebrew-content-sources.md
export const heFaq: HeFaqItem[] = [
  {
    q: draft("על מה יוסי מרצה?"),
    a: draft(
      "על מנהיגות כשאין ודאות, על חוסן, על הישרדות, על התמודדות עם מצבי לחץ ומשברים ועל הפוטנציאל האנושי. ההרצאות בנויות מסיפורי הרפתקאות אישיים, מהג'ונגל ומהעשורים שאחריו, המלווים במסרים מעשיים. יש שלוש הרצאות, והפירוט בעמוד ההרצאות.",
    ),
  },
  {
    q: draft("באיזו שפה ההרצאה?"),
    a: draft("בישראל, בעברית. יוסי מרצה גם באנגלית."),
  },
  {
    q: draft("כמה זמן נמשכת הרצאה?"),
    a: draft(
      "הרצאה רגילה נמשכת 60 דקות. אפשר גם הרצאה ואחריה שיחה מונחית של 20 עד 30 דקות, ולארגונים שרוצים חוויה עמוקה יותר יש יום סדנה מלא.",
    ),
  },
  {
    q: draft("אפשר להתאים את ההרצאה לאירוע שלנו?"),
    a: draft(
      "כן. כל הזמנה מתחילה בתדריך לפני האירוע, וההרצאה נבנית סביב הקהל שלכם, נושא האירוע והתוצאה שאתם רוצים. אין שתי הרצאות זהות.",
    ),
  },
  {
    q: draft("ההרצאה רק פרונטלית?"),
    a: draft("לא. יוסי מרצה באולם, מרחוק, ובשילוב של השניים. כל פורמט מותאם לקהל ולמטרה, ולא מדובר בהרצאה מוקלטת."),
  },
  {
    q: draft("לאיזה גודל קהל?"),
    a: draft(
      "ממפגשי הנהלה קטנים ועד במות ראשיות מול אלפי אנשים, כולל הבמה הראשית של כנס MDRT ב-2025.",
    ),
  },
  {
    q: draft("מה זה יום הסדנה?"),
    a: draft(
      `יום שלם שיוסי מעצב ומוביל סביב התוצאה שהארגון מחפש, במשרדים או מחוץ להם. האורך, המקום והמבנה נקבעים יחד אחרי תדריך מעמיק. יוסי מוביל את כל היום ומעביר בעצמו את שתי הטכניקות שהוא מלמד רק בסדנה ובהרצאה '${heKeynoteNames.realVsImaginary}'. לחלקים שמתאימים לכך הוא מצרף מנחים מהשורה הראשונה.`,
    ),
  },
  {
    q: draft("איך מזמינים?"),
    // Changed 2026-11-28 (two agents, owner's instruction).
    // Reworded the same day (owner: "Only through one of these two bureaus.";
    // his wording: "דרך", without "רק").
    a: draft("את ההרצאות של יוסי בישראל מזמינים דרך אחת משתי סוכנויות מרצים: אפשר לפנות ישירות לזו שאתם מעדיפים, בטלפון, באימייל או בוואטסאפ, או למלא את טופס ההזמנה באתר ולבחור בו את הסוכנות. הפרטים של שתיהן נמצאים בעמוד ההזמנה."),
  },
  // Added 2026-11-28 (benchmark item 4). From en/faq/page.tsx:23 and the English
  // booking form's fields. No price and no reply time (the English site gives
  // both 24 and 48 hours).
  {
    q: draft("איך נקבע המחיר?"),
    a: draft(
      "המחיר משתנה לפי סוג האירוע, המיקום והפורמט: באולם, מרחוק או בשילוב של השניים. כל הצעת מחיר נבנית לאירוע עצמו. כדי לקבל הצעת מחיר, כתבו לנו בטופס ההזמנה מה סוג האירוע, מה התאריך, כמה משתתפים צפויים, איפה הוא מתקיים ובאיזה פורמט.",
    ),
  },
];

export const heFaqPage = {
  metaTitle: draft("שאלות ותשובות"),
  metaDescription: draft("שפה, אורך, פורמטים והתאמה לאירוע: מה שמארגנים שואלים לפני שמזמינים הרצאה של יוסי גינסברג."),
  title: draft("שאלות ותשובות"),
  intro: draft("מה שמארגנים שואלים לפני שמזמינים הרצאה."),
  // Cleared 2026-11-24: an empty list now renders nothing.
  empty: "",
  bookCta: draft("לא מצאתם תשובה? הזמנת הרצאה"),
};
