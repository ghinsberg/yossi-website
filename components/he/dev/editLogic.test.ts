import { describe, expect, it } from "vitest";
import {
  canShow,
  counts,
  hiddenKind,
  hiddenSiteStrings,
  hiddenStrings,
  indexByText,
  normalize,
  onPage,
  pageKey,
  pickTargets,
  type EditString,
} from "./editLogic";

const s = (file: string, path: string, text: string, status: EditString["status"] = "draft"): EditString => ({
  id: `data/he/${file}.ts:${path}`,
  file: `data/he/${file}.ts`,
  path,
  text,
  status,
});
const BOOK = "הזמנת הרצאה";
const ALL = [
  s("site", "heSite.bookingLabel", BOOK),
  s("site", "heSite.footer.contactTitle", BOOK),
  s("home", "heHome.hero.primaryCta", BOOK),
  s("home", "heHome.booking.cta", BOOK),
  s("booking", "heBooking.title", BOOK),
  s("home", "heHome.hero.title", "A  title\n here", "approved"),
  s("home", "heHome.hero.imageAlt", "alt text"),
  s("home", "heHome.proof.israelLine", "", "plain"),
  s("site", "heSite.meta.titleDefault", "tab"),
  s("site", "heSite.ui.openMenu", "open"),
  s("site", "heSite.nav[0].label", "story"),
  s("legal", "heLegal.accessibility.title", "acc"),
  s("legal", "heLegal.privacy.title", "priv"),
];

describe("page map", () => {
  it("maps paths on the Hebrew host and under /he", () => {
    expect(pageKey("/")).toBe("/");
    expect(pageKey("/he")).toBe("/");
    expect(pageKey("/he/hasipur/")).toBe("/hasipur");
    expect(pageKey("/Hazmana")).toBe("/hazmana");
  });
  it("knows each page's own file", () => {
    const cases: [string, string][] = [
      ["/", "home"], ["/hasipur", "story"], ["/hartzaot", "keynotes"], ["/video", "videos"],
      ["/hamlatzot", "endorsements"], ["/tikshoret", "media"], ["/sheelot", "faq"], ["/hazmana", "booking"],
      ["/hazmana", "agents"], ["/toda", "thanks"], ["/hukei-hajungle", "laws"], ["/shtei-hatechnikot", "techniques"], ["/meever-labama", "beyond"],
    ];
    for (const [p, f] of cases) expect(onPage(s(f, "x.y", "t"), p)).toBe(true);
    expect(onPage(s("home", "x", "t"), "/hasipur")).toBe(false);
    expect(onPage(s("site", "x", "t"), "/")).toBe(false);
    expect(onPage(ALL[11], "/negishut")).toBe(true);
    expect(onPage(ALL[12], "/negishut")).toBe(false);
    expect(onPage(ALL[12], "/pratiyut")).toBe(true);
  });
});

describe("text index and counts", () => {
  it("normalises whitespace and skips empty slots", () => {
    expect(normalize("  a \n b ")).toBe("a b");
    const idx = indexByText(ALL);
    expect(idx.get("A title here")).toHaveLength(1);
    expect(idx.get(BOOK)).toHaveLength(5);
    expect(idx.has("")).toBe(false);
    expect(counts(ALL)).toEqual({ approved: 1, total: 12 });
  });
});

describe("duplicate text", () => {
  const dup = indexByText(ALL).get(BOOK)!;
  it("a single string needs no choice", () => {
    const one = [ALL[5]];
    expect(pickTargets(one, "/", "main")).toEqual({ all: one, only: ALL[5] });
  });
  it("header or phone bar: the site booking label", () => {
    const t = pickTargets(dup, "/hazmana", "outside");
    expect(t.all).toHaveLength(5);
    expect(t.only?.id).toBe("data/he/site.ts:heSite.bookingLabel");
  });
  it("footer: the footer contact title", () => {
    expect(pickTargets(dup, "/", "footer").only?.id).toBe("data/he/site.ts:heSite.footer.contactTitle");
  });
  it("inside <main> on the booking page: the booking file's string", () => {
    expect(pickTargets(dup, "/hazmana", "main").only?.id).toBe("data/he/booking.ts:heBooking.title");
  });
  it("is disabled with a reason when the page uses the text twice", () => {
    const t = pickTargets(dup, "/", "main");
    expect(t.only).toBeNull();
    expect(t.reason).toMatch(/2 times/);
  });
  it("is disabled when none belongs to this page", () => {
    const t = pickTargets([dup[4], s("faq", "q", BOOK)], "/video", "main");
    expect(t.only).toBeNull();
    expect(t.reason).toMatch(/could not be matched/);
  });
  it("knows which site text each region shows", () => {
    expect(canShow(s("site", "heSite.notFound.book", BOOK), "/x", "main")).toBe(true);
    expect(canShow(s("site", "heSite.pageNames.hazmana", BOOK), "/", "outside")).toBe(false);
    expect(canShow(s("site", "heSite.nav[2].label", BOOK), "/", "footer")).toBe(true);
    expect(canShow(s("home", "heHome.hero.title", BOOK), "/", "footer")).toBe(false);
  });
});

describe("hidden texts", () => {
  it("names the kind from the key", () => {
    expect(hiddenKind("heHome.hero.imageAlt")).toBe("image description");
    expect(hiddenKind("heHome.metaDescription")).toBe("search description");
    expect(hiddenKind("heSite.meta.description")).toBe("search description");
    expect(hiddenKind("heBooking.metaTitle")).toBe("browser tab title");
    expect(hiddenKind("heSite.meta.titleDefault")).toBe("browser tab title");
    expect(hiddenKind("heSite.ui.homeAria")).toBe("screen-reader label");
    expect(hiddenKind("heBooking.agentContact.callAria")).toBe("screen-reader label");
    expect(hiddenKind("heHome.hero.title")).toBeNull();
  });
  it("lists the page's strings no visible element shows, plus labelled site text", () => {
    const visible = new Set([BOOK, "A title here", "story"]);
    expect(hiddenStrings(ALL, "/", visible).map((x) => x.path)).toEqual(["heHome.hero.imageAlt"]);
    expect(hiddenSiteStrings(ALL, visible).map((x) => x.path)).toEqual(["heSite.meta.titleDefault", "heSite.ui.openMenu"]);
  });
});
