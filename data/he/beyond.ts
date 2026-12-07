import { draft, ok } from "./site";

// Beyond the stage (/meever-labama). Source: app/(en)/yossi/page.tsx, plus the
// Chalalan and honours passages of app/(en)/story/page.tsx. Vocabulary from his
// own Hebrew bios (data/he/glossary.md). Left out on purpose, with reasons in
// the source map ("Hero pages, 2026-11-30"):
//  - "Ten years after the ordeal" and "four decades" (timing conflicts);
//  - "140 communities were inspired", "changed the lives of tens of thousands",
//    "the largest resort in the region", "still the biggest and most important
//    eco-lodge", "two of the most significant conservation achievements"
//    (claims of influence or rank that nothing on file checks);
//  - Chalalan's celebrity guests (brief);
//  - the Lino Cambi plot size (the two English pages disagree);
//  - the appointment document photo (it shows a third party's ID number).
// Photos were chosen by looking at them; none shows Yossi with hair.

export const heBeyond = {
  metaTitle: draft("מעבר לבמה"),
  metaDescription: draft(
    "מה שיוסי גינסברג עושה מחוץ לאולם: צ'אלאלאן ושבט האוצ'ופיאמונס, השגרירות, ההרצאה שהוא נותן לקהילה, הסדנאות והאמזונס.",
  ),
  hero: {
    eyebrow: draft("יוסי גינסברג"),
    title: draft("מעבר לבמה"),
    intro: draft(
      "הסיפור לא נגמר ב-1981. הקשר של יוסי עם האמזונס נמשך עד היום. הוא תורם, הוא בונה, הוא מוביל. זו התמונה המלאה.",
    ),
    imageAlt: draft("יוסי גינסברג חותר בסירת עץ צהובה על אגם שקט, ומאחוריו קיר ירוק וצפוף של יער גשם שמשתקף במים"),
  },
  chalalan: {
    eyebrow: draft("צ'אלאלאן, מאדידי"),
    title: draft("התמימות של מי שלא יודע מה בלתי אפשרי."),
    body: [
      draft("יוסי חזר למקום שכמעט לקח את חייו. הוא עלה במעלה הנהר לכפר של שבט האוצ'ופיאמונס, כדי להודות לבני השבט על שהצילו אותו."),
      draft(
        "כשהודה להם על שהצילו את חייו, הם ביקשו שיעזור להם להציל את שלהם. הכפר שלהם גסס. הצעירים עזבו ולא חזרו. החלום של בני השבט היה להקים כפר נופש למטיילים על אגם קטן ונסתר בשם צ'אלאלאן.",
      ),
      draft("לא היה כסף. המקום היה שש שעות שיט במעלה הנהר, עמוק בג'ונגל."),
    ] as string[],
    turn: draft("הוא לא יכול היה לסרב. אז הוא אמר כן."),
    built: [
      draft(
        "שלוש שנים חי שם כבן לשבט, ויחד הם בנו את צ'אלאלאן, כפר נופש אקולוגי, כנגד כל הסיכויים. הוא היה שותף גם להקמת הפארק הלאומי מאדידי, שהוכרז שטח מוגן.",
      ),
      draft("הכפר המרוחק קיבל מבנק הפיתוח הבין-אמריקאי מימון של 1.25 מיליון דולר."),
      draft("כפר הנופש שייך כולו לבני השבט מסן חוסה דה אוצ'ופיאמונס ומנוהל על ידם."),
    ] as string[],
    // One fact per line (owner's tone, 2026-11-30).
    facts: [
      draft("כ-40 מקומות עבודה בקהילה."),
      draft("שירותי בריאות ובתי ספר ל-750 איש."),
      draft("2002: המגזין National Geographic Traveler בחר בו כאחד מעשרים יעדי התיירות החשובים בעולם."),
      draft("2008: פרס Equator של UNDP."),
    ] as string[],
    now: draft("שלושים שנה אחר כך, צ'אלאלאן עדיין פועל. יוסי נושא בתואר דירקטור של צ'אלאלאן לכל החיים, והוא נוסע לשם בכל הזדמנות."),
    imageAlt: draft("יוסי גינסברג הולך יד ביד עם אישה מבוגרת בשמלה ובשכמייה מסורתיות ובכובע, בשטח פתוח וצחיח מתחת לשמיים כחולים"),
    linkLabel: draft("לאתר של צ'אלאלאן"),
    linkHref: "https://www.chalalan.com",
  },
  ambassador: {
    eyebrow: draft("שבט האוצ'ופיאמונס"),
    title: draft("שגריר השבט בעולם."),
    body: [
      draft("ב-2025 מינו אותו בני השבט, באופן רשמי, לשגריר שבט האוצ'ופיאמונס בעולם, הכרה בקשר של שנים רבות."),
      draft(
        "המינוי ניתן באספה הגדולה של השבט, ונחתם בידי נשיא הקהילה, המושל הטריטוריאלי וסגן ראש הרשות. לא תואר כבוד, אלא תפקיד.",
      ),
      draft(
        "בני האוצ'ופיאמונס הם עם ילידי באמזונס הבוליביאני, ושומרים על שטח עשיר במיוחד במגוון ביולוגי. יוסי עובד לצידם עשרות שנים.",
      ),
    ] as string[],
    imageAlt: draft("ריקוד מסורתי בבית קהילה מעץ, בלילה. צעירים בתלבושות מסורתיות ובכיסויי ראש מנוצות, ומאחוריהם בני הקהילה יושבים וצופים"),
  },
  // Reframed 2026-12-07 (owner): his work with communities, shown as it is. No offer of a free
  // talk with a booking: in Israel he is asked to volunteer all the time. Empty slots stay empty.
  give: {
    eyebrow: draft("עם הקהילה"),
    title: draft("נר דולק לא מאבד דבר כשהוא מדליק נר אחר."),
    body: [
      draft("רוב העבודה שלי נעשית בארגונים, והיא לוקחת אותי לכל העולם. יום אחד חשבתי: אם אני כבר כאן, למה שלא אתן עוד הרצאה אחת, לקהילה?"),
      draft("כך הגעתי לאולם הקולנוע של ארמוסיו שבמקסיקו, כשכל העיר הוזמנה. לבני נוער מרקע קשה באל סלבדור. לבית ספר בשווייץ."),
      "",
      "",
      "",
      draft("אני נותן, ובתמורה גם אני מקבל מתנה."),
    ] as string[],
    close: draft("למפגש כזה יש כוח לשנות חיים."),
    imageAlt: draft("מאות צעירים בחולצות לבנות מנופפים אל המצלמה באולם, ויוסי גינסברג עומד במרכז ביניהם"),
  },
  workshops: {
    eyebrow: draft("הסדנאות"),
    title: draft("עשרים שנה של עבודת עומק עם קבוצות."),
    body: [
      draft(
        "מאות אנשים, בקבוצות ארוכות, בריטריטים ובסדנאות מרוכזות. הצורות השתנו עם השנים. העיקרון לא השתנה: רק כשמשהו מתערער, שינוי נעשה אפשרי.",
      ),
      draft(
        "היום, העבודה הזו חיה בתוך יום הסדנה שיוסי מעצב לארגונים. אותה מלאכה, בהתאמה לארגון ולתוצאה שהוא מחפש. את שתי הטכניקות שלו, הפעלה מלאה של החושים ונשימת הנחש, הוא מעביר בעצמו. מנחים מהשורה הראשונה מובילים את שאר החלקים.",
      ),
      draft("יוסי עושה כל תרגול שהוא נותן. הוא חלק מהקבוצה, לא מחוצה לה."),
    ] as string[],
    imageAlt: draft("יוסי גינסברג יושב על כרית בצל עץ גדול ומדבר אל קבוצה שיושבת סביבו במעגל, על כריות ומזרנים"),
    workshopLabel: draft("יום הסדנה"),
    workshopHref: "/hartzaot",
    techniquesLabel: draft("שתי הטכניקות"),
    techniquesHref: "/shtei-hatechnikot",
  },
  amazon: {
    eyebrow: draft("האמזונס"),
    title: draft("לא מקום ששרד בו. מקום שהוא שייך אליו."),
    body: [
      draft(
        "רוב מי שעבר חוויה של כמעט מוות רוצה לשים מרחק בינו לבין מה שכמעט הרג אותו. יוסי חזר. ושוב. ושוב.",
      ),
      draft(
        "האמזונס הוא לא העבר שלו. הוא נקודת הייחוס שלו, הקהילה שלו, הפרויקט שהוא ממשיך בו. חוקי הג'ונגל לא נכתבו במשרד. הוא חי אותם לאורך עשורים, בג'ונגל, שבו הוא בבית.",
      ),
      draft(
        "הוא הדירקטור של צ'אלאלאן לכל החיים. הוא שגריר שבט האוצ'ופיאמונס בעולם. הוא ייסד את Guardians of the Madidi. והוא נוסע לשם בכל הזדמנות, בשביל הקהילה, וגם בשביל עצמו.",
      ),
    ] as string[],
    imageAlt: draft("אספה בבית הקהילה בסן חוסה דה אוצ'ופיאמונס, מבנה עץ עם קירות קלועים וגג קש. יוסי גינסברג יושב ליד שולחן ומקשיב, אחד מבני הקהילה עומד ומדבר, ושאר בני הכפר יושבים לאורך הקירות"),
    lawsLabel: ok("תשעת חוקי הג'ונגל"),
    lawsHref: "/hukei-hajungle",
  },
  linoCambi: {
    eyebrow: draft("Lino Cambi, דרום כרתים"),
    // No plot size: en/story says ten thousand square metres, en/yossi 15,000.
    body: draft(
      "Lino Cambi הוא החלום שיוסי חולק עם שותפו, פול טמפלר. יחד הם בונים בדרום כרתים, מול הים הלובי, מקום מבודד מספיק כדי להרגיש כמו עולם בפני עצמו, וקרוב מספיק למי שנקרא אליו.",
    ),
    // A real aerial photograph of the land and the sea (2022), not a render.
    imageAlt: draft("צילום מהאוויר של האדמה של Lino Cambi: גבעות חומות ומטעי זיתים יורדים אל הים הלובי הכחול, ובאופק שני איים קטנים מתחת לשמיים של שעת ערב"),
    linkLabel: draft("לאתר של Lino Cambi"),
    linkHref: "https://linocambi.com",
  },
  cta: {
    body: draft("להזמנת יוסי להרצאה, ליום סדנה, או לשיחה על מה שאפשר לעשות יחד."),
    book: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  },
};
