import { draft, ok } from "./site";

// Story page: the book in a paragraph, then the years since. Every fact traces
// to app/(en)/story/page.tsx or app/(en)/yossi/page.tsx; the source map is
// docs/plans/2026-11-24-hebrew-content-sources.md. Vocabulary and some phrasing
// follow Yossi's own Hebrew bios (2018-2023, see data/he/glossary.md). Claims for
// Yossi to confirm, facts taken only from his Hebrew texts, and the one film
// sentence (a proposal he may strike) are listed in the source map; until
// 2026-11-24 they carried a visible stamp, ph().
export const heStory = {
  metaTitle: draft("הסיפור"),
  metaDescription: draft(
    "מה שבא אחרי הספר \"בחזרה מטואיצ'י\": הבמות, צ'אלאלאן באמזונס הבוליביאני, ומיזמים שלא שינו את העולם.",
  ),
  title: draft("הסיפור אחרי הספר"),
  book: {
    title: draft("הספר"),
    body: draft(
      "את הסיפור כתב בספר \"בחזרה מטואיצ'י\", שיצא בעברית ב-1985. בישראל קיבל הספר מעמד של ספר קאלט, ודור שלם גדל עליו. הוא תורגם לעשרים שפות. את החלק הזה אתם מכירים. העמוד הזה ממשיך מהמקום שבו הספר נגמר.",
    ),
    // The film is in, by Yossi's decision (2026-11-29): he asked for the Jungle
    // film poster as the big image at the top of this page.
    film: draft("ב-2017 הספר הפך לסרט הוליוודי, Jungle, בכיכובו של דניאל רדקליף."),
    // The image is the film poster, public/images/books/jungle-book-usa.jpg (the
    // one he chose: "the left one"). It replaces the 1981 rescue photo, which he
    // removed the same day ("my image is miserable literally and 40 something
    // years later not that relevant"). Do not bring the 1981 photo back.
    imageAlt: draft("כרזת הסרט Jungle: דניאל רדקליף, מזוקן ובחולצה משובצת, עומד בג'ונגל ומביט למעלה"),
    imageCaption: draft("כרזת הסרט Jungle, 2017"),
  },
  // Added 2026-11-30 (owner: "a hero's journey led by a hero"). The journey,
  // told without naming its stages: the call (1981), the ordeal (twenty days),
  // the turn (his own line, HE4 2019), then the return (chalalan) and the gift
  // (stage). Facts: en/story/page.tsx:108-160; owner-confirmed figures
  // 2026-11-30 (twenty days, four men in all); "טיול שאחרי הצבא" is HE5 (2020).
  journey: {
    callTitle: draft("1981"),
    call: ok("בן 21 מיד אחרי השירות בחיל הים, הוא יצא חמוש בחלום שליווה אותו על חייו בהשפעת הספר ׳פרפר׳, להגיע לעמקי האמזונאס, לחשוף שבט שטרם פגש בתרבות ולמצוא אוצר. בבוליביה הוא פגש את קרל האוסטרי שסיפר לו על ׳המדידי׳ שטח שטרם מופה, שבט שנחבא שם ועל הזהב הרב שמחכה שם. שני חברים הצטרפו ליוסי למסע שהפך לאגדה."),
    ordealTitle: draft("עשרים יום לבד"),
    ordeal: ok("אחרי שלושה שבועות של תלאות הקבוצה התפרקה. שניים שניסו לחזור לתרבות, נעלמו ולעולם לא נמצאו. יוסי וקווין בנו רפסודה אך הנהר הפראי ניפץ אותה על סלע. יוסי נסחף דרך אשדות ומפלים ולבסוף כשניפלט מצא עצמו לבד ללא כל ציוד עמוק בלב הג׳ונגל האמזוני, בעיבה של עונת גשמים קשה במיוחד. הוא נלחם בחיות טרף ובחרקים, ברעב שהותיר אותו עור ועצמות, גשם בלתי פוסק, ולילות ללא מחסה או אש. הוא גלה כוחות על בעצמו וחווה ניסים, והוא לא הפסיק ללכת."),
    rescue: draft(
      "אחרי עשרים יום מצא אותו קווין גייל, שסירב להפסיק לחפש, ואיתו ציידים מבני שבט האוצ'ופיאמונס.",
    ),
    // His own words (HE4 2019), left out until now (source map, "not used" #37).
    turn: draft(
      "רוב האנשים היו רואים במסע כזה אירוע טראומטי. יוסי הבין שהמסע הזה הוא רק ההקדמה לשליחות שלו.",
    ),
  },
  stage: {
    title: draft("הבמה"),
    body: draft(
      "רוב העבודה של יוסי היא בארגונים. הוא מרצה בכנסים, בימי הנהלה ובאירועי חברה, בעברית ובאנגלית. יוסי הוא מספר סיפורים: הוא מגולל סיפורי הרפתקאות אישיים המלווים במסרים, ולוקח את הקהל לא רק אל עמקי האמזונס אלא גם אל נבכי הנשמה. כל הרצאה נבנית מחדש לקהל, לנושא האירוע ולמה שהארגון רוצה שיקרה בו.",
    ),
    scale: draft(
      "הוא מדבר מול אולמות של 10,000 איש, ומול חדר ישיבות של שנים עשר איש. ב-2025 עלה לבמה הראשית של כנס MDRT במיאמי ביץ', מול 6,000 משתתפים.",
    ),
    // Owner-confirmed figures, 2026-11-30: 25 years on stage, more than 30 countries.
    years: draft("25 שנה הוא עומד על במות, בארץ וביותר מ-30 מדינות."),
    // His own words (HE2 2018), left out until now (source map, "not used" #21).
    heart: draft("יוסי מדבר מהלב, ודברים שיוצאים מהלב נכנסים ללב."),
    // en/story/page.tsx: "Clinton · Branson · Taleb, Same programmes".
    programmes: draft("באותן תוכניות שבהן הרצה הופיעו גם ביל קלינטון, ראניה מלכת ירדן, ריצ'רד ברנסון ונסים טאלב."),
    workshop: draft(
      "לארגונים שרוצים יותר מהרצאה, הוא מעצב ומוביל גם יום סדנה מלא. האורך, המקום והמבנה נקבעים יחד עם הארגון, אחרי תדריך מעמיק.",
    ),
    giveTitle: draft("הרצאה אחת, ועוד אחת לקהילה"),
    give: draft(
      "ארגון שמזמין את יוסי מוזמן גם לתרום הרצאה נוספת שלו לכל מטרה קהילתית שיבחר. זה יכול להיות אולם הקולנוע של ארמוסיו שבמקסיקו, כשכל העיר מוזמנת, יוזמה לבני נוער באל סלבדור, בית ספר בשווייץ או בית אבות בתל אביב.",
    ),
    imageAlt: draft("אולם ענק וחשוך מלא קהל. יוסי גינסברג עומד במרכז במה רחבה מתחת למסך גדול, ודמותו מוקרנת גם על שני מסכי צד"),
    // Cleared 2026-11-24: the caption belonged to an old photo (on-stage.jpg) that
    // Yossi had replaced. No verified caption exists for the new photo.
    imageCaption: "",
    // Israeli organisations he has spoken for, as a document in his files states
    // them (census 2026-11-23, opened or OCR-read). Not yet confirmed by Yossi.
    // The page shows this list above the community-talk offer.
    // Removed from the page 2026-11-28 on Yossi's instruction: "the list is very
    // weak - omit it all together". Keys stay for the copy deck; all values blank.
    israelTitle: "",
    // Rows marked [email] come from his email, event confirmed by later
    // correspondence; the Calcalist row from the public YouTube title of the talk.
    // One shape per row: name, kind of event, year (name and kind when the year
    // is unknown). Rows set to "" are held back until Yossi confirms (review
    // ruling 2026-11-24; reasons in the source map); the page renders nothing for
    // them. Never delete or reorder a row: the copy deck maps rows by index.
    israel: [
      "",
      "",
      "", // [2] held back
      "", // [3] held back
      "", // [email]
      "", // [5] held back
      "",
      "", // [7] held back
      "", // [8] held back
      "",
    ] as string[],
    // Held back until Yossi confirms (review ruling 2026-11-24); renders nothing.
    shalva: "",
  },
  chalalan: {
    name: draft("צ'אלאלאן"),
    body: draft(
      "יוסי חזר לאמזונס, לכפר של שבט האוצ'ופיאמונס, כדי להודות לבני השבט על שהצילו את חייו. הם ביקשו שיעזור להם להציל את שלהם. הכפר שלהם גסס, הצעירים עזבו ולא חזרו, והחלום של בני השבט היה להקים כפר נופש למטיילים על אגם קטן ונסתר בשם צ'אלאלאן. לא היה כסף, והמקום היה שש שעות שיט במעלה הנהר. הוא לא יכול היה לסרב.",
    ),
    built: draft(
      "שלוש שנים חי שם כבן לשבט, ויחד הם בנו את צ'אלאלאן, כפר נופש אקולוגי. הוא היה שותף גם להקמת הפארק הלאומי מאדידי. כפר הנופש שייך כולו לבני השבט ומנוהל על ידם. יוסי נושא בתואר דירקטור של צ'אלאלאן לכל החיים.",
    ),
    recognition: draft(
      "ב-2002 בחר המגזין National Geographic Traveler בצ'אלאלאן כאחד מעשרים יעדי התיירות החשובים בעולם. ב-2008 קיבל המקום את פרס Equator של UNDP.",
    ),
    ambassador: draft("ב-2025 מינו אותו בני השבט, באופן רשמי, לשגריר שבט האוצ'ופיאמונס בעולם."),
    imageAlt: draft("אגם שקט מוקף יער גשם. השמיים והעננים משתקפים במים"),
    // Added 2026-11-30: the full telling is on the new page.
    more: draft("הסיפור המלא של צ'אלאלאן, השגרירות וההרצאה לקהילה"),
    moreHref: "/meever-labama",
  },
  ventures: {
    title: draft("מיזמים"),
    siliconValley: draft(
      "בין 2013 ל-2017 היה יוסי בסיליקון ואלי והקים שתי חברות, Blinq ו-Headbox, סביב בינה מלאכותית וזהות דיגיטלית. הוא לא היה יזם טכנולוגי רגיל: אדם סקרן שפשוט הגיע, מוקף באנשים מנוסים ממנו בהרבה.",
    ),
    honest: draft(
      "המיזמים האלה לא שינו את העולם. נשארו לו מהם חבלות, שמוכיחות שניסה. ולכן, כשהוא מדבר על אומץ בעולם חדש, יש לזה משקל.",
    ),
    cita: draft(
      "במשך שש שנים כיהן כסגן נשיא של CITA, מרכז למחקר ולטיפול בהתמכרויות, שעסק בטיפול בנפגעי סמים אופיאטים. הוא עזר להקים שנים עשר מרכזי גמילה ושיקום, בשתים עשרה ערים בעולם. בישראל הקים את גלריית קולקטאקו לעיצוב פנים וחוץ.",
    ),
    album: draft(
      "ב-2008 הוציא אלבום של מוזיקת עולם, Mr Sleep and the Flying Green Toad, עם המוזיקאים Avishai Barnatan ו-Amir Paiss. שלושה עשר שירים, את כל המילים כתב בעצמו. הוא כתב גם ספר שני, \"חוקי הג'ונגל\", ספר תובנות שיצא בהוצאת כנרת זמורה ביתן.",
    ),
    linoCambi: draft(
      "ב-2024 רכשו יוסי ופול טמפלר חלקת אדמה בדרום כרתים, מול הים הלובי. שם הם בונים את Lino Cambi, מקום נסתר לאנשים שרוצים להתרחק מהרעש ולחזור למה שחשוב.",
    ),
  },
  // Added 2026-11-30: where to go next.
  next: {
    title: draft("להמשיך לקרוא"),
    links: [
      { label: draft("מעבר לבמה"), href: "/meever-labama" },
      { label: ok("תשעת חוקי הג'ונגל"), href: "/hukei-hajungle" },
      { label: draft("שתי הטכניקות"), href: "/shtei-hatechnikot" },
    ] as { label: string; href: string }[],
  },
  cta: {
    talks: draft("ההרצאות"),
    talksHref: "/hartzaot",
    book: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  },
};
