# Hebrew content: source map

**Date:** 2026-11-24
**Branch:** `hebrew-site`
**Status:** DRAFT. Every string below is wrapped in `draft()` and counted by `scripts/check-he-launch.sh`. Nothing here is approved by Yossi. Since 2026-11-24 ("complete" pass) no line carries a visible ⟦טיוטה⟧ stamp: the single sticky banner marks the whole site as a draft, and the rows that were stamped are listed under "Was stamped on the page until 2026-11-24" below.

Rule: every factual statement in Hebrew traces to a line of the English site in this worktree. The Hebrew is written from the facts, not translated line by line. Where two English sources disagree, the fact is left out and listed under "Conflicts".

Types: **fact** (rests on the English line), **phrasing only** (no factual content), **proposal** (Yossi's to decide), **interface** (labels, alt text, navigation), **translation** (an endorsement quote, translated faithfully).

Paths: `en/` = `app/(en)/`. Line numbers are from this worktree at commit time.

**Voice pass (2026-11-24).** Yossi's own Hebrew writing about himself was found and the draft was brought into his vocabulary and phrasing (18 rows; the exact before/after per row is `.superpowers/sdd/2026-11-23-hebrew-site-implementation/copydeck/changes.json`). Rows that draw on him say so with **his Hebrew:** in the last column. His documents, all read-only in his Drive, with plain-text copies in `.superpowers/sdd/2026-11-23-hebrew-site-implementation/yossi-hebrew-sources/`:
- **HE1** "אודות יוסי עבור גילת", speaker bio, 2023 (Drive `1m_pQAfCGJBUbg6tkQ_wxzNBUN1f9i9_VFiAAuBDmFBo`)
- **HE2** "דפים בעברית על יוסי הרצאות", two talk blurbs and bio, 2018 (`1-gUSY8A5sGK8fPlZj4M3v8x_DdQXvgZLG-uHOyMKgbU`)
- **HE3** "הרצאה בישראל - יוסי גינסברג.docx", talk and bio, 2018 (`1Us9sgWBiGS-WwpdvHZtwap0g8cxxMway`)
- **HE4** "קופי שיווקי להרצאה בישראל", marketing copy, 2019 (`1WGXsCrgp83EMMpNsQI91qFv_tVU3Iqd6vCMCCiBu-RA`)
- **HE5** "דף נחיתה להרצאה של יוסי גינסברג.docx", landing-page draft, 2020 (`10Ytq8kb42GbtUwo69UnDx89lwb3B6PvT`)

Rule for his texts: his vocabulary is used everywhere; his sentences are used where the facts allow; a fact found only in his Hebrew texts is used only if it conflicts with nothing, is concrete and checkable, and serves the reintroduction, and then it is stamped with `ph()` and listed under "Claims for Yossi to confirm". Boasting, rankings, where he lives, family and fees are not imported (see "From Yossi's own bios, not used, and why"). The lexicon is in `data/he/glossary.md`.

Known true facts allowed by the brief in addition to the English site (marked **brief**): the ordeal was in 1981 in Bolivia; the Hebrew title בחזרה מטואיצ'י; keynotes in Israel are in Hebrew; "more than forty years" since 1981.

---

## Home (`data/he/home.ts`)

| Key | Hebrew | English source | English text | Type |
|---|---|---|---|---|
| hero.title | מכירים את הסיפור. עכשיו תכירו את מה שבא אחריו. | design doc, line 121 | (direction line, kept exactly) | phrasing only |
| hero.sub | יוסי גינסברג מרצה לארגונים ולכנסים, בעברית ובאנגלית. הוא מדבר על מנהיגות כשאין ודאות, על חוסן ועל התמודדות עם מצבי לחץ ומשברים, מתוך מה שלמד בג'ונגל ובעשורים שאחריו. | en/page.tsx:33; en/keynotes/page.tsx:161; en/yossi/page.tsx:117 | "speaks on leadership under uncertainty, resilience, survival, stress management... draw directly from his 20 days alone in the Amazon and the philosophy he developed in the four decades since"; "Languages: English, Hebrew"; "Most of my work happens in corporate environments" | fact; **his Hebrew:** HE4 (2019), talk subtitle: "סודות הישרדות מהאמזונס להתמודדות עם מצבי לחץ ומשברים" |
| metaDescription | יוסי גינסברג מרצה לארגונים ולכנסים, בעברית ובאנגלית. ההרצאות, הסרטונים, ההמלצות והזמנת הרצאה. | en/keynotes/page.tsx:161; en/yossi/page.tsx:117 | "Languages: English, Hebrew"; "Most of my work happens in corporate environments" | fact |
| heProofClientNames | Google, Apple, Microsoft, Coca-Cola, BMW, American Express, Citibank, General Motors (logos) | en/faq/page.tsx:65; data/clients.ts:8-16 | "Google, Apple, Microsoft, BMW, American Express, Coca-Cola, Citibank, General Motors, and the Million Dollar Round Table (MDRT)" | fact, CLAIM (see below) |
| proof.title | בין הארגונים שבהם הרצה | en/faq/page.tsx:64-65 | "What companies has Yossi spoken for?" | CLAIM |
| endorsement.title, .cta | מה אמרו עליו / לכל ההמלצות | none | | phrasing only |
| after.title | אחרי הספר | none | | phrasing only |
| after.body | הספר נגמר ביציאה מהג'ונגל. החיים לא. אחריו באו יותר מארבעים שנה: כפר נופש אקולוגי באמזונס, שהקים יחד עם בני השבט שהצילו את חייו, חברות בסיליקון ואלי שלא שינו את העולם, אלבום, ובמות ברחבי העולם. | brief (forty years); en/story/page.tsx:166-168; en/yossi/page.tsx:207, 219; en/story/page.tsx:431-433, 442; en/story/page.tsx:394; en/page.tsx:29 | "Kevin Gale... and the indigenous Uchupiamona hunters that accompanied him, found him alive"; "to thank them for saving him"; "For three years he lived with them and they built Chalalan together"; "building companies... Two ventures: Blinq and Headbox"; "The ventures did not change the world"; "In 2008, Yossi released an album"; "He speaks to audiences worldwide" | fact; **his Hebrew:** HE2/HE3 (2018), HE4 (2019): "כפר הנופש האקולוגי", "בני השבט שהצילו את חייו", "סיליקון ואלי" (lexicon) |
| keynotes.title | ההרצאות | none | | phrasing only |
| keynotes.body | שלוש הרצאות. כל אחת נבנית מחדש לקהל, לנושא האירוע ולמה שאתם רוצים שיקרה בו. | en/keynotes/page.tsx:53, 59-60 | "Three keynotes."; "Every keynote is tailored to your audience, your theme, and the outcome you need." | fact |
| keynotes.cta | לפירוט ההרצאות | none | | interface |
| keynotes.imageAlt | במה גדולה בכנס: על מסך ענק דיוקן של יוסי גינסברג, והוא עצמו עומד בקצה הבמה וידיו מורמות | image `stage/hero-2.jpg` (used by the English site in components/sections/Hero.tsx:8), viewed. Replaces `stage/hero-1.jpg`, removed by controller ruling (a man seen from behind, not identifiable) | (describes the picture) | interface |
| hero.imageAlt | יוסי גינסברג על במה, במקטורן ועם מיקרופון ראש. הוא מחייך ומרים אצבע תוך כדי דיבור. ברקע אורות במה ירוקים (review pass 2026-11-24: the scene only, no words about his appearance) | image `stage/carousel-4.jpg` (since the photo change 2026-11-24), viewed | (describes the picture); also the share image's alt | interface |
| hero.footagePlaceholder | (cleared 2026-11-24; was "כאן יופיע סרטון הרצאה בעברית") | none | | the hero shows the photo alone, at full opacity |
| reel.title | מהבמות בעולם | none | | phrasing only |
| reel.caption | קטעים מהרצאות של יוסי על במות בחו"ל. הסרטון באנגלית. | components/sections/DemoReel.tsx:15-24 (the English home's speaker reel, `/videos/speaker-reel.mp4`); frames viewed: stage footage only | "Speaker reel — self-hosted" | fact |
| reel.videoLabel | סרטון קטעים מהרצאות של יוסי גינסברג, באנגלית | as above | | interface |
| booking.* | מתכננים אירוע? / ספרו לנו על האירוע ונחזור אליכם. / הזמנת הרצאה | none | | phrasing only |

## Story (`data/he/story.ts`)

| Key | Hebrew | English source | English text | Type |
|---|---|---|---|---|
| title | הסיפור אחרי הספר | none | | phrasing only |
| metaDescription | מה שבא אחרי הספר "בחזרה מטואיצ'י": הבמות, צ'אלאלאן באמזונס הבוליביאני, ומיזמים שלא שינו את העולם. | brief; en/yossi/page.tsx:151; en/story/page.tsx:442 | "helping to establish Chalalan Ecolodge... Bolivian Amazon"; "The ventures did not change the world" | fact; **his Hebrew:** lexicon: צ'אלאלאן (HE1-HE4); book title quoted as in HE2-HE5 |
| book.body | ב-1981, בגיל 22, יצא יוסי למסע באמזונס של בוליביה, מצא את עצמו לבד בנבכי הג'ונגל ושרד כנגד כל הסיכויים. את הסיפור כתב בספר "בחזרה מטואיצ'י", שיצא בעברית ב-1985 וקיבל בישראל מעמד של ספר קאלט. את החלק הזה אתם מכירים. העמוד הזה מתחיל איפה שהספר נגמר. | brief (1981, Bolivia, title); en/story/page.tsx:108, 111-112, 136-142, 194-195 | "Yossi Ghinsberg was 22"; "Yossi walked into the Bolivian Amazon"; "He was alone."; "The original Hebrew edition appeared in 1985: Back from Tuichi" | fact; **his Hebrew:** HE3 (2018): "הוא מצא את עצמו מבודד ... בנבכי הג׳ונגל ושרד כנגד כל הסיכויים"; HE1 (2023): "ספרו בחזרה מטואיצ׳י בעל מעמד קאלט בישראל" (cult status also in the design doc, line 9); "מסע" HE1/HE3/HE4. His "three weeks" left out (Conflicts). |
| book.film | ב-2017 הספר הפך לסרט הוליוודי, Jungle, בכיכובו של דניאל רדקליף. | en/story/page.tsx:203-204 | "In 2017, director Greg McLean made it into a film starring Daniel Radcliffe." | PROPOSAL (film, see below); **his Hebrew:** HE5 (2020): "ספרו הראשון הפך בשנת 2017 לסרט הוליוודי, בכיכובו של דניאל רדקליף" |
| book.imageAlt | יוסי הצעיר, רזה ומזוקן, בחולצה משובצת ובמכנסיים קרועים, עומד על חול בשולי היער | image `adventure/rescue-1981.jpg`, viewed | (describes the picture) | interface |
| book.imageCaption | אחרי החילוץ, בוליביה, 1981 | en/story/page.tsx:182 | "After rescue, Bolivia, 1981" | fact |
| stage.body | רוב העבודה של יוסי היא בארגונים. הוא מרצה בכנסים, בימי הנהלה ובאירועי חברה, בעברית ובאנגלית. יוסי הוא מספר סיפורים: הוא מגולל סיפורי הרפתקאות אישיים המלווים במסרים, ולוקח את הקהל לא רק אל עמקי האמזונס אלא גם אל נבכי הנשמה. כל הרצאה נבנית מחדש לקהל, לנושא האירוע ולמה שהארגון רוצה שיקרה בו. | en/yossi/page.tsx:117; en/keynotes/page.tsx:161, 59-60; en/keynotes/page.tsx:238-239 | "Most of my work happens in corporate environments"; "Languages: English, Hebrew"; "Every keynote is tailored to your audience, your theme, and the outcome you need"; "Leadership offsites... Sales kickoffs" | fact; **his Hebrew:** HE2 (2018): "יוסי הוא מספר סיפורים"; HE2/HE3: "יוסי מגולל סיפורי הרפתקאות אישיים המלווים במסרים עמוקים"; HE3/HE4: "סוחף את הקהל לא רק אל עמקי האמזונס אלא גם אל נבכי הנשמה" ("עמוקים" dropped; "סוחף" softened to "לוקח") |
| stage.scale | הוא מדבר מול אולמות של 10,000 איש, ומול חדר ישיבות של שנים עשר איש. ב-2025 עלה לבמה הראשית של כנס MDRT במיאמי ביץ', מול 6,000 משתתפים. | en/story/page.tsx:470-471, 480, 600 | "He speaks to audiences of 10,000. He speaks to boardrooms of twelve."; "6,000 / MDRT 2025, Miami Beach"; "MDRT Main Stage 2025, 6,000 Attendees" | CLAIM |
| stage.workshop | לארגונים שרוצים יותר מהרצאה, הוא מעצב ומוביל גם יום סדנה מלא. האורך, המקום והמבנה נקבעים יחד עם הארגון, אחרי תדריך מעמיק. | en/keynotes/page.tsx:175, 182 | "The full-day workshop."; "For organisations that want more than a talk, Yossi designs and leads a workshop... The length, the location, and the shape are decided with you, after a deep brief." | fact |
| stage.giveTitle | הרצאה אחת, ועוד אחת לקהילה | en/yossi/page.tsx:96 | "Buy One, Give One Free" | phrasing only |
| stage.give | ארגון שמזמין את יוסי מוזמן גם לתרום הרצאה נוספת שלו לכל מטרה קהילתית שיבחר. זה יכול להיות אולם הקולנוע של ארמוסיו שבמקסיקו, כשכל העיר מוזמנת, יוזמה לבני נוער באל סלבדור, בית ספר בשווייץ או בית אבות בתל אביב. | en/yossi/page.tsx:117, 120, 126 | "why not give one more talk to the community?"; "It could be in the cinema of Hermosillo, Mexico, with the whole town invited... a youth initiative in El Salvador... A private school in Switzerland. A senior citizens' home in Tel Aviv."; "The corporation that invites me is also invited to gift me to any community purpose they choose." | fact |
| stage.imageAlt | (as home hero.imageAlt) | image `stage/on-stage.jpg`, viewed | | interface |
| stage.imageCaption | ⟦טיוטה⟧ כנס ASPIRE, ICE קרקוב, 2017. 2,000 משתתפים | en/story/page.tsx:453-458 (the English site attaches exactly this caption to exactly `/images/stage/on-stage.jpg`) | "ASPIRE conference, ICE Krakow, 2017. 2,000 attendees" | CLAIM |
| chalalan.name | צ'אלאלאן | en/story/page.tsx:257 | "Chalalan Ecolodge" | fact; **his Hebrew:** his spelling, HE1 (2023), HE2/HE3 (2018), HE4 (2019) x6 (was צ'לאלן) |
| chalalan.body | יוסי חזר לאמזונס, לכפר של שבט האוצ'ופיאמונס, כדי להודות לבני השבט על שהצילו את חייו. הם ביקשו שיעזור להם להציל את שלהם. הכפר שלהם גסס, הצעירים עזבו ולא חזרו, והחלום של בני השבט היה להקים כפר נופש למטיילים על אגם קטן ונסתר בשם צ'אלאלאן. לא היה כסף, והמקום היה שש שעות שיט במעלה הנהר. הוא לא יכול היה לסרב. | en/yossi/page.tsx:207, 210, 213, 216 | "Yossi returned... upriver to the village of the Uchupiamona people, to thank them for saving him."; "they asked if he would help them save theirs. Their village was dying. The young people were leaving and not coming back. Their dream was to build a lodge for tourists on a small, hidden gem of a lake called Chalalan."; "There was no money. The location was six hours upriver"; "He could not say no." | fact (timing "ten years after" left out, see Conflicts); **his Hebrew:** lexicon from HE2-HE4: "שבט האוצ׳ופיאמונס", "בני השבט", "כפר נופש" |
| chalalan.built | שלוש שנים חי שם כבן לשבט, ויחד הם בנו את צ'אלאלאן, כפר נופש אקולוגי. הוא היה שותף גם להקמת הפארק הלאומי מאדידי. כפר הנופש שייך כולו לבני השבט ומנוהל על ידם. יוסי נושא בתואר דירקטור של צ'אלאלאן לכל החיים. | en/yossi/page.tsx:219, 225; en/story/page.tsx:257-260 | "For three years he lived with them and they built Chalalan together."; "helped establish the park itself. The lodge is owned and run entirely by the Uchupiamona people"; "Yossi is its lifetime director" | fact; **his Hebrew:** HE3/HE4: "חי שם שלוש שנים כבן לשבט האוצ׳ופיאמונס. יחד הם בנו את צ׳אלאלאן כפר נופש אקולוגי"; HE1: "המאדידי" |
| chalalan.recognition | ב-2002 בחר המגזין National Geographic Traveler בצ'אלאלאן כאחד מעשרים יעדי התיירות החשובים בעולם. ב-2008 קיבל המקום את פרס Equator של UNDP. | en/story/page.tsx:269-275; components/StructuredData.tsx:51-52 | "National Geographic Traveler, 2002: Named one of the 20 most important tourist destinations in the world."; "Equator Prize, UNDP, 2008"; "Equator Prize, UNDP 2008, for Chalalan Ecolodge and Madidi National Park" | CLAIM; **his Hebrew:** lexicon: צ'אלאלאן |
| chalalan.ambassador | ב-2025 מינו אותו בני השבט, באופן רשמי, לשגריר שבט האוצ'ופיאמונס בעולם. | en/yossi/page.tsx:148 | "In 2025, the Uchupiamona Nation formally appointed Yossi Ghinsberg as their Ambassador to the World." | fact; **his Hebrew:** HE2/HE3 (2018): "שגריר שבט האוצ׳ופימונס בעולם" (date conflict, see Conflicts between his texts) |
| chalalan.imageAlt | אגם שקט מוקף יער גשם. השמיים והעננים משתקפים במים | image `yossi/chalalan/chalalan-lake.jpg`, viewed | (describes the picture; the alt does not name the lake, since the picture alone cannot show which lake it is) | interface |
| ventures.title | מיזמים | none | | phrasing only |
| ventures.siliconValley | בין 2013 ל-2017 היה יוסי בסיליקון ואלי והקים שתי חברות, Blinq ו-Headbox, סביב בינה מלאכותית וזהות דיגיטלית. הוא לא היה יזם טכנולוגי רגיל: אדם סקרן שפשוט הגיע, מוקף באנשים מנוסים ממנו בהרבה. | en/story/page.tsx:431-437 | "Between 2013 and 2017, he found himself in Silicon Valley, building companies around AI and digital identity [the clause "before either concept had a mainstream name" is omitted, see For Yossi to decide]. Two ventures: Blinq and Headbox. Not a conventional tech founder. A curious man who showed up, surrounded by people far more experienced" | fact; **his Hebrew:** lexicon: "סיליקון ואלי" HE1, HE2, HE3 |
| ventures.honest | המיזמים האלה לא שינו את העולם. נשארו לו מהם חבלות, שמוכיחות שניסה. ולכן, כשהוא מדבר על אומץ בעולם חדש, יש לזה משקל. | en/story/page.tsx:442-444 | "The ventures did not change the world. He has the bruises to prove he tried. That is why, when he speaks about being brave in a new world, it lands." | fact |
| ventures.cita | במשך שש שנים כיהן כסגן נשיא של CITA, מרכז למחקר ולטיפול בהתמכרויות, שעסק בטיפול בנפגעי סמים אופיאטים. הוא עזר להקים שנים עשר מרכזי גמילה ושיקום, בשתים עשרה ערים בעולם. בישראל הקים את גלריית קולקטאקו לעיצוב פנים וחוץ. | en/story/page.tsx:321-323 | "He also served as Vice President of CITA, the Center for Research and Treatment of Addiction, helping establish twelve clinics in twelve cities around the world." | CLAIM; **his Hebrew:** NEW FACTS from his own Hebrew text, not on the English site: "שש שנים" HE1 (2023) "סגן נשיא ׳סיטא׳ במשך שש שנים"; opiates HE1 "מרכזי טיפול בנפגעי התמכרויות לסמים אופיאטים", HE4 (2019); "מרכזי גמילה ושיקום" HE2-HE4; Collectaco HE4 (2019) "גלריית קולקטאקו לעיצוב פנים וחוץ" (HE2/HE3 2018: "לעיצוב פנים ונוף") |
| ventures.album | ב-2008 הוציא אלבום של מוזיקת עולם, Mr Sleep and the Flying Green Toad, עם המוזיקאים Avishai Barnatan ו-Amir Paiss. שלושה עשר שירים, את כל המילים כתב בעצמו. הוא כתב גם ספר שני, "חוקי הג'ונגל", ספר תובנות שיצא בהוצאת כנרת זמורה ביתן. | en/story/page.tsx:391, 394-396 | "Mr Sleep and the Flying Green Toad."; "In 2008, Yossi released an album of world music and global fusion with musicians Avishai Barnatan and Amir Paiss. Thirteen tracks. Every lyric written by him." | CLAIM (musicians' names kept in Latin: the English site gives no Hebrew spelling); **his Hebrew:** NEW FACT from his own Hebrew text: HE4 (2019) "פרסם ספר תובנות בשם ׳חוקי הג׳ונגל׳ בהוצאת כנרת זמורה ביתן"; HE5 (2020) names both books. The English site has the book in English only (data/posts.ts:265 "Eventually I wrote a book about it: Laws of the Jungle"). Was ph() until 2026-11-24, now draft(). |
| ventures.linoCambi | ב-2024 רכשו יוסי ופול טמפלר חלקת אדמה בדרום כרתים, מול הים הלובי. שם הם בונים את Lino Cambi, מקום נסתר לאנשים שרוצים להתרחק מהרעש ולחזור למה שחשוב. | en/story/page.tsx:521-523, 541-545; en/yossi/page.tsx:265 | "In May 2024, Yossi and Paul Templer signed the deed on a piece of land in South Crete... overlooking the Libyan Sea."; "Lino Cambi, a hidden sanctuary... where people who are done with noise can come to remember what matters"; "Together, they are building"; en/yossi/page.tsx:274 "purchased from Agapitos and Dimitra Zeakis" | fact (land size left out, see Conflicts) |
| cta.* | ההרצאות / הזמנת הרצאה | none | | interface |

## Keynotes (`data/he/keynotes.ts`)

| Key | Hebrew | English source | English text | Type |
|---|---|---|---|---|
| [0].title | המפה נגמרה | owner decision (rename to "The Map Has Run Out", commit e086114 on main); data/keynotes.ts:29, 34 | "From Survival to Legacy"; "The map has run out." | PROPOSAL |
| [0].forWhom | ארגונים שחיים בשינוי מתמיד: הייטק, פיננסים, שירותים מקצועיים, וכל ארגון שהוודאות של פעם כבר לא עובדת בו וחייב להתאים את עצמו לעולם החדש. | data/keynotes.ts:53, 34 | "Technology, financial services, professional services, any organisation navigating disruption"; "the quiet collapse of certainty as a management tool" | fact; **his Hebrew:** HE5 (2020): "כולנו חייבים לדייק ולהתאים את עצמנו לעולם החדש" |
| [0].takeaway | דרך חשיבה שעובדת כשאין ודאות. לחץ כאינסטינקט הישרדות שמופעל במקום הלא נכון. גמישות במקום אשליית השליטה, ויצירתיות תחת לחץ. אחרי ההרצאה מנהלים מקבלים החלטות מהר יותר וסומכים על שיקול הדעת שלהם, וצוותים מפסיקים לחכות שהמפה תחזור ומתחילים לנווט בשטח שלפניהם. | data/keynotes.ts:34, 39, 42-44, 47-49, 61 | "A way of thinking that works when nothing is certain. Leaders leave making faster decisions and trusting their own judgment. Teams stop waiting for the map to reappear and start navigating the terrain in front of them."; "Redefining stress as a misdirected survival instinct"; "The Illusion of Control: Why adaptability beats certainty"; "Innovation Under Pressure" | fact |
| [1].title | חוקי הג'ונגל | data/keynotes.ts:75 | "The Laws of the Jungle" | PROPOSAL |
| [1].forWhom | כל קהל ארגוני: פיננסים, ביטוח, הייטק, בריאות, ארגונים מקצועיים. במיוחד צוותים שחוקים, צוותים שעובדים תחת לחץ קיצוני, ומקומות שהמורל בהם נמוך. | data/keynotes.ts:99, 101-105 | "All corporate audiences. Financial services, insurance, technology, healthcare, professional associations."; solves: "Low morale", "Burnout", "Teams facing extreme pressure" | fact |
| [1].takeaway | ההבדל בין כאב לסבל. למה התנגדות גדולה היא סימן שאתם בדרך הנכונה. איך עוברים משיתוק לתועלת. צוותים שחוקים מוצאים מחדש טעם ומניע, אנשים מפסיקים להתחמק משיחות קשות ומהחלטות קשות, וחוסן מנטלי הופך למיומנות ולא לתכונת אופי. | data/keynotes.ts:83-95, 108-110 | takeaways "The Bigger Your Goal, The More Resistance You Face... the signal you're on the right path", "Pain Doesn't Mean Suffering", "From paralysis to usefulness"; outcomes "Burned-out teams rediscover purpose and drive", "People stop avoiding hard conversations and hard decisions", "Resilience becomes a skill, not a personality trait" | fact; **his Hebrew:** HE4 (2019), talk benefits: "איך מייצרים חוסן מנטלי כדי לעמוד בכל משימה" |
| [2].title | הישרדות אמיתית, הישרדות מדומיינת | data/keynotes.ts:122 | "Real Survival vs Imaginary Survival" | PROPOSAL |
| [2].forWhom | כל קהל ארגוני, ובמיוחד צוותי הנהלה, ארגוני מכירות, אנשי מקצועות הבריאות, וכל צוות שעובד על טורים גבוהים כבר יותר מדי זמן. | data/keynotes.ts:146 | "All corporate audiences. Especially leadership teams, sales organisations, healthcare professionals, and any group running too hot for too long." | fact |
| [2].takeaway | ההבחנה בין סכנה אמיתית לבין הלחץ היומיומי שהגוף מפרש כסכנה. כלים מעשיים להתמודדות עם מצבי לחץ: לכבות את תגובת הלחץ בזמן אמת, דרך הגוף ולא דרך המחשבה, כולל שתי טכניקות שיוסי מלמד רק בהרצאה הזו ובסדנה. מנהלים מורידים עומס מהצוות בלי לוותר על ביצועים, והארגון מקבל שפה משותפת להבין מה זה לחץ באמת. | data/keynotes.ts:127, 155-157; en/faq/page.tsx:78 | "The body cannot tell the difference... This keynote gives audiences the tools to switch the system off. Not through the mind... Through the body... in real time... the discernment between real and imaginary survival"; outcomes; "taught in the 'Real Survival vs Imaginary Survival' keynote and the full-day workshop. Yossi teaches them nowhere else." | fact; **his Hebrew:** HE2-HE4 talk subtitle: "להתמודדות עם מצבי לחץ ומשברים" |
| [n].titleEn | The Map Has Run Out / The Laws of the Jungle / Real Survival vs Imaginary Survival | data/keynotes.ts:75, 122; owner rename for [0] | | fact (English names) |
| page.intro | שלוש הרצאות. כל אחת נבנית מחדש לקהל, לנושא האירוע ולמה שאתם רוצים שיקרה בו. בישראל ההרצאות בעברית. | en/keynotes/page.tsx:53, 59-60; brief | "Three keynotes."; "Every keynote is tailored..."; Hebrew in Israel | fact |
| page.metaDescription | שלוש ההרצאות של יוסי גינסברג: על מנהיגות כשאין ודאות, על חוסן ועל לחץ. למי כל הרצאה מתאימה ומה הקהל לוקח ממנה. | en/page.tsx:33 | "leadership under uncertainty, resilience... stress management" | fact |
| page labels | הרצאות / למי זה מתאים / מה לוקחים מזה / השם באנגלית: / הזמנת הרצאה | none | | interface |

## Videos (`data/he/videos.ts`)

All twelve ids are from `data/videos.ts` (a test compares them). Titles are Hebrew renderings of the English titles; `titleEn` is the English title unchanged.

| Key (youtubeId) | Hebrew title | Context | English source | Type |
|---|---|---|---|---|
| BDGQx1V1MK0 | סיפורים ולקחים | מהבמה. | data/videos.ts:10; en/videos/VideosPageClient.tsx:95 ("From the Stage") | fact |
| RS3p_8di8WA | חדשנות היא המפתח | מהבמה. | data/videos.ts:11 | fact |
| FINMVryLQmw | הטבע הוא התשובה | מהבמה. | data/videos.ts:12 | fact |
| _QyWIuCarUc | חולמים | מהבמה. | data/videos.ts:13 | fact |
| ebBx8fFMCSY | העכשיו כבר כאן | מהבמה. | data/videos.ts:14 | fact |
| hDQWgqtuGUw | להיות חולם ולהגשים חלומות | מהבמה. | data/videos.ts:15 | fact |
| UepK6QniFgA | מה אנחנו באמת מחפשים | מהבמה. | data/videos.ts:16 | fact |
| hZqjdbmyJKI | לשרוד את הבלתי אפשרי | יוסי מספר את הסיפור מהאמזונס הבוליביאני. | data/videos.ts:19; en/videos/page.tsx:47 ("recounts surviving 20 days alone in the Bolivian Amazon") | fact |
| N1ADswxJdVU | פעם בחיים: מסע לאמזונס | מתוך הסיפור. | data/videos.ts:21; en/videos/VideosPageClient.tsx:105 ("The Story") | fact |
| bjfqeAGa7cg | להיות קורבן זו בחירה | קליפ קצר. | data/videos.ts:26; VideosPageClient.tsx:118 ("Quick Clips") | fact |
| R1-QtfpBxqI | לתת השראה לגיבורים | קליפ קצר. | data/videos.ts:27 | fact |
| Jc6-JiOZw1Q | להציל את האמזונס | קליפ קצר. | data/videos.ts:28 | fact |
| page.intro | קטעים מהרצאות של יוסי, מהבמה בישראל ומהבמות בעולם. (changed 2026-11-24; was "...סרטונים בעברית יתווספו בהמשך.") | data/videos.ts:9-28; the Calcalist clip (see below) | | fact |
| page.hebrewHeading / englishHeading / englishNote / metaDescription | בישראל / בעולם / קטעים מהבמות בחו"ל, מתוך הסיפור וקליפים קצרים. כל הסרטונים כאן באנגלית. (englishNote changed again in the review pass 2026-11-24; was "מהבמות בחו"ל, מהסיפור, וקליפים קצרים. הסרטונים באנגלית.") / קטעים מהרצאות של יוסי גינסברג, מהבמה בישראל ומהבמות בעולם. (all changed 2026-11-24; were בעברית / באנגלית / no "הסרטונים באנגלית." / "...על במות בעולם. הסרטונים באנגלית.") "בישראל", not "בעברית": the Calcalist clip's spoken language is not confirmed. | VideosPageClient.tsx:95, 105, 118 | | fact |

Left out: the three film clips (`Zlztb8QXGTg`, `Tn-lbqRLdcE`, `HruuP7Q90vg`), so the film is mentioned once only; `LCRjBVnQ5JM` (`siteConfig.speakerReelId`), which `data/videos.ts:9` says was removed as "bureau-branded".

## Endorsements (`data/he/endorsements.ts`)

All `translatedFrom: "en"`. Quotes are from the `testimonials` list. Names and organizations are the English spellings (a test compares them).

| Name, organization | Hebrew quote | Hebrew role | English source | English text | Type |
|---|---|---|---|---|---|
| John Zaharakis, American Express (also featured on home) | מרהיב, מעורר השראה, מרגש, עוצר נשימה. אמליץ על יוסי כמרצה מרכזי בכל מקום ובכל פעם שאוכל. | מנהל כללי, כנסים ואירועים | data/testimonials.ts:122-125 | "Spectacular, inspiring, emotional, breathtaking. I will be recommending Yossi for keynotes wherever and whenever possible." / "General Manager, Conferences & Events" | translation |
| Chris Varelas, Citibank | בניסיון שלי, יוסי גינסברג במקום הראשון. | (shown in English: `Head of National Investment Bank`, field `roleEn`, controller ruling) | data/testimonials.ts:71-73 | "Yossi Ghinsberg ranks number one in my experience." / "Head of National Investment Bank" | translation |
| John Hennessey, Microsoft | כל מי שדיברתי איתו היה מרותק ושבוי. התובנות של יוסי יעזרו לנו לבנות את מערך השותפים שלנו. | מנהל כללי, עסקים קטנים, בינוניים ותאגידים | data/testimonials.ts:129-132 | "Every person I spoke with was enthralled and captivated. Yossi's insights will help us build our partner ecosystem." | translation |
| Ron Yariv, Hilton International | לא פחות מקוסם. יוסי יצר באולם תחושת התרוממות רוח עצומה. | מנהל כללי, מכירות בינלאומיות | data/testimonials.ts:143-146 | "Nothing short of a magician. Yossi created an enormous sense of exhilaration in the room." / "Managing Director, International Sales" | translation |
| Abe Peled, NDS | הסיפור של יוסי מעורר השראה ומלא בלקחים עסקיים מעשיים. | יו"ר ומנכ"ל | data/testimonials.ts:85-88 | "Yossi's story is inspirational and full of practical business lessons." / "Chairman and CEO" | translation |
| Bob Fuller, IBM | בכל שנות הקריירה שלי לא ראיתי אולם מלא כל כך מרותק במושב של כנס. | בכיר בתמיכה טכנית | data/testimonials.ts:164-167 | "I have never seen a packed room so totally absorbed at a convention session in my career." / "Tech Support Executive" | translation |
| Elmo de Alwis, Sigma Pharmaceuticals | התרשמנו כל כך, שהזמנו את יוסי להרצאה נוספת למחרת. הוא מרצה בקליבר יוצא דופן. | מנכ"ל ומנהל כללי | data/testimonials.ts:92-95 | "We were so impressed that we invited Yossi for a second presentation the following day. He is a speaker of exceptional caliber." / "CEO and Managing Director" | translation |
| Kerry McWhinnie, RE/MAX | המשובים מהמשתתפים היו פנטסטיים. הם היו מרותקים ולא רצו שיפסיק. המלצה בלי הסתייגות. | הפקת אירועים | data/testimonials.ts:232-235 | "Delegate feedback was fantastic, captivating — they didn't want him to stop. I give my unreserved recommendation." / "Event Organizer" (role written without gender, since the English site does not say) | translation |
| Gilbert Enoka, New Zealand All Blacks | הרגשתי שנלקחתי לעולם אחר. זה היה אישי מאוד ומרגש עמוקות. | מאמן מנטלי | data/testimonials.ts:283-286 | "I was transported to another world. It was deeply personal and profoundly moving." / "Mental Skills Coach" | translation |
| page.intro | מה אמרו מי שהזמינו אותו, ומי שישבו באולם. | none | | | phrasing only |
| page.metaDescription | מה אמרו על הרצאות של יוסי גינסברג מנהלים ומארגני אירועים ב-American Express, Citibank, Microsoft, IBM ועוד. | data/testimonials.ts:122-169 | the endorsers above | | fact |
| page.translatedNote | תורגם מאנגלית | none | | | interface |

## Media (`data/he/media.ts`)

| Key | Hebrew | English source | English text | Type |
|---|---|---|---|---|
| [0] outlet, titleEn, year, url | Discovery Channel / Animal Planet · 2005 · I Shouldn't Be Alive · https://www.youtube.com/watch?v=myPx-zAA_1Q | en/media/page.tsx:235-242, 255; en/story/page.tsx:339, 345-348 | "Discovery Channel / Animal Planet", "I Shouldn't Be Alive", "Season 1, Episode 3 — Escape from the Amazon (2005)", watch link | fact |
| [0].title | שחזור דרמטי של הסיפור לסדרת התעודה. עונה 1, פרק 3, "Escape from the Amazon". | en/media/page.tsx:241-246; en/story/page.tsx:351 | "Season 1, Episode 3"; "dramatised for the hit Discovery Channel series"; "The 20 days dramatised for television" | fact |
| [1] outlet, titleEn, year, url | Wondery / Amazon Podcasts · 2023 · Against The Odds — Season 32 (shown with a comma) · https://wondery.com/shows/against-the-odds/season/32/ | en/story/page.tsx:361, 367, 370 | "Wondery / Amazon Podcasts, 2023", "Against The Odds — Season 32" | fact |
| [1].title | "Lost in the Rainforest", סדרת פודקאסט עלילתית בארבעה פרקים. | en/story/page.tsx:373-374 | "Lost in the Rainforest — a four-episode narrative series" | fact |
| heAsSeenIn | The Washington Post, Newsweek, Variety, The Hollywood Reporter, CNN, Los Angeles Times, Discovery Channel, BBC, National Geographic | data/clients.ts:23-31; en/media/page.tsx:54-57 | "As Seen In" (TechCrunch left out per CLAUDE.md "No TechCrunch mentions") | CLAIM |
| asSeenInTitle | סיקרו את הסיפור: | en/media/page.tsx:54 | "As Seen In" | CLAIM |
| intro | יותר מארבעים שנה אחרי, הסיפור עדיין מסופר: בטלוויזיה, בעיתונות ובפודקאסטים. (review pass 2026-11-24; was "...בטלוויזיה ובעיתונות.") | en/story/page.tsx:334; brief; en/media/page.tsx:228 (Television), 54 (As Seen In: press); podcasts: en/story/page.tsx (Wondery) and the Israeli podcast (Claim 22) | "Forty years. The story still travels." Podcasts are back in the line: the page itself lists two | fact |
| israelTitle, israelPlaceholder, worldTitle, readCta, metaDescription | בישראל / (israelPlaceholder cleared 2026-11-24) / בעולם / לפריט המקורי / יוסי גינסברג בתקשורת, בישראל ובעולם: טלוויזיה, עיתונות ופודקאסטים. (metaDescription changed in the review pass 2026-11-24; was "יוסי גינסברג בטלוויזיה, בפודקאסטים ובעיתונות בעולם.") | none (the English site names no Israeli outlet) | | interface / phrasing only |

## FAQ (`data/he/faq.ts`)

| Question | Hebrew answer | English source | English text | Type |
|---|---|---|---|---|
| על מה יוסי מרצה? | על מנהיגות כשאין ודאות, על חוסן, על הישרדות, על התמודדות עם מצבי לחץ ומשברים ועל הפוטנציאל האנושי. ההרצאות בנויות מסיפורי הרפתקאות אישיים, מהג'ונגל ומהעשורים שאחריו, המלווים במסרים מעשיים. יש שלוש הרצאות, והפירוט בעמוד ההרצאות. | en/page.tsx:33 | "speaks on leadership under uncertainty, resilience, survival, stress management, and human potential... the philosophy he developed in the four decades since. His three keynote programs" | fact; **his Hebrew:** HE2/HE3 (2018): "סיפורי הרפתקאות אישיים המלווים במסרים"; HE1 (2023): "הידע ... הוא מעשי ושימושי"; HE4 talk subtitle "מצבי לחץ ומשברים" |
| באיזו שפה ההרצאה? | בישראל, בעברית. יוסי מרצה גם באנגלית. | brief; en/keynotes/page.tsx:161 | "Languages: English, Hebrew" | fact |
| כמה זמן נמשכת הרצאה? | הרצאה רגילה נמשכת 60 דקות. אפשר גם הרצאה ואחריה שיחה מונחית של 20 עד 30 דקות, ולארגונים שרוצים חוויה עמוקה יותר יש יום סדנה מלא. | en/faq/page.tsx:44 | "The standard keynote is 60 minutes. Yossi also delivers a Keynote + Fireside Chat format (60 + 20–30 minutes) and a full-day workshop for organisations that want a deeper experience." | fact |
| אפשר להתאים את ההרצאה לאירוע שלנו? | כן. כל הזמנה מתחילה בתדריך לפני האירוע, וההרצאה נבנית סביב הקהל שלכם, נושא האירוע והתוצאה שאתם רוצים. אין שתי הרצאות זהות. | en/faq/page.tsx:48 | "Yes. Every engagement begins with a pre-event brief... shaped around your audience, your theme, and the outcome you need. No two performances are identical." | fact |
| ההרצאה רק פרונטלית? | לא. יוסי מרצה באולם, מרחוק, ובשילוב של השניים. כל פורמט מותאם לקהל ולמטרה, ולא מדובר בהרצאה מוקלטת. | en/faq/page.tsx:31 | "Yossi delivers keynotes in-person, virtually, and in hybrid formats. All three formats are tailored to the audience and outcome, not simply recorded presentations." | fact |
| לאיזה גודל קהל? | ממפגשי הנהלה קטנים ועד במות ראשיות מול אלפי אנשים, כולל הבמה הראשית של כנס MDRT ב-2025. | en/faq/page.tsx:52 | "Yossi has delivered to intimate executive gatherings and to main-stage audiences of thousands — including the MDRT Main Stage 2025." (numbers left out, see Conflicts) | CLAIM |
| מה זה יום הסדנה? | יום שלם שיוסי מעצב ומוביל סביב התוצאה שהארגון מחפש, במשרדים או מחוץ להם. האורך, המקום והמבנה נקבעים יחד אחרי תדריך מעמיק. יוסי מוביל את כל היום ומעביר בעצמו את שתי הטכניקות שהוא מלמד רק בסדנה ובהרצאה '{heKeynoteNames.realVsImaginary}'. לחלקים שמתאימים לכך הוא מצרף מנחים מהשורה הראשונה. (the talk's name is built from data/he/keynotes.ts) | en/keynotes/page.tsx:182, 206; en/faq/page.tsx:78 | "designs and leads a workshop built around the outcome you are after. On premises or off-site. The length, the location, and the shape are decided with you, after a deep brief."; "Yossi runs the entire program and personally delivers the two signature techniques"; "Top facilitators for the modules that fit"; "Yossi teaches them nowhere else" | fact |
| איך מזמינים? | את ההרצאות של יוסי בישראל מזמינים דרך אחת משתי סוכנויות מרצים: אפשר לפנות ישירות לזו שאתם מעדיפים, בטלפון, באימייל או בוואטסאפ, או למלא את טופס ההזמנה באתר ולבחור בו את הסוכנות. הפרטים של שתיהן נמצאים בעמוד ההזמנה. (changed 2026-11-28, owner: booking is only through these two agencies, his words "Only through one of these two bureaus."; his wording choice the same day: the copy says "דרך", without "רק"; before that "את ההרצאות של יוסי בישראל מזמינים דרך אחת משתי סוכנויות. ..."; first changed 2026-11-28; was "ממלאים את טופס ההזמנה באתר. הפנייה מגיעה לנציגים של יוסי בישראל, ונחזור אליכם.") | Yossi's instruction of 2026-11-28 (see "Two agents, equally") | | fact (owner's instruction) |
| page metaDescription | שפה, אורך, פורמטים והתאמה לאירוע: מה שמארגנים שואלים לפני שמזמינים הרצאה של יוסי גינסברג. | none | | phrasing only |

Left out of the FAQ: fees, currency, the foreign bureaus, "travels from California", response time (24 vs 48 hours, see Conflicts), technical needs (the English FAQ has none), how far ahead to book ("in high demand" is a claim the brief steers away from).

## Site chrome, booking, thanks, legal

| Key | Hebrew | English source | Type |
|---|---|---|---|
| `data/he/site.ts` draftBanner.text | גרסת טיוטה לבדיקה. התוכן עוד לא אושר. | none | interface |
| `data/he/site.ts` draftBanner.label | הודעה על גרסת טיוטה | none | interface |
| `data/he/site.ts` footer.rights, notFound.title, notFound.body | unchanged text, `ph()` switched to `draft()` | none | phrasing only |
| `data/he/booking.ts`, `data/he/thanks.ts`, `data/he/legal.ts` | unchanged text, every `ph()` switched to `draft()` (stamp rule). 2026-11-24 changes are in "Complete pass" below. | none | phrasing only / interface |

---

## Claims for Yossi to confirm

Until 2026-11-24 each line kept `ph()` and showed a visible ⟦טיוטה⟧ stamp. Now every line is `draft()` with no stamp (the banner marks the site). Rows 12 onward were added 2026-11-24. Claim 3 (the ASPIRE caption) is no longer on the site. Rows 14, 15, 16, 18, 20, 24 and 25 are held back since the review pass (see "Held back until Yossi confirms").

| # | Hebrew line | English source | Note |
|---|---|---|---|
| 1 | home `proof.title` "בין הארגונים שבהם הרצה" + logos: Google, Apple, Microsoft, Coca-Cola, BMW, American Express, Citibank, General Motors | en/faq/page.tsx:65; data/clients.ts:8-16 | Named client companies. The English FAQ lists these eight as companies he has spoken for. BP is on the English logo wall but not in that FAQ line, so it is left out. Each logo file was viewed and shows the named company (American Express is the centurion mark only, no wordmark). |
| 2 | story `stage.scale`: "אולמות של 10,000 איש... חדרי ישיבות של שנים-עשר. ב-2025... MDRT במיאמי ביץ', מול 6,000 משתתפים." | en/story/page.tsx:470, 480, 600 | Audience sizes. The English site gives three different ranges elsewhere (see Conflicts); this line uses only the story page's own wording. |
| 3 | story `stage.imageCaption`: "כנס ASPIRE, ICE קרקוב, 2017. 2,000 משתתפים" | en/story/page.tsx:453-458 | Event and audience size. The picture shows no event branding; the caption is kept because the English site attaches exactly this caption to exactly this file. |
| 4 | story `chalalan.recognition`: National Geographic Traveler 2002, Equator Prize UNDP 2008 | en/story/page.tsx:269-276; components/StructuredData.tsx:51-52 | Awards by name. Consistent across sources. |
| 5 | story `ventures.cita`: Vice President of CITA, twelve clinics in twelve cities | en/story/page.tsx:321-323 | Title and number. The English site says "Work that rarely appears in the speaker biography"; worth confirming before it is public in Israel. |
| 6 | FAQ "לאיזה גודל קהל?": "...במות ראשיות מול אלפי אנשים, כולל הבמה הראשית של כנס MDRT ב-2025." | en/faq/page.tsx:52 | Audience size, without numbers (sources disagree). |
| 7 | media `asSeenInTitle` "סיקרו את הסיפור:" + `heAsSeenIn` (nine outlet names) | data/clients.ts:23-31; en/media/page.tsx:54 | "As Seen In" names with no links on the English site. Several (Variety, The Hollywood Reporter) are likely film coverage; if the film is struck, these may go too. |
| 8 | story `ventures.cita`: "במשך שש שנים" | HE1 (2023): "הוא היה סגן נשיא ׳סיטא׳ במשך שש שנים" | From his own Hebrew text, not on the English site. HE4 (2019) dates the start to 1995; the year is not used. |
| 9 | story `ventures.cita`: "שעסק בטיפול בנפגעי סמים אופיאטים" | HE1 (2023): "מרכזי טיפול בנפגעי התמכרויות לסמים אופיאטים"; HE2/HE3 (2018), HE4 (2019): "הטיפול בנפגעי סמים אופיאטים (הרואין, מטדון וכו׳)" | From his own Hebrew text, not on the English site (which says addiction in general). His "מחלוצי/מחלוצות הטיפול" (pioneers) is not used. The English verb "helping establish" is kept over his "הקים" / "פתח". |
| 10 | story `ventures.cita`: "בישראל הקים את גלריית קולקטאקו לעיצוב פנים וחוץ." | HE4 (2019): "הקים את גלריית קולקטאקו לעיצוב פנים וחוץ" (HE2/HE3 2018: "גלריית קולקטאקו החדשנית לעיצוב פנים ונוף") | From his own Hebrew text, not on the English site. "החדשנית" dropped. The year and "returned with his family" (HE4) are left out. Is the gallery still open, and is this the spelling he wants? |
| 11 | story `ventures.album`: "הוא כתב גם ספר שני, "חוקי הג'ונגל", ספר תובנות שיצא בהוצאת כנרת זמורה ביתן." | HE4 (2019): "פרסם ספר תובנות בשם ׳חוקי הג׳ונגל׳ בהוצאת כנרת זמורה ביתן"; HE5 (2020) | From his own Hebrew text, not on the English site (which mentions the book in English only, data/posts.ts:265). HE5's "רבי מכר בארץ ובעולם" is not used. The `album` line moved from `draft()` to `ph()` for this. |

| 12 | home `proof.israelLine` "ובישראל: ועידת התיירות של כלכליסט, המועצה המקומית כפר כמא, מלון פסטורל כפר בלום." (review pass 2026-11-24; names only rows still on the story list); story `stage.israelTitle` "על במות בישראל" + `stage.israel[0]` "המועצה המקומית כפר כמא, ערב מלגות, 2025" | Census (`shared-mind/commons/2026-11-23_lucienne-to-vandam_hebrew-site-assets.md` §3): poster, OCR snippet, Drive `1Va70TUc6pznTV6BFRHvKl2DqoWlQQoyk`, 13.2.2025 | from a document in his files; not yet confirmed by Yossi; needs his word before launch. The story page shows the list above the community-talk offer |
| 13 | story `stage.israel[1]` "Nataraj, הרצאה, 2022" | Census §1 and §3: folder `_INDEX.md` (opened), talk to an Israeli audience at Nataraj, 2022-11-12 | from a document in his files; not yet confirmed by Yossi; needs his word before launch. Name kept in Latin: the census gives no Hebrew spelling |
| 14 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H4 | | |
| 15 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H6 | | |
| 16 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H3 | | |
| 17 | story `stage.israel[9]` "INSIDERS, מפגש קהילה" (review pass 2026-11-24; was "קהילת INSIDERS, אירוע קהילה"; INSIDERS renders in bdi) | Census §3: doc opened, Drive `1D_CrgSDKtN0Kog5lbPKihtakZMeTMFUHqe7b_9yGZiE`, doc dated 2019-08-08, event date not stated | from a document in his files; not yet confirmed by Yossi; needs his word before launch. No year (the event date is not stated); the co-speaker's name is left out |
| 18 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H5 | | |
| 19 | story `stage.israel[4]` "מלון פסטורל כפר בלום, הרצאה, 2019" (review pass 2026-11-24: one row shape, name, kind, year; was "מלון פסטורל, כפר בלום, הרצאה, 2019"); in `proof.israelLine` | his email, event confirmed by later correspondence (researcher, read-only, relayed by the controller 2026-11-24) | not yet confirmed by Yossi; needs his word before launch. No feedback quote from email is used (no consent; one is off the record) |
| 20 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H1 | | |
| 21 | story `stage.israel[6]` "ועידת התיירות של כלכליסט, הרצאה, 2018" (review pass 2026-11-24: kind of event added for one row shape); in `proof.israelLine`; home `israelVideo.title` "מהבמה בישראל" + `israelVideo.caption` "ועידת התיירות של כלכליסט, 2018"; videos `heVideos[12]` (YouTube `4nKdAjljNhU`) title "ועידת התיירות 2018", context "הרצאה בוועידת התיירות של כלכליסט, 2018." | YouTube, Calcalist channel, public title "ועידת התיירות 2018 - יוסי גינסברג"; embedded on gilataviv.co.il speaker page under "צפו בקטע מההרצאה" | spoken language not confirmed; Yossi to confirm and to approve use. Nobody has watched it: Yossi to watch it and approve it. Controller ruling 2026-11-24: it stays on the home page (public, on Calcalist's own channel, the title names him, the thumbnail shows him alone on stage as he looks today). No text says it is in Hebrew; the group heading is "בישראל" |
| 22 | media `heIsraelMedia[0]` "הפודקאסט של ערן שטרן" · 2021, "פרק בהשתתפות יוסי." (review pass 2026-11-24; was "יוסי התארח בפודקאסט.") | Census §4: podcast log, opened, Drive `1Am0XD-MmFZKXN14iShJyvKpQmNjihsQf`: Eran Stern podcast, 2 May 2021 (confirmed) | from a document in his files; not yet confirmed by Yossi; needs his word before launch. No link is known |
| 23 | media `heIsraelMedia[1]` ynet: "בחזרה מטואיצ'י", גרסת המסך הגדול: "טיול בפארק לעומת המציאות" (https://www.ynet.co.il/articles/0,7340,L-5124308,00.html) | his agent's public page (gilataviv.co.il), "מה אמרו בתקשורת" | headline copied from his agent's public page; the article itself was not opened; Yossi to approve. A published headline about the film, not our copy: the film-once test exempts it explicitly. With it the film appears twice on the site (see "For Yossi to decide" 8) |
| 24 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H7 | | |
| 25 | HELD BACK 2026-11-24, value now "": see "Held back until Yossi confirms", row H2 | | |
| 26 | Agents' contact details (added 2026-11-28, benchmark item 1): Rafi Agiv, phone `077-7140000`, email `office@rafiagiv.co.il`, no WhatsApp; Gilat Aviv, agency `agency` "סוכנות מרצים" (shown under her name; was "גילת אביב, סוכנות מרצים" until the fix of 2026-11-28, which repeated her name), phone and WhatsApp `052-9066775` (`972529066775`), email `info@gilataviv.co.il` | `data/he/agents.ts` agents[0], agents[1] (`phone`, `email`, `whatsapp`, `agency`) | Taken from the agent's own public business details; each agent to confirm before launch. Rafi: his business email signature. Gilat: her agency's public website contact details. `AGENT_CONTACTS_CONFIRMED = false` in the same file: while false the launch gate reports a blocker and enquiries go to the owner alone (`lib/contact.ts` recipientsFor). Set it to true only once both agents confirm; from then on each enquiry is also sent to the email of the agent the visitor chose in the form (since 2026-11-28). |

## Held back until Yossi confirms

Review ruling, 2026-11-24. Each value is now `""` in `data/he/` (keys and array positions kept, so the copy deck still maps them) and the page renders nothing for it. A test (`components/he/held-back.test.tsx`) fails if any of these names returns to a Hebrew page or data value. Each comes back only on Yossi's word.

| # | Was | Where | Why it is held back |
|---|---|---|---|
| H1 | "קיבוץ אלרום, הרצאה, 2019" (was Claim 20) | story `stage.israel[5]` | The only evidence is a private letter from an audience member, and the year was wrong. |
| H2 | "יוסי הוא גם שגריר רצון טוב של שלווה, ארגון שעוזר לילדים עם מוגבלויות." (was Claim 25) | story `stage.shalva` | Not on the allowed list; its source text touches his family. |
| H3 | "סינמה סיטי, הרצאה קצרה לאנשי המכירות, 2018" (was Claim 16) | story `stage.israel[8]`; was in home `proof.israelLine` | A film screening with a short talk; who the client was is unclear. |
| H4 | "חיל החינוך בצה"ל, הרצאה, 2019" (was Claim 14) | story `stage.israel[3]`; was in home `proof.israelLine` | Two sources disagree about which unit, and the order form shows a booking, not a delivered talk. |
| H5 | "Google ישראל, הרצאה, 2020" (was Claim 18) | story `stage.israel[2]`; was in home `proof.israelLine` | The agency noted in the same email thread that Google "is not public". Held until Yossi rules. Google stays in the client logo strip, which comes from the English site. |
| H6 | "גמלאי משרד ראש הממשלה, הרצאה, 2018" (was Claim 15) | story `stage.israel[7]` | In Israel this is commonly read as security-service retirees; that body may not want its events published. |
| H7 | ynet: "בחזרה מטואיצ'י לאוהל בחצר: בית של שורד" (was Claim 24) | media `heIsraelMedia[2].title` (the url stays in the data and is not rendered) | The article is about his home. |

## Proposals (Yossi's to decide)

| # | Item | Where | Note |
|---|---|---|---|
| 1 | The film sentence: "ב-2017 הספר הפך לסרט הוליוודי, Jungle, בכיכובו של דניאל רדקליף." | `data/he/story.ts` book.film | The only film sentence we wrote, but not the only mention: the first ynet headline on the media page (Claim 23) is also about the film. Striking this sentence leaves that headline, so the film stays on the site unless the headline goes too (see "For Yossi to decide" 8). |
| 2 | Keynote title "המפה נגמרה" for "The Map Has Run Out" | `data/he/keynotes.ts` [0].title | Based on the owner's new English name, not "From Survival to Legacy". The English data file still has the old title. |
| 3 | Keynote title "חוקי הג'ונגל" for "The Laws of the Jungle" | `data/he/keynotes.ts` [1].title | Also the name of his second book. Update 2026-11-24: his own Hebrew texts say a Hebrew edition exists, "ספר תובנות בשם ׳חוקי הג׳ונגל׳ בהוצאת כנרת זמורה ביתן" (HE4, 2019), and HE5 (2020) already used "״חוקי הג׳ונגל״" as a Hebrew talk title. That makes the name a strong fit in Israel. Note: in Hebrew "חוק הג'ונגל" is an idiom for lawlessness, the opposite of the talk's meaning. |
| 4 | Keynote title "הישרדות אמיתית, הישרדות מדומיינת" for "Real Survival vs Imaginary Survival" | `data/he/keynotes.ts` [2].title | A comma instead of "מול" reads more naturally in Hebrew. |
| 5 | Featured endorsement on the home page: John Zaharakis, American Express | `data/he/endorsements.ts` heFeaturedEndorsement | Chosen because he runs conferences and events, the same job as the reader. |
| 6 | His earlier Hebrew talk names, as material when he names the current three in Hebrew (the site keeps the three current keynotes; none of these replaces one) | `data/he/keynotes.ts` titles | From his own texts: **"הכוח לשרוד ולשגשג"**, subtitle "סודות הישרדות מהאמזונס להתמודדות עם מצבי לחץ ומשברים" (HE2, HE3 2018; HE4 2019), close to "Real Survival vs Imaginary Survival" and to the English "Power to Survive" framework page; **"הישרדות כפלטפורמה לשגשוג"** (HE4 2019, same talk); **"סודות יערות האמזונס להצלחה בעסקים"** / **"סודות מהאמזונס להצלחה בעסקים"**, subtitle "המעבר מחסך ותחרות לשפע וחדשנות" (HE2 2018; HE4 2019); **"מהישרדות לביצועי שיא"**, **"חוקי הטבע לשינויים מהירים במצבי משבר"**, **"ללמוד מהטבע איך להתאים את עצמנו לעולם החדש"** (HE5 2020, title options), the last close to "The Map Has Run Out"; **"״חוקי הג׳ונגל״: ממצבי הישרדות לביצועי שיא"** (HE5 2020), the name already proposed for keynote 2. |
| 7 | Talk benefits he wrote in Hebrew that could become keynote lines | `data/he/keynotes.ts` takeaways | HE4 (2019): "איך לאמן את המוח לצאת ממשברים", "איך מייצרים חוסן מנטלי כדי לעמוד בכל משימה" (used, keynote 2), "מינוף משאבים קיימים", "על אמונה כמקור כח". HE5 (2020): "למה דרווין טעה כשאמר שרק החזק שורד?", "מה עושים כשכולם ב-freeze", "2 הטעויות המרכזיות שבני אדם פועלים לפיהן (אין מספיק משאבים וצריך להתחרות)", "3 עקרונות לאדפטציה לעולם החדש". Not used where the English keynote does not carry the same point. |
| 8 | Main booking button: "בדיקת זמינות" (check availability) beside or instead of "הזמנת הרצאה" (book a talk) | `data/he/site.ts` bookingLabel; home, keynotes and story CTAs | Added 2026-11-28 from the benchmark (recommendation 14): availability is the agencies' dominant verb, and checking availability asks less of a visitor than booking. A wording test, the lowest priority. The label is unchanged; the WhatsApp opening line already asks about availability. |

## Conflicts on the English site (facts left out)

| Fact | Source A | Source B | What the Hebrew does |
|---|---|---|---|
| Length of the ordeal | "20 days" (data/keynotes.ts:34; en/faq/page.tsx:61 and many others) | "Three weeks alone" (en/story/page.tsx:93); "21 Days" (en/story/page.tsx:41); "21-day survival" (en/media/page.tsx:204) | No number of days anywhere in Hebrew. |
| Number of countries | "55+ Countries" (components/sections/DemoReel.tsx:35) | "more than 30 countries" (en/faq/page.tsx:65); "six continents" (en/faq/page.tsx:61) | No country count. |
| Audience range | "500 to 10,000" (en/page.tsx:37; en/keynotes/page.tsx:29) | "50 to 10,000+" (en/keynotes/page.tsx:162; en/faq/page.tsx:52) | FAQ uses the wording without numbers. |
| "Most Unforgettable Speaker" | "Voted Most Unforgettable Speaker" with no source (siteConfig.ts:39; en/story/page.tsx:576); "#1 Most Unforgettable Speaker" (en/story/page.tsx:481); "Most Unforgettable Speaker, The Sweeney Agency" (DemoReel.tsx:32); MDRT quote label "Most Unforgettable Speaker" (data/testimonials.ts:18) | Derek Sweeney: "TOP 5 LIST OF UNFORGETTABLE SPEAKERS" (data/testimonials.ts:194); "#2 Highest Rated Inspirational Speaker for Business, The Sweeney Agency, 2017" (StructuredData.tsx:55) vs "Top 10 Highest-Rated Inspirational Speakers" (DemoReel.tsx:33) | Left out entirely. |
| Response time to an enquiry | "within 24 hours" (en/faq/page.tsx:19; en/book-yossi) | "a proposal is returned within 48 hours" (en/faq/page.tsx:23) | No response time promised. |
| Book copies and languages | "1M+ / 20 Languages" (en/story/page.tsx:214-215) | "Published in 20+ languages" (en/media/page.tsx:115); "Millions of people worldwide read it" (en/story/page.tsx:191) | Not stated (the Israeli reader knows the book; brief keeps it short). |
| When he returned to the Amazon | "Ten years after the ordeal" (en/yossi/page.tsx:207) | "worked alongside them since the 1980s" (en/yossi/page.tsx:151) | No timing given for the return. |
| Lino Cambi land size | "Ten thousand square metres" (en/story/page.tsx:522) | "15,000 square meters" (en/yossi/page.tsx:274) | No size given. |
| Same endorser, two quote versions | Dee Knopp (data/keynotes.ts:67 vs data/testimonials.ts:260); Bert Wong, John Hennessey, Elmo de Alwis, Mark Wang (resultTestimonials vs testimonials) | | The Hebrew uses only the `testimonials` list version, and leaves out Dee Knopp and Bert Wong. |
| The speaker reel | `siteConfig.speakerReelId` "LCRjBVnQ5JM" (siteConfig.ts:85) | "bureau-branded reel (LCRjBVnQ5JM) removed" (data/videos.ts:9); the English home plays `/videos/speaker-reel.mp4` (DemoReel.tsx:24) | The Hebrew home plays the self-hosted reel; the YouTube id is not used. |
| Book languages, three ways | "20 Languages" (en/story/page.tsx:215) | "20+ languages" (en/media/page.tsx:115); "four languages" (en/amazon-survival-speaker/page.tsx:170) | Not stated. |
| Years on stage | "25 years of standing in front of people" (data/keynotes.ts:80) | "the four decades since" (en/page.tsx:33) | No count of years on stage. |
| Length of the relationship with the Uchupiamona | "a relationship built over four decades" (en/yossi/page.tsx:148) | first return "Ten years after the ordeal" (en/yossi/page.tsx:207) | No length given. |
| Flagship keynote name | "From Survival to Legacy" (data/keynotes.ts:29; en/page.tsx:33; en/faq/page.tsx:40) | owner's new name "The Map Has Run Out" (blog rename e086114) | Hebrew proposal follows the new name. |
| Keynote length | "Duration: 45-90 min" (en/keynotes/page.tsx:160); "45-90 Minute Keynote" (en/keynotes/[slug]/page.tsx:184) | "The standard keynote is 60 minutes" (en/faq/page.tsx:44); "Keynote (60 min)" (en/keynotes/page.tsx:27) | FAQ uses the FAQ's 60 minutes as the standard. Since 2026-11-28 the talk fact line (`keynotes.ts` heKeynotesPage.facts.length) says 60 minutes plus the optional 20-30 minute moderated conversation, which both pages state; the 45-90 range is left out. |
| Birth date | `birthDate: "1959-04-05"` (components/StructuredData.tsx:41) | Yossi's records: 25 April 1959 | Not used in Hebrew; the English structured data needs checking. |

## For Yossi to decide

| # | Item | Where | Note |
|---|---|---|---|
| 1 | "Before either concept had a mainstream name" | en/story/page.tsx:431-433; omitted from `data/he/story.ts` ventures.siliconValley | Controller ruling: artificial intelligence had a name long before 2013 and Israeli tech readers would catch it. The English site still makes the claim. |
| 2 | The free extra community talk ("Buy One, Give One") offered in Israel too | `data/he/story.ts` stage.give | Written as an offer to any organization that books him. Confirm it applies to Israeli bookings. |
| 3 | The Lino Cambi / South Crete passage | `data/he/story.ts` ventures.linoCambi | Whether a venture in progress belongs on the Israeli page. |
| 4 | Abe Peled (NDS) and Ron Yariv are Israeli | `data/he/endorsements.ts` | They could supply their own Hebrew wording instead of a translation. |
| 5 | Hebrew spellings for the musicians Avishai Barnatan and Amir Paiss | `data/he/story.ts` ventures.album | Kept in Latin until Yossi gives the spellings. |
| 6 | The endorsements page intro "מה אמרו מי שהזמינו אותו, ומי שישבו באולם." | `data/he/endorsements.ts` heEndorsementsPage.intro | It asserts that every endorser booked him or sat in the hall. Confirm, or soften. |
| 7 | Chris Varelas's title shown in English | `data/he/endorsements.ts` (roleEn) | Controller ruling; a Hebrew rendering needs Yossi's knowledge of the role. |
| 8 | The film appears twice on the Hebrew site | story `book.film` (Proposal 1); media `heIsraelMedia[1]`, the first ynet headline (Claim 23) | Keep both, keep one, or strike both. Striking the story sentence alone does not remove the film from the site. |
| 9 | Story page in the first person | `data/he/story.ts` | Added 2026-11-28. The benchmark finds first-person sites read as current. The page stays in the third person: the owner's call. |
| 10 | A link to the Hebrew edition of "בחזרה מטואיצ'י" from the story page | `data/he/story.ts` book | Added 2026-11-28 (benchmark recommendation 11). No URL exists on the English site or in the data; nothing added. Yossi to supply the publisher's or a bookshop's page if he wants the link. |
| 11 | An MDRT 2025 photo beside the story page's MDRT sentence | `data/he/story.ts` stage.scale | Added 2026-11-28. `public/images/stage/hero-2.jpg` (already the home keynotes image) shows a backdrop with partial lettering "RT M...", possibly MDRT; no photo shows the event, year or venue clearly, so none was placed. If Yossi confirms hero-2 is MDRT 2025, Miami Beach, it can go by the sentence with the caption "הבמה הראשית של כנס MDRT, מיאמי ביץ', 2025". |
| 12 | Superseded 2026-11-28 | | See the note under this table. |
| 13 | Superseded 2026-11-28 | | See the note under this table. |
| 14 | Superseded 2026-11-28 | | See the note under this table. |
| 15 | Format wording | `data/he/keynotes.ts` facts.formats; `data/he/faq.ts`; `data/he/booking.ts` | Added 2026-11-28 (review). The site says "באולם, מרחוק או בשילוב של השניים"; organisers commonly say "פרונטלי, מקוון או היברידי". |
| 16 | The pre-written WhatsApp line | `data/he/booking.ts` agentContact.whatsappText | Added 2026-11-28 (review). Whether it should say the visitor came from Yossi's site. |
| 17 | Jeunesse, Fuji Xerox, Sigma on the logo wall | `data/he/home.ts` heExtraClients | Added 2026-11-28 (review). The English testimonials data supports each: `data/testimonials.ts:25` `company: "Fuji Xerox"` (Bert Wong, CEO); `data/testimonials.ts:43` `company: "Jeunesse Global"` (Mark Wang, Executive President, Greater China & North America); `data/testimonials.ts:61` `company: "Sigma Pharmaceuticals"` (Elmo de Alwis, CEO and Managing Director). Yossi to confirm he wants them shown. |
| 18 | Random order of the two agents | `lib/he/agentOrder.ts`; booking page cards and form choice | Added 2026-11-28. Each visit sees the two agents in an order chosen at random and kept for the visit, so neither is always first. Yossi to say whether this is what he wants, or whether he prefers a fixed order (and which agent first). |
| 19 | RESOLVED 2026-11-28: No WhatsApp on Rafi's card | `data/he/agents.ts` agents[0].whatsapp | Resolved: Yossi gave Rafi's WhatsApp number (054-4583408); both cards now have every row. Was: added 2026-11-28. No WhatsApp number is known for Rafi's agency, so his card has no WhatsApp button (the row is kept empty so both cards are the same size). If Rafi has a WhatsApp number, he or Yossi supplies it. |
| 20 | RESOLVED 2026-11-28: "סוכנות" or "נציג" | `data/he/booking.ts` agents.*, intro, noscript, email.agentLabel; `data/he/faq.ts`; `data/he/legal.ts`; `data/he/thanks.ts` | Added 2026-11-28. The brief said "agencies", so the new copy says סוכנות; `data/he/glossary.md` lists "the agents" as הנציגים, and Rafi Agiv has no agency name on file. Yossi to choose the word. Resolved: סוכנות (סוכנויות המרצים), see "Review fixes: one word, the form link, the order" below. |
| 23 | With JavaScript off, the same agency is listed first | `lib/he/agentOrder.ts` | Added 2026-11-28 (review). The random order is drawn in the browser; without JavaScript the server's fixed order is shown (Rafi Agiv first, the order of `agents`). Expected and not fixed; Yossi to know it. |
| 24 | Each agency's website under its name | `data/he/agents.ts` agents[].agency | Added 2026-11-28 (review). Both cards show "סוכנות מרצים" under the name, which repeats the section heading "סוכנויות המרצים"; kept for now (owner, 2026-11-28: not now). Gilat's site is gilataviv.co.il (confirmed by the owner); Rafi's is to be confirmed by the owner. When both are known, show the website on both cards, in the same row. |

**Superseded 2026-11-28** (items 12 to 14). There is no default agent any more and no agent is hidden from another's visitors: both are shown equally on the booking page and the visitor chooses in the form (see "Two agents, equally"). An agent link only preselects that agent in the form, so the tag's lifetime (session storage, item 13) and "last link wins" (item 14) decide nothing more than which radio starts checked. **Superseded again the same day:** there are no link tags at all now (owner's decision, see "Review fixes: one word, the form link, the order"); nothing is preselected. Items 21 and 22 (direct booking, link preselection) were added and removed the same day: the owner answered both.

## From Yossi's own bios, not used, and why

His own words, verbatim (typos as in the original). Any of them can be overruled by Yossi. The design rule they hit is "show, do not claim; nothing that brags" unless another reason is given.

| # | His line | Doc | Why not used |
|---|---|---|---|
| 1 | "יוסי גינסברג הוא מרצה עסקי מצליח ובעל פרסום עולמי." | HE1 2023 | Self-description by reputation; the logos and endorsements say it. |
| 2 | "יוסי מרתק קהלים כבר למעלה מ20 שנה ברחבי העולם, בתאגידים והחברות המובילות בשוק." | HE1 2023 | Claim of effect, and the year count conflicts (see Conflicts). |
| 3 | "ההרצאות שלו מעוררות השראה ומחוללות שינוי עומק במנהיגות וצוותי חברות המשתמשות בשירותיו." | HE1 2023 | Claim of effect; the endorsements carry this. |
| 4 | "ליוסי שילוב של תכונות כמו כריזמה, היכולת לרתק קהל דרך סיפורים, הנגשת תובנות עומק ומתן השראה שאורכת חיים שלמים." | HE1 2023 | Self-praise. The storytelling point is used, in plainer words (story `stage.body`). |
| 5 | "סיפור חייו המרתק של יוסי גינסברג כולל את מסעו האפי באמזונאס." | HE1 2023 | "מרתק", "האפי": grandeur. "מסע" is kept. |
| 6 | "הוא בנה את כפר הנופש האקולוגי עטור הפרסים" / "עתיר הפרסים" | HE1 2023; HE2, HE3 2018; HE4 2019 | The awards are named instead (story `chalalan.recognition`). |
| 7 | "ובכך עזר להפוך את המאדידי לשמורת טבע העשירה בעולם ולהשפיע על חיים של מאות אלפי אנשים." | HE1 2023 | Ranking and an uncountable impact claim. His spelling מאדידי is kept. |
| 8 | "יוסי הוא יזם המתמחה בפרוייקטים אקולוגיים בעלי אימפקט חברתי." | HE1 2023 | Vague; the site names the projects instead. |
| 9 | "כאחד המרצים המבוקשים בעולם התאגידי" | HE1 2023 | Ranking (anti-goal in the design doc). |
| 10 | "יוסי חלק במה עם הגדולים בשמות כמו ביל קלינטון, ריצ׳ארד ברנסון, מלכת ירדן המלכה נור, סטיב באלמר מנכ׳ל מיקרוסופט, דר׳ ווין דייר, ועוד שמות רבים." | HE1 2023 | Name list of famous people; borrowed standing. |
| 11 | "יוסי עמד על במות תאגידיות גדולות מול 5 אלפים אנשים עבור בוקינג דוט קום, 3 איש עבור YPO" | HE1 2023 | Audience sizes for named companies, not on the English site; "3 איש" is a typo whose number is unknown. Could return as checked proof if Yossi confirms the numbers and the right to name them. |
| 12 | "הוא הרצה על במות טד מסםפר פעמים." | HE1 2023 | Not on the English site, no event named, not checkable as written. |
| 13 | "היחוד של יוסי היא יכולתו הממופלאה לרתק קהל ולהחזיק בהם כמכושפים" | HE1 2023 | Self-praise. |
| 14 | "יכולת זאת הפכה אותו בשנת 2019 למרצה שזכה בתואר ׳המרצה הכי בלתי נשכח בתעשיה׳." | HE1 2023 | Ranking, and the title's source and wording conflict on the English site (see Conflicts). |
| 15 | "הדרך האוטנתית הבלתי אמצעית שלו ממגנטת קהל ויוצרת אווירה של פתיחות ואמון, התמסרות והעצמה." | HE1 2023 | Claim of effect. |
| 16 | "מעט אנשים בעולם המערבי מכירים את יערות האמזונס כמו יוסי גינסברג" (and "כה עמוקות") | HE2, HE3 2018; HE4 2019 | Comparative claim about himself. |
| 17 | "בהרצאה עוצרת נשימה" / "עותקת נשימה" | HE2, HE3 2018; HE4 2019 | Praises his own talk. |
| 18 | "שלעיתים קרובות מניעים תהליכים מחוללי תפנית ואף משני חיים אצל קהל השומעים" / "למסע בלתי נשכח ואף משנה חיים" | HE2, HE3 2018; HE4 2019 | Claim of effect ("life-changing"). |
| 19 | "והקהל נישא על כנפי המילים שלו למסע חוויתי שלעולם לא יישכח." | HE2 2018 | Claim of effect. "יוסי הוא מספר סיפורים", the first half, is used. |
| 20 | "הקהל שמגיע לשמוע את יוסי לעולם לא שוכח את האירוע ואת החוויה." / "לא אחת אנשים חווים חוויה מכוננת ואף משנת חיים." | HE2 2018 | Claim of effect. |
| 21 | "כיון שיוסי מדבר מהלב דברים נכנסים אל הלב" / "יוסי חש את הקהל ויודע להעביר בהתאם את המסרים הנכונים" | HE2 2018 | Not boastful, and close to his voice; left out only to keep `stage.body` short. A good candidate for him to bring back. |
| 22 | "במהלך שלוש שנים של חיים בלב היער, יוסי חקר ולמד את סודות ההשרדות האמזוניים והתובנות שלו מהפכניות." | HE2 2018; HE4 2019 | "מהפכניות" (revolutionary) brags. |
| 23 | "חברות ענק ברחבי העולם הם חוג הלקוחות של יוסי." / "תאגידי ענק ברחבי העולם מארחים את יוסי" / "בין לקוחותיו החברות הגדולות והמובילות בעולם" | HE2, HE3 2018; HE4 2019 | Claim; the named logos say it. |
| 24 | "כמרצה בינלאומי הוא נחשב בין החמישה המובילים בעולם היום" | HE2, HE3 2018 | Ranking. |
| 25 | "בסקר שנערך לאחרונה על ידי אחד ממשרדי המרצים המובילים בצפון אמריקה דורג יוסי בין חמשת המרצים העסקיים הנזכרים ביותר. ההרצאות של יוסי הופכות לשיחת היום של הכנס." | HE4 2019 | Ranking with an unnamed source; the English site's versions conflict (see Conflicts). |
| 26 | "סיפור ההשרדות שלו הפך לקלסיקה ואף לתופעת קאלט בארץ ובעולם." | HE2, HE3 2018; HE4 2019 | "בעולם" overreaches; the Israeli cult status is used (story `book.body`). |
| 27 | "וזכה למעמד רב מכר בינלאומי" / "שני ספרים שהיו לרבי מכר בארץ ובעולם" | HE2, HE3 2018; HE4 2019; HE5 2020 | Sales claim; and the English site's copies figure is not used either. |
| 28 | "יחד הם בנו את צ׳אלאלאן כפר נופש אקולוגי ששינה את מודעת השבטים באמזונס ונתן השראה לעולם כולו." | HE3 2018; HE4 2019 | The first half is used; the second is grandeur. |
| 29 | "מתוך תחושת הישרדות אמיתית נולד מיזם משגשג שהפך למודל עסקי והשראה לפיתוח קהילות אקולוגיות שגדלות גם היום ברחבי העולם." | HE4 2019 | Unverified claim of influence. |
| 30 | "הוא איש עסקים בינלאומי בעל חזון" / "יוסי חי חיים עשירים מחוץ לאמזונס" / "איש בעל חיים מרתקים ועשירים הרבה יותר מסיפורו המפורסם" | HE2, HE3 2018 | Self-praise. The site shows the ventures instead. |
| 31 | "הוא מחלוצי הטיפול בנפגעי סמים אופיאטים" / "מחלוצות הטיפול הרפואי" | HE2, HE3 2018; HE4 2019 | "Pioneer" is a claim; the opiate focus itself is used (stamped). |
| 32 | "גלריית קולקטאקו החדשנית" | HE2, HE3 2018 | "חדשנית" is on the never-use list. The gallery is used (stamped). |
| 33 | "בשנת 2013 יוסי הקים מיזם טכנולוגי תחת השם בלינק שזכה להערכה רבה בסיליקון וואלי" (link to TechCrunch) | HE4 2019 | Acclaim claim; CLAUDE.md: no TechCrunch mentions. 2013 matches the English site and is already there. |
| 34 | "יוסי גינסברג, אחד מהמרצים המפורסמים והמבוקשים ביותר בעולם, ... האיש שסיפורו כבש את הוליווד" | HE5 2020 | Ranking. |
| 35 | "אשר פיתח תאוריות מוכחות וכלים" | HE5 2020 | "Proven" is unverified. |
| 36 | "בשנים האחרונות יוסי הרצה על הבמות הגדולות בעולם" | HE5 2020 | Claim, unfinished in his draft ("להשלים"). |
| 37 | "רוב האנשים היו מייחסים למסע שכזה תיוג של אירוע טראומטי, בעוד שיוסי מצא את הדרך להבין שהמסע הזה הוא רק ההקדמה לשליחות שלו." | HE4 2019 | Not boastful, and on-message for a reintroduction; not used because no existing string carries this idea. Listed under Suggested additions in the voice report. |
| 38 | "יוסי ... נאלץ לפתח יכולות שלעיתים נדמה שאפילו הצליחו לעקוף את חוקי הטבע." | HE4 2019 | Grandeur. |
| 39 | Where he lives: "הוא מחלק את חייו בין אוסטרליה לישראל" / "כיום הוא מחלק את חייו בין אוסטרליה לישראל" / "בשנת 2008 חזר עם משפחתו לישראל" | HE2, HE3 2018; HE4 2019 | Stale and private; the site says nothing about where he lives. |
| 40 | Family: "אב לילדה עם צרכים מיוחדים בעצמו וכן לעוד שתי בנות ובן" / "אב לארבעה ילדים" | HE2, HE3 2018; HE4 2019 | Family is private. |
| 41 | "הוא גם שגריר של רצון טוב של ארגון שלווה שעוזר לילדים עם מוגבלויות." | HE2, HE3 2018 | USED since 2026-11-24 as a draft claim (Claims row 25, story `stage.shalva`), without the family line. |
| 42 | "הוא יזם טכנולוגי שפעל בסיליקון ואלי, רמאללה ותל אביב בפיתוח אפלקציות מתקדמות." | HE2, HE3 2018 | Ramallah and Tel Aviv are not on the English site and nothing names what was built; not concrete enough. |
| 43 | "ספרו ׳בחזרה מטואיצ׳י׳ מעולם לא יצא מדפוס בישראל במשך למעלה משלושים שנה" / "עדיין מודפס ונמכר" | HE2, HE3 2018; HE4 2019 | True as of 2018 by his account, but about the book rather than what came after, and needs a current check. The cult-status line is used instead. |
| 44 | "הדיסקברי צ׳אנל הפיק סרט דוקומנטרי מצליח המבוסס על הספר" | HE2, HE3 2018; HE4 2019 | "מצליח" brags; and the English site calls it a dramatised series episode, not a documentary film (see Conflicts). The media page keeps the English description. |
| 45 | "יוסי ... שם התמודד עם הישרדות אישית במהלך טיול שאחרי הצבא" | HE5 2020 | Not boastful and very Israeli; left out because it is about the book's time, which the site keeps to one paragraph. Yossi may want it in `book.body`. |
| 46 | "ספרו ... תורגם ל20 שפות" / "לעשרים שפות" | HE1 2023; HE2, HE3 2018; HE4 2019 | Languages conflict on the English site (see Conflicts). |
| 47 | Talk-mechanics lines: "איך נלחם בנמרים ובנמלים טורפות" / "בנחשים ובנמלים טורפות", "איך חייו נצלו בזכות הזיות", "ניסים של ממש שהתרחשו בגלוי" | HE3 2018; HE4 2019 | Content of the old talk, and his two versions disagree (tigers vs snakes); the English site has a jaguar. |

## Conflicts between Yossi's Hebrew texts and the English site

None of these is used on the Hebrew site. Both sides quoted.

| Fact | His Hebrew texts | English site | What the Hebrew does |
|---|---|---|---|
| Number of albums | "הוציא שני תקליטים" (HE1 2023); "הפיק שני אלבומי מוסיקה" (HE2, HE3 2018) | One album: "In 2008, Yossi released an album of world music" (en/story/page.tsx:394) | Keeps the one album the English site names; no count. |
| Years on stage | "כבר למעלה מ20 שנה", "למעלה מעשרים שנות נסיון" (HE1 2023) | "25 years of standing in front of people" (data/keynotes.ts:80); "the four decades since" (en/page.tsx:33) | No count of years on stage. |
| Length of the ordeal | "שלושה שבועות" (HE3 2018, HE4 2019); "21 ימים" (HE5 2020) | "20 days" (data/keynotes.ts:34 and many); "Three weeks alone" (en/story/page.tsx:93); "21 Days" (en/story/page.tsx:41) | No number of days. |
| Book languages | "תורגם ל20 שפות" (HE1 2023), "לעשרים שפות" (HE2-HE4) | "20 Languages" (en/story/page.tsx:215); "20+ languages" (en/media/page.tsx:115); "more than 30 languages" (data/posts.ts); "four languages" (en/amazon-survival-speaker/page.tsx:170) | Not stated. |
| "Most unforgettable speaker" | "בשנת 2019 ... ׳המרצה הכי בלתי נשכח בתעשיה׳" (HE1 2023); "דורג ... בין חמשת המרצים העסקיים הנזכרים ביותר" (HE4 2019); "בין החמישה המובילים בעולם" (HE2, HE3 2018) | "#1 Most Unforgettable Speaker" (en/story/page.tsx:481); "TOP 5 LIST OF UNFORGETTABLE SPEAKERS" (data/testimonials.ts:194); "#2 Highest Rated Inspirational Speaker for Business, The Sweeney Agency, 2017" (StructuredData.tsx:55) | Left out entirely. |
| When he returned to the Amazon | "בשנת 1992 יוסי חזר לאמזונס" (HE4 2019) | "Ten years after the ordeal" (en/yossi/page.tsx:207), i.e. about 1991; "worked alongside them since the 1980s" (en/yossi/page.tsx:151) | No timing given. |
| Ambassador of the tribe | "והוא שגריר שבט האוצ׳ופימונס בעולם כיום" (HE2, HE3 2018); "ומכהן עד היום כשגריר השבט בעולם" (HE4 2019) | "In 2025, the Uchupiamona Nation formally appointed Yossi Ghinsberg as their Ambassador to the World." (en/yossi/page.tsx:148) | Keeps the English 2025 formal appointment, in his words ("שגריר שבט האוצ'ופיאמונס בעולם"). Yossi to say whether the title was informal before 2025. |
| What the Discovery Channel made | "הדיסקברי צ׳אנל הפיק סרט דוקומנטרי ... המבוסס על הספר" (HE2-HE4), linked to youtu.be/vkRpxW78Zic (HE4) | "I Shouldn't Be Alive", "Season 1, Episode 3", "dramatised" (en/media/page.tsx:235-246), linked to youtube.com/watch?v=myPx-zAA_1Q | Keeps the English description and link. |
| CITA's role in the clinics | "הקים 12 מרכזי טיפול" (HE1 2023); "פתח שנים עשר מרכזי גמילה ושיקום ברחבי העולם" (HE2-HE4) | "helping establish twelve clinics in twelve cities" (en/story/page.tsx:321-323) | Uses the English "עזר להקים", his "מרכזי גמילה ושיקום". |
| CITA, spelled | "׳סיטא׳" (HE1 2023); "חברת סיטה" (HE4 2019) | "CITA, the Center for Research and Treatment of Addiction" | Kept in Latin, CITA. |
| Collectaco, what it designs | "לעיצוב פנים ונוף" (HE2, HE3 2018) | "לעיצוב פנים וחוץ" (HE4 2019); not on the English site | Uses his newer wording, stamped. |
| His age and the trip | "במהלך טיול שאחרי הצבא" (HE5 2020) | "Yossi Ghinsberg was 22" (en/story/page.tsx:108) | Not a conflict; noted only because the site does not use the army detail. |


## Photo change, 2026-11-24 (Yossi's instruction)

Yossi: the stage photo `stage/on-stage.jpg` is dated, "with hair on my head, I haven't looked like that at least 10 years".
- Home hero now uses `stage/carousel-4.jpg` (viewed: Yossi on stage, bald, short grey beard, greenish jacket, head microphone, smiling, finger raised; "EXPO ONE" on the screen behind).
- Story page, stage section, now uses `stage/carousel-5.jpg` (viewed: a very large dark hall full of people; Yossi centre stage under a big screen showing a "Real Survival vs Imaginary Survival" slide; his figure on two side screens; "JEUNESSE EXPO ONE" on the stage front).
- The caption "כנס ASPIRE, ICE קרקוב, 2017. 2,000 משתתפים" is removed with the old photo, so Claim 3 above no longer appears on the Hebrew site. No caption was written for the new photo: the event and year are not verified.
- English site, not changed: `en/story/page.tsx:453-458` still shows `on-stage.jpg` captioned ASPIRE, Krakow, 2017. If the photo is more than ten years old, that caption cannot be right. For Yossi to rule.


## Complete pass, 2026-11-24

Owner's instruction: "complete all pages with the text you have. I'll edit later." The launch gate still blocks; what changed is how the draft looks.

### Was stamped on the page until 2026-11-24

These rows showed a ⟦טיוטה⟧ stamp in the page text (`ph()`). Their text is unchanged; they are now `draft()` and the sticky banner marks the site. They are still claims or proposals, listed above.

| File | Key path | Kind |
|---|---|---|
| data/he/home.ts | heHome.proof.title | Claim 1 |
| data/he/story.ts | heStory.book.film | Proposal 1 |
| data/he/story.ts | heStory.stage.scale | Claim 2 |
| data/he/story.ts | heStory.chalalan.recognition | Claim 4 |
| data/he/story.ts | heStory.ventures.cita | Claims 5, 8, 9, 10 |
| data/he/story.ts | heStory.ventures.album | Claim 11 |
| data/he/keynotes.ts | heKeynotes[0].title | Proposal 2 |
| data/he/keynotes.ts | heKeynotes[1].title | Proposal 3 |
| data/he/keynotes.ts | heKeynotes[2].title | Proposal 4 |
| data/he/media.ts | heMediaPage.asSeenInTitle | Claim 7 |
| data/he/faq.ts | heFaq[5].a | Claim 6 |

### New strings (sources)

| File, key | Hebrew | Source | Type |
|---|---|---|---|
| keynotes `heKeynotesPage.workshopTitle` | יום סדנה מלא | en/keynotes/page.tsx:175 "The full-day workshop." | fact |
| keynotes `heKeynotesPage.workshopBody` | הרצאה סוחפת אולם לשעה. ביום שלם אנשים עוברים תהליך שנשאר איתם. לארגונים שרוצים יותר מהרצאה, יוסי בונה ומנחה יום סדנה סביב התוצאה שאתם רוצים להשיג, במשרדים שלכם או מחוצה להם. ... אחרי תדריך מעמיק. (review pass 2026-11-24; was "הרצאה מזיזה אולם לשעה. יום שלם מעביר אנשים דרך משהו שהם לא שוכחים. ...") | en/keynotes/page.tsx:178-182 "A keynote moves a room for an hour. A full day moves people through something they don't forget." / "For organisations that want more than a talk, Yossi designs and leads a workshop built around the outcome you are after. On premises or off-site. The length, the location, and the shape are decided with you, after a deep brief." | fact |
| keynotes `heKeynotesPage.workshopFit` | מתאים לימי הנהלה, לכנסי מכירות ולצוותים שעוברים שינוי. (review pass 2026-11-24; was "...לכנסי פתיחה של צוותי מכירות, ולצוותים...") | en/keynotes/page.tsx "Best for:" "Leadership offsites... Sales kickoffs... Culture work for teams going through change." | fact |
| booking `form.errors.summaryOne` / `summaryMany` | יש שדה אחד שצריך לתקן. / יש {count} שדות שצריך לתקן. | none | interface |
| booking `form.honeypotLabel` | לא למילוי | none (label of the hidden anti-spam field; aria-hidden, people never see it) | interface |
| home `proof.israelLine`, `israelVideo.*`; story `stage.israelTitle`, `stage.israel[*]`, `stage.shalva`; videos `heVideos[12]`; media `heIsraelMedia[*]` | see Claims 12-25 | see Claims 12-25 | CLAIM |

Not added: the "one talk, and one for the community" offer on the keynotes page (it is on the English /yossi page, not the English keynotes page; it stays on the story page).

### Changed strings

videos `heVideosPage.intro`, `metaDescription`, `hebrewHeading`, `englishHeading`, `englishNote` (see the Videos table); legal `accessibility.missingTitle` and `privacy.missingTitle` "פרטים שחסרים" → "פרטים שעוד יושלמו" (the counsel list is now a plain list under this heading, not dashed boxes); legal `accessibility.measures[3]` → "לכל שדה בטופס יש תווית. שגיאות מוצמדות לשדה שלהן, ומעל הטופס מוכרזת שורה אחת שמסכמת כמה שדות צריך לתקן." (matches the new error summary).

### Review pass, 2026-11-24 (changed and new strings)

home `proof.israelLine`, `hero.imageAlt`; story `stage.israelTitle` "על במות בישראל", `stage.israel[4]`, `[6]`, `[9]` (one row shape); media `heIsraelMedia[0].title`, `heMediaPage.metaDescription`, `heMediaPage.intro`; keynotes `heKeynotesPage.workshopBody`, `workshopFit`; videos `heVideosPage.englishNote`; legal privacy line "ולנציג של יוסי בישראל שמטפל בפנייה." (was "ולנציג המטפל בפנייה, כשפרטיו יוגדרו."). New: site `meta.ogDraftPrefix` "טיוטה: " (interface; put before every Open Graph and X title until `HE_LIVE=1`; the tab title has none). The layout's default share description is now home `metaDescription` (it says Hebrew and English), not `meta.description`. Held back (value ""): see "Held back until Yossi confirms". Story `stage.imageAlt` checked: no words about his appearance, unchanged.

### Cleared strings (value "", the page renders nothing for them)

home `hero.footagePlaceholder`; keynotes `heKeynotesPage.empty`; videos `heVideosPage.empty`; endorsements `heEndorsementsPage.empty`; media `heMediaPage.israelPlaceholder`, `heMediaPage.empty`; faq `heFaqPage.empty`; site `footer.contactPlaceholder`.

### Census items left out, and why

| Item | Why |
|---|---|
| Harel (insurance) | deck filename only |
| Talkhouse Tel Aviv | filenames only, language unknown |
| "Mizrachi keynote", 200 bank managers | snippet only, client not confirmed, upcoming/unclear |
| Longevity conference lecture | not opened |
| Elta | upcoming (scheduled 30 Nov 2026), from the design doc, not delivered |
| Shalva (as a client, 2019 deck) | deck filename only; his ambassador role is used instead (Claim 25) |
| Jungle pre-premiere and screenings (Ramat Gan, Hod Hasharon, Modiin, 2018) | film events; the film is mentioned once only |
| Ohad the Nomad (booked), Radio Tel Aviv with Guri Alfi (booked) | booked, not confirmed as aired |
| Shark Tank Israel (agreement signed; home-take video) | not confirmed as aired; brief says leave out |
| Hebrew print interview (COVID period) | outlet and interviewer not named; text reversed |
| All footage in census §1 | none played; only the Calcalist clip (public, titled) is used, from the controller's message |
| Hebrew endorsements | census found none |

## Israeli list removed; full client logo set, 2026-11-28 (Yossi's instruction)

Yossi: "the list is very weak - omit it all together and upload all the logos of all the international organizations as most of them are known and present in Israel."
- The "על במות בישראל" list on the story page, its heading, and the "ובישראל: ..." line on the home page are blank and render nothing. Claims about Kfar Kama, Nataraj, Pastoral Hotel, the Calcalist conference (as a list row) and INSIDERS no longer appear as list items. The Calcalist video stays on the home and videos pages.
- The home proof strip now shows all twelve organisations in the English client list (`data/clients.ts`): Google, Apple, Microsoft, Coca-Cola, BMW, American Express, Citibank, BP, General Motors, MDRT, All Blacks, Singularity University. BP, MDRT, All Blacks and Singularity University were previously left out because the English FAQ sentence did not name them; they are on the English site's own logo wall.
- Three more logos whose files are in `public/images/clients` but which the English list does not include: Jeunesse, Fuji Xerox, Sigma. Each file was viewed. Evidence on hand: Jeunesse appears on the stage in his own photos (Expo One); Fuji Xerox appears on his own client slide (`stage/logo-wall-stage.jpg`); Sigma has a logo file only. **For Yossi to confirm:** that each of the three is a client he wants shown.
- His client slide (`stage/logo-wall-stage.jpg`) shows further logos for which the site has no logo file: Philips, P&G, IBM, Telstra, Hilton, Olympus, HP, Nokia, RE/MAX, AXA, Bayer, Bristol-Myers Squibb, AMP, Nikken, YPO. Not added; listed for Yossi.

## Benchmark changes, 2026-11-28

From the benchmark of Israeli speakers' sites (`reports/Israeli speaker sites benchmark.md` in the main repo, sections "The draft against the benchmark" and "Recommendations"). No other site's wording was used; every line below was written fresh. All values are `draft()`.

### New strings (sources)

| Key | Hebrew | English gloss | Source | Type |
|---|---|---|---|---|
| `data/he/agents.ts` agents[1].agency | סוכנות מרצים (first draft "גילת אביב, סוכנות מרצים" repeated her name under her name) | Speakers' agency | her agency's public website (Claim 26) | fact |
| `data/he/booking.ts` agentCard.whatsappLabel | שליחת הודעה בוואטסאפ | Send a WhatsApp message | none | interface |
| `data/he/booking.ts` agentCard.newWindow | נפתח בחלון חדש | Opens in a new window | none | interface (screen readers) |
| `data/he/booking.ts` agentContact.whatsappText | שלום, אשמח לבדוק זמינות להרצאה של יוסי גינסברג. | Hello, I would like to check availability for a talk by Yossi Ghinsberg. | none; written fresh | interface (pre-filled WhatsApp line) |
| `data/he/booking.ts` agentContact.callAria | התקשרות ל{name} | Call {agent name} | none | interface (accessible name, mobile bar) |
| `data/he/booking.ts` agentContact.whatsappAria | הודעת וואטסאפ ל{name} | WhatsApp message to {agent name} | none | interface (accessible name, mobile bar) |
| `data/he/booking.ts` quoteNote | המחיר משתנה לפי סוג האירוע, המיקום והפורמט, וכל הצעת מחיר נבנית לאירוע עצמו. (review wording 2026-11-28; shown between the agent card and the form) | The fee varies with the type of event, the location and the format, and each quote is built for the event itself. | en/faq/page.tsx:23 ("Speaker fees vary by format, location, and event type ... a tailored proposal"); en/faq/page.tsx:31 (in-person, virtually, hybrid); en booking form fields (date, location, audience size, format: components/sections/BookingForm.tsx:282-385) | fact; no reply time (see Conflicts: 24 vs 48 hours) |
| `data/he/keynotes.ts` heKeynotesPage.facts (all rows below) | shown once, in one block above the three talks (review 2026-11-28), since the facts are the same for all three | | | |
| `data/he/keynotes.ts` heKeynotesPage.facts.lengthLabel / length | אורך / 60 דקות, ואפשר להוסיף שיחה מונחית של 20 עד 30 דקות | Length / 60 minutes, and a 20 to 30 minute moderated conversation can be added | en/faq/page.tsx:44; en/keynotes/page.tsx:27, 34 (both: 60 minutes standard; keynote + 20-30 minute moderated conversation). The 45-90 range (en/keynotes/page.tsx:160) is left out, see Conflicts | fact |
| `data/he/keynotes.ts` heKeynotesPage.facts.languagesLabel / languages | שפה / עברית או אנגלית | Language / Hebrew or English | en/keynotes/page.tsx:161 ("Languages: English, Hebrew") | fact |
| `data/he/keynotes.ts` heKeynotesPage.facts.formatsLabel / formats | פורמט / באולם, מרחוק או בשילוב של השניים | Format / in the room, remote, or a mix of the two | en/faq/page.tsx:31 ("in-person, virtually, and in hybrid formats"); en/keynotes/page.tsx:160-161 | fact. Technical needs: the English site states none, so none are given |
| `data/he/keynotes.ts` heKeynotesPage.eventsLabel / events | סוגי אירועים / כנסים, הרצאות מליאה ואירועי מנהלים (review wording 2026-11-28; shown once above the talks, with the facts) | Event types / conferences, plenary talks, executive events | en/book-yossi/page.tsx:10 ("keynote, conference, or leadership event"); en/keynotes/page.tsx:29 ("main-stage plenary audiences"). One shared line: the English data names no event type per talk (its `bestFor` lists industries, already in `forWhom`). Leadership offsites and sales kickoffs are named for the workshop only and stay in `workshopFit` | fact; no season, holiday or wartime framing |
| `data/he/faq.ts` heFaq[8] q / a | איך נקבע המחיר? / המחיר משתנה לפי סוג האירוע, המיקום והפורמט: באולם, מרחוק או בשילוב של השניים. כל הצעת מחיר נבנית לאירוע עצמו. כדי לקבל הצעת מחיר, כתבו לנו בטופס ההזמנה מה סוג האירוע, מה התאריך, כמה משתתפים צפויים, איפה הוא מתקיים ובאיזה פורמט. | How is the fee set? / The fee varies with the type of event, the location and the format: in the room, remote or hybrid. Each quote is built for the event itself. To get a quote, write in the booking form the type of event, the date, how many people are expected, where it takes place and in what format. | en/faq/page.tsx:23 ("Speaker fees vary by format, location, and event type ... a tailored proposal"); English booking form fields (date, location, audience size, format) | fact; no number and no reply time (English: 24 vs 48 hours). Appended last so existing rows keep their index |
| `data/he/home.ts` reel.duration | אורך: דקה ורבע. (review wording 2026-11-28; was "אורך: 1:15 דקות.") | Length: a minute and a quarter. | measured: `ffprobe` on `public/videos/speaker-reel.mp4`, 75.32 seconds (2026-11-28) | fact. The reel's caption names no event or year: the English site calls it only "the Reel" (components/sections/Hero.tsx:88; DemoReel.tsx:15) |

### Changed strings

| Key | Was | Now | English gloss | Why |
|---|---|---|---|---|
| `data/he/home.ts` proof.title | בין הארגונים שבהם הרצה | בין הארגונים שיוסי הרצה בהם ברחבי העולם (review wording 2026-11-28; first draft "ארגונים מרחבי העולם שהזמינו אותו להרצות") | Among the organisations around the world where Yossi has spoken | Benchmark item 6: unlabelled, an Israeli reader takes the strip for a local client list. Same logos (English client list plus the three extras, Claim 1); no count |

### Checked, no change

- **Calcalist video caption (item 5).** Home `israelVideo.caption` "ועידת התיירות של כלכליסט, 2018" and videos `heVideos[12].context` "הרצאה בוועידת התיירות של כלכליסט, 2018." already carry the same event and year. The YouTube video's length is not known, so none is stated.
- **MDRT 2025 photo (item 7).** The story page sentence (`stage.scale`) stays as it is. Every photo in `public/images/stage` was opened (contact sheet in `.superpowers/sdd/2026-11-23-hebrew-site-implementation/contact/sheet.png`). None is captioned MDRT on the English site and none clearly shows MDRT 2025: `hero-2.jpg` shows a pink and gold stage with a partial backdrop reading "RT M..." (crop in the same folder), which may be MDRT but shows no year or venue. No photo was placed; see "For Yossi to decide".
- **Hebrew edition of the book (item 10).** Neither the English site nor `data/` holds a URL for the Hebrew edition of "בחזרה מטואיצ'י". Nothing added; see "For Yossi to decide".

### Fix: no agent identity in server HTML (2026-11-28)

**Superseded the same day** by "Two agents, equally" below: both agents are now in the server HTML.

The booking card and the mobile bar's call and WhatsApp buttons render only in the browser, after the agent tag is read; server HTML names no agent. No string changed except `agents[1].agency` (above).

### Review fixes (2026-11-28)

| Key | Hebrew | English gloss | Source / note |
|---|---|---|---|
| `data/he/booking.ts` noscript (new) | כדי לשלוח את הטופס ולראות את פרטי הנציג, יש להפעיל JavaScript בדפדפן. | To send the form and see the agent's details, turn on JavaScript in the browser. | interface; inside `<noscript>` in the agent card's slot |
| `data/he/booking.ts` form.fields.message.placeholder (changed) | מה האירוע, באולם או מרחוק, ומה חשוב לכם שיקרה בו (was "מה האירוע, ומה חשוב לכם שיקרה בו") | What the event is, in the room or remote, and what matters to you that happens in it | interface; the form has no format field and the FAQ asks visitors to give the format |


## More client logos, 2026-11-28 (Yossi's instruction)

Yossi, on the organisations shown on his own client slide (`stage/logo-wall-stage.jpg`): "The internationally recognized ones do insert but Nikken, AMP, and Telstra are not known in Israel - omit."
- Added to the home logo wall: IBM, HP, Philips, Nokia, P&G, Hilton, AXA, Bayer, Bristol Myers Squibb, Olympus, RE/MAX. Source for each being a client: his own client slide, by his instruction. Logo tiles: PNG renderings of the companies' logo files on Wikimedia Commons (`Philips logo new.svg`, `P&G logo.svg`, `IBM logo.svg`, `HiltonHotelsLogo.svg`, `Olympus Corporation logo.svg`, `HP logo 2012.svg`, `Nokia wordmark.svg`, `REMAX logo.svg`, `AXA Logo.svg`, `Logo Bayer.svg`, `Bristol-Myers Squibb logo (2020).svg`), each viewed, placed on a white tile in `public/images/clients/`.
- Not added: Nikken, AMP, Telstra (his instruction). YPO: no real logo file exists; `public/images/logos/ypo.svg` is typed text, not the organisation's mark. Waiting for a real logo from Yossi.
- The wall now shows 26 organisations. These logos are the companies' trademarks, shown to say he has spoken for them.

## Two agents, equally, 2026-11-28 (Yossi's instruction)

Yossi: "have to place my two agents separately but equally, allow the client which agent to choose".

What changed:
- Booking page: both agents' cards, always, side by side from tablet width and stacked on a phone, same size and structure, neither styled as primary (the WhatsApp button is an outline, not a gold fill). Each card: Hebrew name, agency line, phone, email, and a WhatsApp button where a number exists. Rendered on the server, so they are readable without JavaScript.
- Order: chosen at random once per visit and kept in session storage (`lib/he/agentOrder.ts`); the fixed order (Rafi, then Gilat) when storage is unavailable. A tiny inline script in the Hebrew layout's head applies it before the first paint, and the page then reorders the elements themselves so keyboard and screen-reader order match.
- Form: a required choice at the top, "למי לשלוח את הפנייה?", the two names in the cards' order, none preselected. An agent link (`?a=rafi`, `?a=gilat`) only preselects that agent; both cards still show. (Superseded 2026-11-28: no link tags; `?a=` is ignored and nothing is preselected.)
- Server: a Hebrew enquiry must name a known agent; missing or unknown is refused (400), never sent to a default. `DEFAULT_AGENT_TAG` removed. Recipients unchanged in rule: Yossi alone while `AGENT_CONTACTS_CONFIRMED` is false; Yossi plus the chosen agent once true. The subject tag and the email's first row follow the chosen agent.
- Mobile bar: the booking button alone.
- Home page: no agent names (unchanged).

| Key | Hebrew | English gloss | Note |
|---|---|---|---|
| `data/he/booking.ts` intro (changed) | אפשר לפנות ישירות לסוכנות שאתם מעדיפים, או למלא את הטופס ולבחור בו למי לשלוח את הפנייה. (was "ספרו לנו על האירוע ונחזור אליכם.") | You can contact the agency you prefer directly, or fill in the form and choose in it whom to send the enquiry to. | interface |
| `data/he/booking.ts` agents.title (new) | הזמנה דרך סוכנות | Booking through an agency | interface; heading above the two cards |
| `data/he/booking.ts` agents.line (new) | ההרצאות של יוסי בישראל מוזמנות דרך אחת משתי סוכנויות. אפשר לפנות לזו שאתם מעדיפים. | Yossi's talks in Israel are booked through either of two agencies. You can contact whichever you prefer. | owner's instruction |
| `data/he/booking.ts` agentCard.title (retired) | "" (was "הפנייה תטופל על ידי") | (was: The enquiry will be handled by) | not rendered |
| `data/he/booking.ts` agentContact.callAria (retired) | "" (was "התקשרות ל{name}") | (was: Call {name}) | the mobile bar's call button is gone |
| `data/he/booking.ts` agentContact.whatsappAria (retired) | "" (was "הודעת וואטסאפ ל{name}") | (was: WhatsApp message to {name}) | the mobile bar's WhatsApp button is gone |
| `data/he/booking.ts` noscript (changed) | כדי לשלוח את הטופס יש להפעיל JavaScript בדפדפן. אפשר גם לפנות ישירות לאחת הסוכנויות, בטלפון או באימייל שלמעלה. | To send the form, turn on JavaScript in the browser. You can also contact one of the agencies directly, by the phone or email above. | interface; above the form |
| `data/he/booking.ts` form.agentChoice.legend (new) | למי לשלוח את הפנייה? | To whom should we send the enquiry? | interface |
| `data/he/booking.ts` form.agentChoice.error (new) | בחרו למי לשלוח את הפנייה | Choose whom to send the enquiry to | interface |
| `data/he/booking.ts` email.agentLabel (changed) | הסוכנות שנבחרה (was "נציג") | The agency chosen | Yossi's notification email |
| `data/he/faq.ts` "איך מזמינים?" answer (changed) | see the FAQ table above | Two agencies; contact either directly, or use the form and choose one. Both are on the booking page. | owner's instruction |
| `data/he/legal.ts` privacy.form[2] (changed) | הפנייה נשלחת באימייל ליוסי גינסברג ולסוכנות שבחרתם בטופס. (was "...ולנציג של יוסי בישראל שמטפל בפנייה.") | The enquiry is emailed to Yossi Ghinsberg and to the agency you chose in the form. | counsel to confirm; while `AGENT_CONTACTS_CONFIRMED` is false the code sends to Yossi alone |
| `data/he/legal.ts` privacy.visit[1] (changed) | אם הקישור שהגעתם דרכו כולל תג של סוכנות, התג נשמר בדפדפן למשך הביקור בלבד (אחסון הפעלה). התג רק מסמן מראש את הסוכנות בטופס ההזמנה, ואפשר לבחור אחרת. גם סדר ההצגה של שתי הסוכנויות בעמוד ההזמנה, שנבחר באקראי, נשמר כך למשך הביקור בלבד. | If your link carries an agency tag, it is kept in the browser for the visit only (session storage). The tag only preselects the agency in the booking form, and you can choose another. The random order of the two agencies on the booking page is also kept this way for the visit only. | counsel to confirm |
| `data/he/thanks.ts` body (changed) | הפנייה שלכם התקבלה. הסוכנות שבחרתם תחזור אליכם. (was "הפנייה שלכם התקבלה. נחזור אליכם.") | Your enquiry has been received. The agency you chose will get back to you. | no reply time |


## Agents: spelling, WhatsApp, one card format, 2026-11-28 (Yossi's instruction)

Yossi: "Do the same format for both agents - I'll give you the whatsapp number as well for Agiv 054 4583408 and btw, Agiv is spelled עגיב."
- Rafi's Hebrew name is רפי עגיב (ayin), corrected everywhere. A test pins the spelling.
- Rafi's WhatsApp: 054-4583408 (`972544583408`), given by Yossi.
- Both cards now carry the same rows: name, the line "סוכנות מרצים", phone, email, WhatsApp button. Rafi's agency line was empty before; it now uses the same wording as Gilat's so the two cards have one format. **For Yossi to confirm:** that "סוכנות מרצים" is a fair description of both businesses.
- Supersedes the earlier note that Rafi's card has no WhatsApp.

## Review fixes: one word, the form link, the order, 2026-11-28

- **Wording decision:** the two businesses are "סוכנויות המרצים" (one: "סוכנות מרצים"), never "נציג"/"הנציגים". `data/he/glossary.md` row "the agents" changed from הנציגים. No Hebrew string in `data/he/` still said נציג; items 19 and 20 under "For Yossi to decide" are resolved.
- **Only through these two agencies (owner's statement, 2026-11-28):** "Only through one of these two bureaus." The intro and the FAQ say so. His wording choice the same day: "דרך", without "רק" (the fact is his; the copy does not use "רק"). This replaced a softer "either of" wording drafted earlier the same day.
- **No link tags (owner's decision, 2026-11-28):** "too complicated; leave it as is for the client to choose once on my site." The whole `?a=` mechanism is removed: `components/he/AgentTagCapture.tsx`, `lib/he/agentTag.ts` (and its test), its mount in the layout, and the form's preselection. A URL with `?a=...` is ignored: nothing is read from the address, nothing stored, nothing preselected. The radio group never has a default; the form still sends the chosen agency's tag and the server still requires it. The random-order key (`he_agent_order`) is a different thing and stays. The privacy line about the tag now describes the order only.
- **No repeated sentence:** the booking intro carries the one sentence about the two agencies; the line under the section heading is retired.
- **Websites under the names:** not now (owner, 2026-11-28); see item 24.
- **Form link and mobile bar:** a link under the section heading, and the mobile bar's button, go to `#tofes` (the form's wrapper), which clears the sticky banner and header.
- **Order:** the inline head script alone draws the order, also when storage is blocked (then it is not kept for the next page), and leaves it on `<html>`; the page reads it from there. Item 23 records the JavaScript-off case.
- **Launch gate:** the `AGENT_CONTACTS_CONFIRMED` blocker now also says that the thanks line and the privacy line assume the agencies receive enquiries.

| Key | Hebrew | English | Source | Kind |
|---|---|---|---|---|
| `data/he/booking.ts` intro (changed) | את ההרצאות של יוסי בישראל מזמינים דרך אחת משתי סוכנויות המרצים שלמטה. אפשר לפנות ישירות לזו שאתם מעדיפים, או למלא את הטופס ולבחור למי מהן לשלוח את הפנייה. (was "אפשר לפנות ישירות לסוכנות שאתם מעדיפים, או למלא את הטופס ולבחור בו למי לשלוח את הפנייה.") | Yossi's talks in Israel are booked through one of the two speakers' agencies below. You can contact the one you prefer directly, or fill in the form and choose which of them to send the enquiry to. | owner's statement 2026-11-28 ("Only through one of these two bureaus."); his wording "דרך", without "רק" | fact (owner's statement) |
| `data/he/legal.ts` privacy.visit[1] (changed) | כדי להציג את שתי הסוכנויות בסדר הוגן, הסדר נקבע באקראי ונשמר בדפדפן למשך הביקור בלבד (אחסון הפעלה). (was the line about an agency tag from the link, kept for the visit) | To show the two agencies in a fair order, the order is chosen at random and kept in the browser for the visit only (session storage). | `lib/he/agentOrder.ts`; owner's decision of 2026-11-28 (no link tags) | fact (what the code does); counsel to confirm |
| `data/he/booking.ts` agents.title (changed) | סוכנויות המרצים (was "הזמנה דרך סוכנות") | The speakers' agencies | glossary | interface |
| `data/he/booking.ts` agents.line (retired) | "" (was "ההרצאות של יוסי בישראל מוזמנות דרך אחת משתי סוכנויות. אפשר לפנות לזו שאתם מעדיפים.") | | repeated the intro; the FAQ carries the sentence | |
| `data/he/booking.ts` agents.formLink (new) | למילוי טופס ההזמנה | To fill in the booking form | none | interface (link to #tofes) |
| `data/he/booking.ts` noscript (changed) | ...בטלפון או באימייל שמופיעים למעלה. (was "...שלמעלה.") | ...by the phone or email shown above. | | interface |
| `data/he/faq.ts` "how to book" (changed) | see the FAQ table | | owner's instruction | fact (owner's instruction) |
| `data/he/thanks.ts` body, `data/he/legal.ts` privacy.form[2] (unchanged) | | | true only once `AGENT_CONTACTS_CONFIRMED` is true; a code comment beside each, and the launch gate, say so | |


## First approved string, 2026-11-28

Home, logo wall heading (`heHome.proof.title`): "בין הארגונים שיוסי הרצה בהם בארץ וברחבי העולם". Yossi wrote this wording himself. It is marked `ok()`: the first string on the site approved by him. It replaces the draft "בין הארגונים שיוסי הרצה בהם ברחבי העולם".


## 1981 rescue photo removed, 2026-11-29 (Yossi's instruction)

Yossi, on the photo beside the book paragraph on the story page (`adventure/rescue-1981.jpg`): "my image is miserable literally and 40 something years later not that relevant". The photo, its alt text and its caption are removed from the Hebrew site. Nothing replaces it: the only book images on file are English-language covers built around the film's actor, and whether the film appears at all is still his decision. Do not use the 1981 rescue photo on the Hebrew site again.

## Film poster as the story page's hero, 2026-11-29 (Yossi's instruction)

Yossi: "i'd like to have a picture of daniel poster of the movie - Big Hero Straight as they open - movie poster ... the left one".
- The story page now opens with the Jungle film poster (`public/images/books/jungle-book-usa.jpg`, viewed: Daniel Radcliffe, bearded, in a checked shirt, standing in the jungle, the title JUNGLE in orange), large, beside the page title and the book paragraph. Caption "כרזת הסרט Jungle, 2017" (year from the English site). The same file is already used on the English site.
- This settles the open proposal about the film: it is in, by his decision. The film sentence stays; the film is confined to the story page's book section (a test enforces it). Proposal 1 is closed.
- Note for Yossi (Vandam's view, recorded): the first face on his story page is now the actor's, not his. He chose this knowingly; the stage photos of him follow lower on the page and on the home page.
- The poster is the film distributor's artwork. It is shown on the English site already; continued use is Yossi's call.


## Owner-confirmed figures, 2026-11-30

Given by Yossi on 2026-11-30 (relayed by the controller). They replace the "conservative forms" and the "no number" rules in "Conflicts" above, on every Hebrew page. Also in `data/he/glossary.md`; `data/he/content-lists.test.ts` ("owner-confirmed figures") fails on 21 days or three weeks, 55 or 70 countries, 30 languages, or forty years as a stage career.

| Fact | Owner-confirmed value | Where the Hebrew uses it |
|---|---|---|
| Days alone in the jungle | 20 | story `journey.ordealTitle`, `journey.rescue`; keynotes [0] and [1] `description` |
| Countries | more than 30 (nothing higher) | home `hero.sub`, `stature.lines[0]`; story `stage.years` |
| Book languages | 20 | story `book.body`; media `books[0].body` |
| Years on stage | 25 | home `hero.sub`, `stature.lines[0]`; story `stage.years`; keynotes [1] `description` |
| MDRT main stage, Miami Beach 2025 | 6,000 in the room | home `stature.lines[1]`; story `stage.scale` (unchanged) |
| Expedition | four men in all (he and three others) | story `journey.call` |
| Ranking ("top 3 most unforgettable speakers") | NOT published: source and attribution unconfirmed | nowhere. The Derek Sweeney quote is also left out (see Tone) |

"More than forty years" stays in two places, both about the time since 1981, not the speaking career: home `after.body`, media `intro`.

## Tone direction, 2026-11-30

Yossi: "Go minimal on each exclamation. I don't like shouting. I do like shining." No exclamation marks (tests on the new files), no superlatives or intensifiers of our own, one fact per line, no billboard number strips. What was toned down while writing:
- English "Both are priceless" (techniques): left out. "'Don't worry' is the stupidest advice ever given": "\"אל תדאג\" היא עצה גרועה."
- English "People who have spent years in therapy, on medication...": compressed to the mechanism ("זה לא קסם. זה פשוט פועל על המנגנון עצמו").
- English "Teams walk out of this room changed. Not inspired for a day. Changed." (talk 2), "the biggest modern killer", "Life changing. Sometimes life saving." (talk 3): left out of the descriptions.
- English laws close "The room goes quiet. Then it goes very loud.": left out.
- Chalalan: "the poorest, most remote village", "the largest resort in the region", "still the biggest and most important eco-lodge", "two of the most significant conservation achievements": left out; the honours are separate lines.
- English stat strips (1M+, 20 languages, #1, MIFF): not carried. Home stature list: four quiet lines in body type, the site's existing size.
- The Derek Sweeney "top 5" quote, allowed by the brief, is left out: the later tone ruling says ranking stays out entirely. Question for Yossi below.

## Hero pages, 2026-11-30

Owner's direction (his words): "We want to give them a hero's journey led by a hero. I can carry that. When you come from humility and to serve, there is no need to play it modest and belittle oneself. I am an inspiration to millions and I should own it. Don't be afraid to depict it on the site." The journey shape (call, ordeal, return, gift) is used without naming the stages.

### New pages

| Page | Data | Sources |
|---|---|---|
| `/hukei-hajungle` Laws of the Jungle | `data/he/laws.ts` | `app/(en)/laws/page.tsx`, `components/sections/LawsPageClient.tsx`, `data/laws.ts`; audio `public/audio/laws/*.mp3` (shared); book line: HE4 2019, HE5 2020 (story `ventures.album`) |
| `/shtei-hatechnikot` The two techniques | `data/he/techniques.ts` | `app/(en)/the-two-techniques/page.tsx` |
| `/meever-labama` Beyond the stage | `data/he/beyond.ts` | `app/(en)/yossi/page.tsx`; Chalalan honours and community figures `app/(en)/story/page.tsx` (achievement grid, ambassador callout) |

Navigation: the header keeps its six items (no room); a footer column "עוד מהסיפור" lists the three new pages (`heSite.footer.more`), which the sitemap includes (`lib/seo.ts`). In-page links: home `after.links`; story `chalalan.more`, `next.links`; keynotes [1] and [2] `link`; beyond links to `/hartzaot`, the techniques and the laws.

### Laws: one passage per law, and the titles to replace

The English page shows one of five passages at random; the Hebrew page shows one fixed passage (index `passageEn` in `data/laws.ts`, tested). Law 7's passage 3 (Amazon "home to almost 50 percent of the species on earth") was avoided as an unverified figure. The law-9 YouTube video (`t6C09HhI6wU`) is carried: YouTube oEmbed (2026-11-30) gives the title "The Purpose of Life is Death" and the author "Yossi Ghinsberg", his own channel. The share menu is not carried (English share text, English site URL).

| # | English title | Hebrew title (our translation, to replace with his book's) | Passage used |
|---|---|---|---|
| 1 | If You Want to Be Human, Be a Beast First | כדי להיות אדם, צריך קודם להיות חיה | 3 |
| 2 | Be the Music, Not the Conductor | להיות המוזיקה, לא המנצח | 3 |
| 3 | The Fig Tree Will Never Bear Mangos | עץ התאנה לא יניב מנגו | 0 |
| 4 | The Seasons Always Change | העונות תמיד מתחלפות | 3 |
| 5 | The Cage Door Is Open | דלת הכלוב פתוחה | 3 |
| 6 | Evolution Is Created | האבולוציה נבראת | 0 |
| 7 | Life Is Perfectly Perfect | החיים שלמים בשלמותם | 0 |
| 8 | The Time Is Now | הזמן הוא עכשיו | 0 |
| 9 | The Purpose of Life Is Death | תכלית החיים היא המוות | 0 |

### Figures used (all pages, this pass)

| Figure | Hebrew | Source |
|---|---|---|
| 20 days alone | עשרים יום | owner 2026-11-30; data/keynotes.ts:34 |
| four men in all | הם היו ארבעה: הוא ועוד שלושה | owner 2026-11-30 (en/story says "with four men") |
| 22, Israeli Navy, philosophy at Tel Aviv University | בן 22, אחרי השירות בחיל הים, סטודנט לפילוסופיה | en/story/page.tsx (1981 section) |
| Day 6, the jaguar | ביום השישי | en/story/page.tsx ("Day 6. A jaguar watched him sleep.") |
| 1985 Hebrew edition | 1985 | en/story/page.tsx |
| 20 languages | עשרים שפות | owner 2026-11-30; HE1-HE4 |
| 25 years on stage | 25 שנה | owner 2026-11-30; data/keynotes.ts:80 |
| more than 30 countries | יותר מ-30 מדינות | owner 2026-11-30; en/faq/page.tsx:65 |
| MDRT 2025 Miami Beach, 6,000 | 6,000 איש באולם | owner 2026-11-30; en/story/page.tsx |
| CoreNet Global 6.6 / 7.0 | דירוג 6.6 מתוך 7.0 | en/story/page.tsx stage stat |
| Same programmes: Clinton, Branson, Taleb | באותן תוכניות הופיעו גם | en/story/page.tsx stage stat ("Same programmes"); the ticker's longer list (components/ui/CredentialTicker.tsx) not used: one name conflicts with his HE1 bio (Queen Rania vs Queen Noor) |
| 2017 film, Greg McLean, Daniel Radcliffe; opened the Melbourne International Film Festival | | components/sections/FilmSection.tsx; en/story/page.tsx |
| on set, 2016 | 2016 | en/story/page.tsx caption "On set, 2016" |
| IDB funding $1.25 million | 1.25 מיליון דולר | en/yossi/page.tsx |
| ~40 jobs; health services and schools for 750 people | כ-40; 750 | en/story/page.tsx ("Community impact") |
| National Geographic Traveler 2002; UNDP Equator Prize 2008 | | en/story/page.tsx |
| three years with the tribe; six hours upriver | | en/yossi/page.tsx |
| "thirty years later" Chalalan still runs | שלושים שנה אחר כך | en/yossi/page.tsx |
| Ambassador, 2025 | 2025 | en/yossi/page.tsx |
| two decades of group work, hundreds of people | עשרים שנה; מאות אנשים | en/yossi/page.tsx (workshops) |
| audience of five hundred learns both techniques | חמש מאות איש | en/the-two-techniques/page.tsx |
| exhale sixty seconds | שישים שניות | en/the-two-techniques/page.tsx |
| keynote 60 minutes, + 20-30 minute conversation | | en/faq/page.tsx:44; en/keynotes/page.tsx:27 |
| album 2008, thirteen tracks | | en/story/page.tsx |
| film clip on home: `videos/the-ants.mp4` | | 47 s; frames viewed (Radcliffe alone in the jungle); Whisper transcript has no dialogue, only cries, so the clip plays with the on-set photo as poster |

### Conservative choices (this pass)

- Audience range on the talks page: "ממפגשי הנהלה קטנים ועד אולמות של אלפים" (the FAQ's wording, no numbers), not "500 to 10,000" or "50 to 10,000+".
- Keynote length: 60 minutes; the techniques page's "Ninety minutes" left out.
- Chalalan: no return year ("ten years after"), no "four decades"; the relationship is "עשרות שנים" / "שנים רבות".
- Lino Cambi: no plot size; Paul Templer is "שותפו" (the English "his brother" would read literally in Hebrew).
- Book copies: no "1M+", no "millions of readers"; "דור שלם גדל עליו" is the brief's own phrase for the Israeli reach.
- Keynote endorsements: the `testimonials` list version of each endorser's quote (the endorsements page's rule), not the different wording in `data/keynotes.ts` (Dee Knopp's two versions differ in substance). Dee Knopp's title shown in English (gender unknown).
- Images: `yossi-canoe.jpg` / `bolivia-canoe.jpg` (the same canoe photo) not used: both are deleted, uncommitted, in the main working tree, which may be Yossi's intent. `ambassador.jpg` (the appointment document) not used: it shows a third party's ID number. Lino Cambi renders not used.
- Media covers: no Hebrew cover in `public/`; the international covers are shown, captioned as such.

### Strings from his own bios used for the first time

- HE4 2019 (#37 above): story `journey.turn`.
- HE2 2018 (#21 above, first half): story `stage.heart`.
- HE5 2020 (#45 above, "טיול שאחרי הצבא"): story `journey.call`.
- HE1-HE4 (#46, 20 languages): story `book.body`, now owner-confirmed.

### Open questions for Yossi

1. The nine law titles: replace with the titles in the Hebrew "חוקי הג'ונגל"?
2. The ranking ("top 3 most unforgettable speakers"): which source, which year, which wording? Until then no rank, and the Derek Sweeney "top 5" quote stays off too. Publish that quote?
3. The Hebrew edition of "בחזרה מטואיצ'י": publisher, and a Hebrew cover file, for the media page.
4. Queen Rania (English ticker) or Queen Noor (his HE1 bio)? Until settled, neither is named.
5. The "same programmes" line: right wording ("באותן תוכניות הופיעו גם")?
6. The canoe photo: deleted on purpose in the main working tree?
7. Hebrew spellings: פטאבי ג'ויס, רום קסט, קווין גייל, גרג מקלין, ארמוסיו.
8. The techniques page's "five hundred" audience and the "Guardians of the Madidi" (founded by him): confirm both.
9. "Paul Templer, שותפו": the English says "his brother".
