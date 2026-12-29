import { ok } from "./site";

// The accessibility statement (/negishut) and the privacy notice (/pratiyut).
//
// Written 2026-12-10 from facts, at the owner's instruction ("can't we just answer all the right
// answers"): what the code does, what the chat server does (read from ~/yossi-ai), an automated
// accessibility check of all 13 Hebrew pages run that day, and three choices he made (he is the
// responsible party; requests go to the booking address; enquiries are kept two years).
// Nothing here was written or reviewed by a lawyer, and nothing claims a legal status the site
// does not have. Every line is ok() until he approves it on the page.
//
// These pages make promises he has to keep: enquiries deleted after two years, requests answered
// within 30 days. If a provider changes (email, hosting, chat, voice), change the page with it.

export const heLegal = {
  accessibility: {
    metaTitle: ok("הצהרת נגישות"),
    metaDescription: ok("הצהרת הנגישות של האתר."),
    title: ok("הצהרת נגישות"),
    intro: ok("האתר נבנה מתוך מחשבה על נגישות, כדי שאפשר יהיה להשתמש בו בקלות."),
    measuresTitle: ok("מה עשינו"),
    measures: [
      ok("אפשר לנווט באתר ולמלא את טופס ההזמנה באמצעות המקלדת בלבד."),
      ok("כל רכיב שאפשר ללחוץ עליו מקבל סימון מיקוד ברור כשעוברים אליו."),
      ok("בראש כל עמוד יש קישור לדילוג ישיר לתוכן."),
      ok("לכל שדה בטופס יש תווית. שגיאות מוצמדות לשדה שלהן, ומעל הטופס מוכרזת שורה אחת שמסכמת כמה שדות צריך לתקן."),
      ok("לתמונות יש טקסט חלופי."),
      ok("האתר בנוי מימין לשמאל, וכותרות ואזורי העמוד מסומנים."),
    ] as string[],
    missingTitle: ok("פרטים שעוד יושלמו"),
    // Blanked 2026-12-10: answered in the sections below.
    missing: [ok(""), ok("")] as string[],
    standardTitle: ok("לפי מה נבנה ואיך נבדק"),
    standard: [
      ok("האתר נבנה לפי ההנחיות הבינלאומיות לנגישות אתרים, WCAG 2.1 ברמה AA."),
      ok("בדצמבר 2026 נבדקו כל עמודי האתר בכלי בדיקה אוטומטי, ולא נמצאו בהם ליקויים."),
      ok("בדיקה אוטומטית לא מגלה הכול. אם משהו לא עובד לכם, נשמח לדעת ולתקן."),
    ] as string[],
    limitsTitle: ok("מה עוד לא נגיש"),
    limits: [
      ok("לסרטונים באתר אין עדיין כתוביות. חלקם באנגלית."),
      ok("הקראת התשובות בקול והשאלה במיקרופון בשיחה עם Yossi.ai הן תוספת. אפשר לנהל את כל השיחה בכתב."),
    ] as string[],
    contactTitle: ok("נתקלתם בקושי"),
    contact: ok("כתבו ליוסי גינסברג ונטפל בזה:"),
    updated: ok("עודכן בדצמבר 2026."),
  },
  privacy: {
    metaTitle: ok("מדיניות פרטיות"),
    metaDescription: ok("מדיניות הפרטיות של האתר."),
    title: ok("מדיניות פרטיות"),
    intro: ok("כאן מוסבר איזה מידע האתר אוסף ולמה."),
    formTitle: ok("טופס ההזמנה"),
    form: [
      ok("בטופס ההזמנה אתם מוסרים שם, ארגון, טלפון ואימייל. אפשר גם למסור את פרטי האירוע והודעה."),
      ok("המידע משמש כדי לענות לפנייה שלכם."),
      // Changed 2026-11-28: the visitor now chooses the agency in the form.
      // DEPENDS ON AGENT_CONTACTS_CONFIRMED (data/he/agents.ts): while it is
      // false, enquiries go to the owner alone (lib/contact.ts recipientsFor),
      // so this line is true only at launch. The launch gate reports it.
      ok("הפנייה נשלחת באימייל ליוסי גינסברג ולסוכנות שבחרתם בטופס."),
      ok("האימייל נשלח באמצעות השירות Resend."),
      // Blanked 2026-12-10 (owner): the Hebrew form no longer sends where the visitor came from.
      ok(""),
      ok("אתם מוסרים את הפרטים מרצונכם, ואין חובה חוקית למסור אותם. בלי פרטי קשר לא נוכל לענות לכם."),
      // Owner's choice, 2026-12-10: two years.
      ok("פניות נשמרות שנתיים ואז נמחקות. אפשר לבקש מחיקה מוקדמת יותר."),
    ] as string[],
    // The chat with Yossi.ai. Facts from app/api/he-chat, app/api/he-speak, components/he/HeChat.tsx
    // and the chat server's code (~/yossi-ai): no database, the first 80 characters of a question
    // go to a technical log, full text goes to Anthropic and OpenAI.
    chatTitle: ok("השיחה עם Yossi.ai"),
    chat: [
      ok("Yossi.ai היא בינה מלאכותית, לא יוסי עצמו. היא יכולה לטעות."),
      ok("מה שאתם כותבים נשלח לשרת של Yossi.ai, ומשם לחברות Anthropic ו-OpenAI, שמנסחות את התשובה."),
      ok("השיחה לא נשמרת באתר, והיא נעלמת כשסוגרים את העמוד. השרת רושם ביומן טכני את תחילת כל שאלה, כדי לאתר תקלות."),
      ok("כשאתם מבקשים לשמוע תשובה, הטקסט שלה נשלח לחברת ElevenLabs, שמפיקה את הקול. הקול הוא העתק ממוחשב של הקול של יוסי, שנוצר בהסכמתו."),
      ok("כשאתם שואלים בקול, הדפדפן שלכם הופך את הדיבור לטקסט. בדפדפנים Chrome ו-Safari ההקלטה נשלחת לשם כך אל Google או אל Apple. האתר מקבל רק את הטקסט."),
      ok("אל תכתבו בשיחה מידע אישי רגיש."),
    ] as string[],
    visitTitle: ok("הביקור באתר"),
    visit: [
      ok("האתר לא מפעיל פיקסלים פרסומיים."),
      // Changed 2026-11-28 (owner: no link tags). Was about an agency tag from
      // the link; the site no longer reads or stores one. Only the display order
      // of the two agencies is kept for the visit (lib/he/agentOrder.ts).
      ok("כדי להציג את שתי הסוכנויות בסדר הוגן, הסדר נקבע באקראי ונשמר בדפדפן למשך הביקור בלבד (אחסון הפעלה)."),
      ok("בעמודים עם סרטונים מוטמע נגן של YouTube. טעינה או הפעלה של סרטון מחברת את הדפדפן שלכם אל YouTube (Google)."),
      ok("האתר עצמו לא שומר עוגיות בדפדפן שלכם."),
      ok("כמו בכל אתר, השרת שמגיש את העמודים מקבל את כתובת ה-IP שלכם כדי להציג אותם."),
    ] as string[],
    // Changed 2026-12-10 (owner: turn it on and say so plainly). Counting starts at launch (app/(he)/he/layout.tsx).
    statsLine: ok("האתר סופר ביקורים, בלי עוגיות ובלי לזהות את המבקרים. הספירה נעשית בשירות של Vercel, החברה שמאחסנת את האתר."),
    missingTitle: ok("פרטים שעוד יושלמו"),
    // Blanked 2026-12-10: answered in the sections below.
    missing: [ok(""), ok(""), ok(""), ok(""), ok("")] as string[],
    providersTitle: ok("מי עוד מקבל מידע"),
    providersIntro: ok("כדי שהאתר יעבוד אנחנו נעזרים בחברות האלה. כל אחת מקבלת רק את מה שנחוץ לתפקיד שלה:"),
    providers: [
      ok("Vercel: אחסון האתר וספירת הביקורים."),
      ok("Resend: שליחת האימייל מטופס ההזמנה."),
      ok("Railway: אחסון השרת של Yossi.ai."),
      ok("Anthropic ו-OpenAI: ניסוח התשובות בשיחה. Qdrant: מאגר הידע של השיחה, שמקבל ייצוג מספרי של השאלה ולא את הטקסט שלה."),
      ok("ElevenLabs: הקראת התשובות בקול."),
      ok("YouTube (Google): הצגת הסרטונים."),
    ] as string[],
    providersNote: ok("רוב החברות האלה פועלות מחוץ לישראל. אנחנו לא מוכרים מידע ולא מעבירים אותו לאף גורם אחר."),
    whoTitle: ok("מי אחראי למידע, ומה הזכויות שלכם"),
    who: [
      ok("יוסי גינסברג אחראי למידע שנמסר באתר."),
      ok("אפשר לבקש לראות את המידע שמסרתם, לתקן אותו או למחוק אותו. נענה בתוך 30 יום."),
    ] as string[],
    contact: ok("לכל שאלה או בקשה כתבו אל:"),
    updated: ok("עודכן בדצמבר 2026."),
  },
};
