// Hebrew site configuration. All Hebrew strings live under data/he/, never in components.

/** Marks draft copy that Yossi has not approved. Launch check lists every use. */
export const PLACEHOLDER_MARK = "⟦טיוטה⟧";

/** Draft text with a visible stamp. Since 2026-11-24 nothing in data/he calls
 *  it (a test checks): the stamped claims and proposals are draft() and listed
 *  in the source map. Kept for tests and for a page that must show a stamp. */
export function ph(text: string): string {
  return `${PLACEHOLDER_MARK} ${text}`;
}

/** Draft text without a per-line stamp: body copy, labels, alt text, meta, aria.
 *  Still counted by the launch gate. While any draft text exists, the layout
 *  shows one sticky draft banner (components/he/HeDraftBanner) instead. */
export function draft(text: string): string {
  return text;
}

/** Text Yossi has approved. Returns the text unchanged. Nothing uses it yet. */
export function ok(text: string): string {
  return text;
}

export const heSite = {
  name: ok("יוסי גינסברג"),
  nav: [
    { label: ok("הסיפור"), href: "/hasipur" },
    { label: ok("הרצאות"), href: "/hartzaot" },
    { label: ok("סרטונים"), href: "/video" },
    { label: ok("המלצות"), href: "/hamlatzot" },
    { label: ok("בתקשורת"), href: "/tikshoret" },
    { label: ok("שאלות ותשובות"), href: "/sheelot" },
  ] as { label: string; href: string }[],
  bookingHref: "/hazmana" as const,
  // Added 2026-11-28 (review). The mobile bar goes straight to the form, which
  // also works on the booking page itself (id "tofes" in HeBookingForm).
  bookingFormHref: "/hazmana#tofes" as const,
  bookingLabel: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  englishSiteLabel: ok("האתר הבינלאומי, באנגלית"),
  englishSiteUrl: "https://yossighinsberg.com" as const,
  footer: {
    navTitle: ok("באתר"),
    legalLinks: [
      { label: ok("הצהרת נגישות"), href: "/negishut" },
      { label: ok("מדיניות פרטיות"), href: "/pratiyut" },
    ],
    contactTitle: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
    // Cleared 2026-11-24. A contact note under contactTitle; the footer shows
    // the contact column only while this is non-empty.
    contactPlaceholder: "",
    rights: ok("כל הזכויות שמורות ליוסי גינסברג"),
    // Added 2026-11-30: the pages beyond the six in the header (the header has
    // no room for more). Rendered as a second footer column; also in the
    // sitemap (lib/seo.ts) and linked from inside the pages.
    moreTitle: ok("עוד מהסיפור"),
    more: [
      { label: ok("תשעת חוקי הג'ונגל"), href: "/hukei-hajungle" },
      { label: ok("שתי הטכניקות"), href: "/shtei-hatechnikot" },
      { label: ok("מעבר לבמה"), href: "/meever-labama" },
    ] as { label: string; href: string }[],
  },
  ui: {
    homeAria: ok("יוסי גינסברג, לעמוד הראשי"),
    openMenu: ok("פתיחת התפריט"),
    closeMenu: ok("סגירת התפריט"),
    mainNav: ok("ניווט ראשי"),
    skipToContent: ok("דילוג לתוכן"),
    homeLabel: ok("ראשי"),
    mobileMenu: ok("תפריט"),
    footerNav: ok("ניווט בתחתית העמוד"),
    legalNav: ok("מידע משפטי"),
  },
  meta: {
    titleDefault: ok("יוסי גינסברג | הרצאות לארגונים ולכנסים"),
    titleTemplate: ok("%s | יוסי גינסברג"),
    description: ok("יוסי גינסברג, מרצה. הרצאות בעברית."),
    siteName: ok("יוסי גינסברג"),
    /** Until launch (HE_LIVE not 1), put before the Open Graph and X title of
     *  every Hebrew page, so a forwarded share card does not look approved. The
     *  browser tab title is unchanged. */
    ogDraftPrefix: ok("טיוטה: "),
  },
  notFound: {
    title: ok("העמוד לא נמצא"),
    body: ok("הכתובת שחיפשתם לא קיימת, או שהיא עברה למקום אחר."),
    home: ok("חזרה לעמוד הראשי"),
    book: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
  },
  placeholder: {
    stub: ok("העמוד הזה עוד לא נכתב"),
  },
  /** The sticky banner shown on every page until launch. */
  draftBanner: {
    text: ok("גרסת טיוטה לבדיקה. התוכן עוד לא אושר."),
    label: ok("הודעה על גרסת טיוטה"),
  },
  pageNames: {
    hasipur: ok("הסיפור"),
    hartzaot: ok("הרצאות"),
    video: ok("סרטונים"),
    hamlatzot: ok("המלצות"),
    tikshoret: ok("בתקשורת"),
    sheelot: ok("שאלות ותשובות"),
    hazmana: ok("בדקו פניות תאריך של יוסי לאירוע שלכם "),
    toda: ok("תודה"),
    negishut: ok("הצהרת נגישות"),
    pratiyut: ok("מדיניות פרטיות"),
    "hukei-hajungle": ok("תשעת חוקי הג'ונגל"),
    "shtei-hatechnikot": ok("שתי הטכניקות"),
    "meever-labama": ok("מעבר לבמה"),
  } as Record<string, string>,
};

export type HeSite = typeof heSite;
