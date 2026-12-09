import { draft } from "./site";

// The accessibility statement (/negishut) and the privacy notice (/pratiyut).
//
// Written 2026-12-10 from facts, at the owner's instruction ("can't we just answer all the right
// answers"): what the code does, what the chat server does (read from ~/yossi-ai), an automated
// accessibility check of all 13 Hebrew pages run that day, and three choices he made (he is the
// responsible party; requests go to the booking address; enquiries are kept two years).
// Nothing here was written or reviewed by a lawyer, and nothing claims a legal status the site
// does not have. Every line is draft() until he approves it on the page.
//
// These pages make promises he has to keep: enquiries deleted after two years, requests answered
// within 30 days. If a provider changes (email, hosting, chat, voice), change the page with it.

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
    // Blanked 2026-12-10: answered in the sections below.
    missing: [draft(""), draft("")] as string[],
    standardTitle: draft("לפי מה נבנה ואיך נבדק"),
    standard: [
      draft("האתר נבנה לפי ההנחיות הבינלאומיות לנגישות אתרים, WCAG 2.1 ברמה AA."),
      draft("בדצמבר 2026 נבדקו כל עמודי האתר בכלי בדיקה אוטומטי, ולא נמצאו בהם ליקויים."),
      draft("בדיקה אוטומטית לא מגלה הכול. אם משהו לא עובד לכם, נשמח לדעת ולתקן."),
    ] as string[],
    limitsTitle: draft("מה עוד לא נגיש"),
    limits: [
      draft("לסרטונים באתר אין עדיין כתוביות. חלקם באנגלית."),
      draft("הקראת התשובות בקול והשאלה במיקרופון בשיחה עם Yossi.ai הן תוספת. אפשר לנהל את כל השיחה בכתב."),
    ] as string[],
    contactTitle: draft("נתקלתם בקושי"),
    contact: draft("כתבו ליוסי גינסברג ונטפל בזה:"),
    updated: draft("עודכן בדצמבר 2026."),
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
      draft("אתם מוסרים את הפרטים מרצונכם, ואין חובה חוקית למסור אותם. בלי פרטי קשר לא נוכל לענות לכם."),
      // Owner's choice, 2026-12-10: two years.
      draft("פניות נשמרות שנתיים ואז נמחקות. אפשר לבקש מחיקה מוקדמת יותר."),
    ] as string[],
    // The chat with Yossi.ai. Facts from app/api/he-chat, app/api/he-speak, components/he/HeChat.tsx
    // and the chat server's code (~/yossi-ai): no database, the first 80 characters of a question
    // go to a technical log, full text goes to Anthropic and OpenAI.
    chatTitle: draft("השיחה עם Yossi.ai"),
    chat: [
      draft("Yossi.ai היא בינה מלאכותית, לא יוסי עצמו. היא יכולה לטעות."),
      draft("מה שאתם כותבים נשלח לשרת של Yossi.ai, ומשם לחברות Anthropic ו-OpenAI, שמנסחות את התשובה."),
      draft("השיחה לא נשמרת באתר, והיא נעלמת כשסוגרים את העמוד. השרת רושם ביומן טכני את תחילת כל שאלה, כדי לאתר תקלות."),
      draft("כשאתם מבקשים לשמוע תשובה, הטקסט שלה נשלח לחברת ElevenLabs, שמפיקה את הקול. הקול הוא העתק ממוחשב של הקול של יוסי, שנוצר בהסכמתו."),
      draft("כשאתם שואלים בקול, הדפדפן שלכם הופך את הדיבור לטקסט. בדפדפנים Chrome ו-Safari ההקלטה נשלחת לשם כך אל Google או אל Apple. האתר מקבל רק את הטקסט."),
      draft("אל תכתבו בשיחה מידע אישי רגיש."),
    ] as string[],
    visitTitle: draft("הביקור באתר"),
    visit: [
      draft("האתר לא מפעיל פיקסלים פרסומיים."),
      // Changed 2026-11-28 (owner: no link tags). Was about an agency tag from
      // the link; the site no longer reads or stores one. Only the display order
      // of the two agencies is kept for the visit (lib/he/agentOrder.ts).
      draft("כדי להציג את שתי הסוכנויות בסדר הוגן, הסדר נקבע באקראי ונשמר בדפדפן למשך הביקור בלבד (אחסון הפעלה)."),
      draft("בעמודים עם סרטונים מוטמע נגן של YouTube. טעינה או הפעלה של סרטון מחברת את הדפדפן שלכם אל YouTube (Google)."),
      draft("האתר עצמו לא שומר עוגיות בדפדפן שלכם."),
      draft("כמו בכל אתר, השרת שמגיש את העמודים מקבל את כתובת ה-IP שלכם כדי להציג אותם."),
    ] as string[],
    // Changed 2026-12-10 (owner: turn it on and say so plainly). Counting starts at launch (app/(he)/he/layout.tsx).
    statsLine: draft("האתר סופר ביקורים, בלי עוגיות ובלי לזהות את המבקרים. הספירה נעשית בשירות של Vercel, החברה שמאחסנת את האתר."),
    missingTitle: draft("פרטים שעוד יושלמו"),
    // Blanked 2026-12-10: answered in the sections below.
    missing: [draft(""), draft(""), draft(""), draft(""), draft("")] as string[],
    providersTitle: draft("מי עוד מקבל מידע"),
    providersIntro: draft("כדי שהאתר יעבוד אנחנו נעזרים בחברות האלה. כל אחת מקבלת רק את מה שנחוץ לתפקיד שלה:"),
    providers: [
      draft("Vercel: אחסון האתר וספירת הביקורים."),
      draft("Resend: שליחת האימייל מטופס ההזמנה."),
      draft("Railway: אחסון השרת של Yossi.ai."),
      draft("Anthropic ו-OpenAI: ניסוח התשובות בשיחה. Qdrant: מאגר הידע של השיחה, שמקבל ייצוג מספרי של השאלה ולא את הטקסט שלה."),
      draft("ElevenLabs: הקראת התשובות בקול."),
      draft("YouTube (Google): הצגת הסרטונים."),
    ] as string[],
    providersNote: draft("רוב החברות האלה פועלות מחוץ לישראל. אנחנו לא מוכרים מידע ולא מעבירים אותו לאף גורם אחר."),
    whoTitle: draft("מי אחראי למידע, ומה הזכויות שלכם"),
    who: [
      draft("יוסי גינסברג אחראי למידע שנמסר באתר."),
      draft("אפשר לבקש לראות את המידע שמסרתם, לתקן אותו או למחוק אותו. נענה בתוך 30 יום."),
    ] as string[],
    contact: draft("לכל שאלה או בקשה כתבו אל:"),
    updated: draft("עודכן בדצמבר 2026."),
  },
};
