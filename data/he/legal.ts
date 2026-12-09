import { draft } from "./site";

// DRAFT SHELLS for the accessibility statement (/negishut) and the privacy
// notice (/pratiyut).
//
// COUNSEL MUST CONFIRM THE WORDING OF BOTH PAGES BEFORE LAUNCH. Nothing here
// is legal advice or an approved text. Every line is wrapped in draft(): the
// launch gate counts each one, and the layout's draft banner marks the page.
//
// Only facts the code demonstrably shows are stated (booking form fields, who
// receives the enquiry, session storage of the agencies' display order and
// of link parameters, optional Plausible statistics, no advertising pixels). Facts the
// code cannot know (named contact person, conformance level, audit date,
// controller details, retention, processors) are NOT written: each is a
// `missing` entry, rendered as a plain list under "details still to be
// completed", naming what counsel/Yossi must supply.

export const heLegal = {
  accessibility: {
    metaTitle: draft("הצהרת נגישות"),
    metaDescription: draft("הצהרת הנגישות של האתר."),
    title: draft("הצהרת נגישות"),
    intro: draft("האתר נבנה מתוך מחשבה על נגישות, כדי שאפשר יהיה להשתמש בו בקלות."),
    measuresTitle: draft("מה עשינו"),
    measures: [
      draft("אפשר לנווט באתר ולמלא את טופס ההזמנה באמצעות המקלדת בלבד."),
      draft("כל רכיב שאפשר ללחוץ עליו מקבל סימון מיקוד ברור כשעוברים אליו."),
      draft("בראש כל עמוד יש קישור לדילוג ישיר לתוכן."),
      draft("לכל שדה בטופס יש תווית. שגיאות מוצמדות לשדה שלהן, ומעל הטופס מוכרזת שורה אחת שמסכמת כמה שדות צריך לתקן."),
      draft("לתמונות יש טקסט חלופי."),
      draft("האתר בנוי מימין לשמאל, וכותרות ואזורי העמוד מסומנים."),
    ] as string[],
    missingTitle: draft("פרטים שעוד יושלמו"),
    missing: [
      draft("איש הקשר לענייני נגישות, ואיך אפשר לפנות אליו"),
      draft("רמת ההתאמה לתקן, ותאריך הבדיקה האחרונה"),
    ] as string[],
  },
  privacy: {
    metaTitle: draft("מדיניות פרטיות"),
    metaDescription: draft("מדיניות הפרטיות של האתר."),
    title: draft("מדיניות פרטיות"),
    intro: draft("כאן מוסבר איזה מידע האתר אוסף ולמה."),
    formTitle: draft("טופס ההזמנה"),
    form: [
      draft("בטופס ההזמנה אתם מוסרים שם, ארגון, טלפון ואימייל. אפשר גם למסור את פרטי האירוע והודעה."),
      draft("המידע משמש כדי לענות לפנייה שלכם."),
      // Changed 2026-11-28: the visitor now chooses the agency in the form.
      // DEPENDS ON AGENT_CONTACTS_CONFIRMED (data/he/agents.ts): while it is
      // false, enquiries go to the owner alone (lib/contact.ts recipientsFor),
      // so this line is true only at launch. The launch gate reports it.
      draft("הפנייה נשלחת באימייל ליוסי גינסברג ולסוכנות שבחרתם בטופס."),
      draft("האימייל נשלח באמצעות השירות Resend."),
      // Blanked 2026-12-10 (owner): the Hebrew form no longer sends where the visitor came from.
      draft(""),
    ] as string[],
    visitTitle: draft("הביקור באתר"),
    visit: [
      draft("האתר לא מפעיל פיקסלים פרסומיים."),
      // Changed 2026-11-28 (owner: no link tags). Was about an agency tag from
      // the link; the site no longer reads or stores one. Only the display order
      // of the two agencies is kept for the visit (lib/he/agentOrder.ts).
      draft("כדי להציג את שתי הסוכנויות בסדר הוגן, הסדר נקבע באקראי ונשמר בדפדפן למשך הביקור בלבד (אחסון הפעלה)."),
      draft("בעמודים עם סרטונים מוטמע נגן של YouTube. טעינה או הפעלה של סרטון מחברת את הדפדפן שלכם אל YouTube (Google)."),
    ] as string[],
    // Changed 2026-12-10 (owner: turn it on and say so plainly). Counting starts at launch (app/(he)/he/layout.tsx).
    statsLine: draft("האתר סופר ביקורים, בלי עוגיות ובלי לזהות את המבקרים. הספירה נעשית בשירות של Vercel, החברה שמאחסנת את האתר."),
    missingTitle: draft("פרטים שעוד יושלמו"),
    missing: [
      draft("מי הגוף האחראי על המידע, ואיך יוצרים איתו קשר"),
      draft("כמה זמן נשמרות פניות"),
      draft("אילו ספקי שירות מעבדים את המידע"),
      draft("רשימת הגורמים החיצוניים שמקבלים מידע (ספק שליחת האימייל, מארח הסרטונים, וספק הסטטיסטיקה אם יופעל), והבסיס החוקי לכך"),
      draft("הזכויות של המשתמשים וכיצד לממש אותן"),
    ] as string[],
  },
};
