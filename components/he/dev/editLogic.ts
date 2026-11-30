// Pure helpers for the development-only copy editor (HeEditOverlay). No DOM,
// no React, so they are unit tested in node. Never shipped: the overlay is
// only imported when NODE_ENV is "development" and NEXT_PUBLIC_HE_EDIT is "1".

export type EditString = {
  id: string;
  file: string;
  path: string;
  text: string;
  status: "draft" | "approved" | "plain";
};

/** Where an element sits: inside <main> (the page), inside <footer>, or
 *  elsewhere outside main (header, phone menu, booking bar, draft banner). */
export type Region = "main" | "footer" | "outside";

/** Collapses whitespace runs to one space and trims, as text reads on screen. */
export const normalize = (s: string) => s.replace(/\s+/g, " ").trim();

const SITE = "data/he/site.ts";

type Source = { file: string; prefix?: string };

/** Which data file holds each page's own text (header and footer text is in site). */
const PAGE_SOURCES: Record<string, Source[]> = {
  "/": [{ file: "data/he/home.ts" }],
  "/hasipur": [{ file: "data/he/story.ts" }],
  "/hartzaot": [{ file: "data/he/keynotes.ts" }],
  "/video": [{ file: "data/he/videos.ts" }],
  "/hamlatzot": [{ file: "data/he/endorsements.ts" }],
  "/tikshoret": [{ file: "data/he/media.ts" }],
  "/sheelot": [{ file: "data/he/faq.ts" }],
  "/hazmana": [{ file: "data/he/booking.ts" }, { file: "data/he/agents.ts" }],
  "/toda": [{ file: "data/he/thanks.ts" }],
  "/negishut": [{ file: "data/he/legal.ts", prefix: "heLegal.accessibility" }],
  "/pratiyut": [{ file: "data/he/legal.ts", prefix: "heLegal.privacy" }],
  "/hukei-hajungle": [{ file: "data/he/laws.ts" }],
  "/shtei-hatechnikot": [{ file: "data/he/techniques.ts" }],
  "/meever-labama": [{ file: "data/he/beyond.ts" }],
};

/** The page key for a browser pathname, on the Hebrew host or under /he. */
export function pageKey(pathname: string): string {
  let p = pathname.replace(/\/+$/, "") || "/";
  p = p.replace(/^\/he(?=\/|$)/, "") || "/";
  return p.toLowerCase();
}

export function pageSources(pathname: string): Source[] {
  return PAGE_SOURCES[pageKey(pathname)] ?? [];
}

const inSource = (s: EditString, src: Source) =>
  s.file === src.file && (!src.prefix || under(s.path, src.prefix));

/** True when the string belongs to this page's own data (site.ts excluded). */
export const onPage = (s: EditString, pathname: string) => pageSources(pathname).some((src) => inSource(s, src));

/** Strings that count: draft or approved (bare "" slots are not shown). */
export const countable = (strings: EditString[]) => strings.filter((s) => s.status !== "plain" && s.text !== "");

export function counts(strings: EditString[]) {
  const c = countable(strings);
  return { approved: c.filter((s) => s.status === "approved").length, total: c.length };
}

/** Text -> every countable string with exactly that text (after normalising). */
export function indexByText(strings: EditString[]): Map<string, EditString[]> {
  const m = new Map<string, EditString[]>();
  for (const s of countable(strings)) {
    const k = normalize(s.text);
    if (!k) continue;
    const list = m.get(k);
    if (list) list.push(s);
    else m.set(k, [s]);
  }
  return m;
}

export type Targets = {
  /** Every string with this text, anywhere on the site. */
  all: EditString[];
  /** The one string this element shows, when it can be told apart. */
  only: EditString | null;
  /** Why "Only this one" is not offered, when only is null. */
  reason?: string;
};

/** The shared site.ts text each region can show (from HeHeader, HeMobileCTA,
 *  HeDraftBanner, HeFooter and not-found.tsx). */
const SITE_IN: Record<Region, string[]> = {
  main: ["heSite.notFound"],
  footer: ["heSite.footer", "heSite.nav", "heSite.name", "heSite.englishSiteLabel", "heSite.ui.footerNav", "heSite.ui.legalNav"],
  outside: ["heSite.nav", "heSite.bookingLabel", "heSite.name", "heSite.ui", "heSite.draftBanner"],
};
const under = (path: string, prefix: string) =>
  path === prefix || path.startsWith(`${prefix}.`) || path.startsWith(`${prefix}[`);

/** True when a string can be shown in that region of this page. */
export function canShow(s: EditString, pathname: string, region: Region): boolean {
  if (s.file === SITE) return SITE_IN[region].some((p) => under(s.path, p));
  return region === "main" && onPage(s, pathname);
}

/**
 * Which string(s) a clicked text belongs to. "Change all" covers every string
 * with the same text; "Only this one" needs exactly one string that this
 * region of this page can show.
 */
export function pickTargets(candidates: EditString[], pathname: string, region: Region): Targets {
  if (candidates.length <= 1) return { all: candidates, only: candidates[0] ?? null };
  const here = candidates.filter((s) => canShow(s, pathname, region));
  if (here.length === 1) return { all: candidates, only: here[0] };
  const reason =
    here.length === 0
      ? "It could not be matched to this page's own text."
      : `It is used ${here.length} times in this part of the page, so the one you clicked cannot be told apart. Use "Change all", or ask Vandam to change one.`;
  return { all: candidates, only: null, reason };
}

/** A plain-English note for text that is never shown as text on the page. */
export function hiddenKind(path: string): string | null {
  const parts = path.split(/[.[\]]+/).filter(Boolean);
  const last = parts[parts.length - 1] ?? "";
  if (/alt$/i.test(last)) return "image description";
  if (/^metaDescription$/.test(last) || (parts.includes("meta") && last === "description")) return "search description";
  if (/^metaTitle$/.test(last) || (parts.includes("meta") && /^title/.test(last))) return "browser tab title";
  if (/aria/i.test(last)) return "screen-reader label";
  if (parts.includes("ui")) return "screen-reader label or button text";
  return null;
}

/** The page's own strings that no visible element shows. */
export function hiddenStrings(strings: EditString[], pathname: string, visibleTexts: Set<string>): EditString[] {
  return countable(strings).filter((s) => onPage(s, pathname) && !visibleTexts.has(normalize(s.text)));
}

/** Shared site text (site.ts) that no visible element shows and whose key says what it is. */
export function hiddenSiteStrings(strings: EditString[], visibleTexts: Set<string>): EditString[] {
  return countable(strings).filter(
    (s) => s.file === SITE && !visibleTexts.has(normalize(s.text)) && hiddenKind(s.path) !== null,
  );
}
