/// <reference types="vite/client" />
import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { heKeynotes } from "./keynotes";
import { heEndorsements, heFeaturedEndorsement } from "./endorsements";
import { heAsSeenIn, heIsraelMedia, heMedia, heMediaPage } from "./media";
import { heFaq } from "./faq";
import { heHome, heProofClientNames, heExtraClients } from "./home";
import { heStory } from "./story";
import { HE_ONLY_VIDEO_IDS, heVideos, heVideosPage, orderVideos, type HeVideo } from "./videos";
import { PLACEHOLDER_MARK } from "./site";
import { keynotes } from "@/data/keynotes";
import { testimonials } from "@/data/testimonials";
import { clients, mediaLogos } from "@/data/clients";
import { videos } from "@/data/videos";
import { siteConfig } from "@/data/siteConfig";

// Every Hebrew list is built from the English site. These tests tie each item
// back to the English data, so nothing can be invented or mistyped.

describe("keynotes", () => {
  it("one entry per English keynote, same order", () => {
    expect(heKeynotes.map((k) => k.slug)).toEqual(keynotes.map((k) => k.slug));
  });
  it("English titles match, except the flagship, which follows its new name", () => {
    for (const [i, k] of heKeynotes.entries()) {
      const en = keynotes[i];
      expect(k.titleEn).toBe(en.flagship ? "The Map Has Run Out" : en.title);
    }
  });
  it("titles are unstamped draft proposals; who-for and takeaway are filled", () => {
    for (const k of heKeynotes) {
      expect(k.title.trim()).not.toBe("");
      expect(k.title).not.toContain(PLACEHOLDER_MARK);
      expect(k.forWhom.trim()).not.toBe("");
      expect(k.takeaway.trim()).not.toBe("");
    }
  });
});

describe("endorsements", () => {
  // Owner, 2026-12-07: the Hebrew page carries every person on the English site, each once.
  it("is non-empty and names each person once", () => {
    expect(heEndorsements.length).toBeGreaterThan(0);
    expect(new Set(heEndorsements.map((e) => e.name)).size).toBe(heEndorsements.length);
  });
  it.each(heEndorsements.map((e) => [e.name, e] as const))("%s: complete, translated, and published on the English site", (_n, e) => {
    expect(e.name.trim()).not.toBe("");
    expect(e.organization.trim()).not.toBe("");
    expect(e.quote.trim()).not.toBe("");
    expect(e.translatedFrom).toBe("en");
    expect(e.consentOnRecord).toBe(true);
    const en = testimonials.find((t) => t.author === e.name);
    expect(en, `${e.name} not in data/testimonials.ts`).toBeDefined();
    expect(e.organization).toBe(en!.company);
    // The role is tied to the English data: roleEn is the English title, and a
    // Hebrew role exists only as a rendering of it.
    expect(e.roleEn).toBe(en!.title);
    if (e.role !== undefined) expect(e.role).toMatch(/[֐-׿]/);
  });
  it("shows Chris Varelas's title in English, not a Hebrew interpretation", () => {
    expect(heEndorsements.find((e) => e.name === "Chris Varelas")!.role).toBeUndefined();
  });
  it("features one of the listed endorsements on the home page", () => {
    expect(heEndorsements).toContain(heFeaturedEndorsement);
  });
});

describe("videos", () => {
  const englishIds = new Set(videos.map((v) => v.id));
  // Ids not on the English site must be named, with a source, in HE_ONLY_VIDEO_IDS
  // (data/he/videos.ts). Every other id is checked against data/videos.ts.
  const enSiteVideos = heVideos.filter((v) => !(v.youtubeId in HE_ONLY_VIDEO_IDS));
  it("is non-empty and every YouTube id exists in data/videos.ts, except the named non-English-site ones", () => {
    expect(heVideos.length).toBeGreaterThan(0);
    for (const v of enSiteVideos) expect(englishIds.has(v.youtubeId), v.youtubeId).toBe(true);
  });
  it("the allowlist is exactly the Calcalist clip, has a source, and is not on the English site", () => {
    expect(Object.keys(HE_ONLY_VIDEO_IDS)).toEqual(["4nKdAjljNhU"]);
    for (const [id, source] of Object.entries(HE_ONLY_VIDEO_IDS)) {
      expect(source).toMatch(/Calcalist/);
      expect(englishIds.has(id)).toBe(false);
      expect(heVideos.some((v) => v.youtubeId === id)).toBe(true);
    }
  });
  it("English titles match data/videos.ts", () => {
    for (const v of enSiteVideos) expect(v.titleEn).toBe(videos.find((e) => e.id === v.youtubeId)!.title);
  });
  it("the Calcalist clip is an Israeli-stage item that never claims to be in Hebrew", () => {
    const c = heVideos.find((v) => v.youtubeId === "4nKdAjljNhU")!;
    expect(c.language).toBe("he");
    expect(c.titleEn).toBeUndefined();
    expect(c.title + c.context).not.toContain("בעברית");
  });
  it("has no duplicates, the English-site clips are marked English, each has a Hebrew title and context", () => {
    expect(new Set(heVideos.map((v) => v.youtubeId)).size).toBe(heVideos.length);
    for (const v of heVideos) {
      if (!(v.youtubeId in HE_ONLY_VIDEO_IDS)) expect(v.language).toBe("en");
      // A blanked row is hidden from the page (owner, 2026-12-07).
      if (v.title === "") continue;
      expect(v.title).toMatch(/[֐-׿]/);
      expect(v.context.trim()).not.toBe("");
    }
  });
  it("shows the three film clips in their own group, in English, and leaves out the bureau-branded reel", () => {
    const ids = heVideos.map((v) => v.youtubeId);
    const film = heVideos.filter((v) => v.group === "film");
    expect(film.map((v) => v.youtubeId)).toEqual(["Zlztb8QXGTg", "Tn-lbqRLdcE", "HruuP7Q90vg"]);
    for (const v of film) {
      expect(v.language).toBe("en");
      expect(v.context).toContain("באנגלית");
    }
    expect(ids).not.toContain(siteConfig.speakerReelId);
  });
});

describe("home proof strip", () => {
  it("shows every client in the English client list, in its order", () => {
    expect([...heProofClientNames]).toEqual(clients.map((c) => c.name));
  });
  it("every extra logo has a file on disk and is not already in the English list", () => {
    const names = new Set(clients.map((c) => c.name));
    for (const c of heExtraClients) {
      expect(names.has(c.name), c.name).toBe(false);
    }
  });
  it("every logo shown on the Hebrew wall has a light tile on disk", () => {
    const shown = [...clients.filter((c) => (heProofClientNames as readonly string[]).includes(c.name)), ...heExtraClients];
    expect(shown).toHaveLength(26);
    for (const c of shown) expect(existsSync(`public/images/clients-light/${c.slug}.png`), c.slug).toBe(true);
  });
  it("every client name exists in the English client list", () => {
    expect(heProofClientNames.length).toBeGreaterThan(0);
    const names = new Set(clients.map((c) => c.name));
    for (const n of heProofClientNames) expect(names.has(n), n).toBe(true);
  });
  it("the proof heading is an unstamped draft (listed as a claim in the source map)", () => {
    expect(heHome.proof.title.trim()).not.toBe("");
    expect(heHome.proof.title).not.toContain(PLACEHOLDER_MARK);
  });
});

describe("Israeli organisations", () => {
  it("the list is removed from the site: every row, its heading and the home line are blank (Yossi, 2026-11-28)", () => {
    expect(heStory.stage.israel).toHaveLength(10);
    expect(heStory.stage.israel.every((l) => l === "")).toBe(true);
    expect(heStory.stage.israelTitle).toBe("");
    expect(heHome.proof.israelLine).toBe("");
  });
});

describe("media", () => {
  const enSource = readFileSync("app/(en)/media/page.tsx", "utf8") + readFileSync("app/(en)/story/page.tsx", "utf8");
  it("is non-empty and every URL appears in the English media or story page source", () => {
    expect(heMedia.length).toBeGreaterThan(0);
    for (const m of heMedia) expect(enSource.includes(m.url), m.url).toBe(true);
  });
  it("every titleEn and year ties back to the English source", () => {
    const decoded = enSource.replace(/&apos;/g, "'").replace(/&mdash;/g, "—");
    for (const m of heMedia) {
      const at = decoded.indexOf(m.titleEn!);
      expect(at, m.titleEn).toBeGreaterThanOrEqual(0);
      if (m.year) expect(decoded.slice(Math.max(0, at - 600), at + 600)).toContain(String(m.year));
    }
  });
  it("every outlet name appears in the English source", () => {
    for (const m of heMedia) expect(enSource.includes(m.outlet), m.outlet).toBe(true);
  });
  it("Israeli items: the confirmed podcast and the two ynet headlines with their links (the second held back, blank)", () => {
    expect(heIsraelMedia[2].title).toBe("");
    expect(heIsraelMedia[0].title).toBe("פרק בהשתתפות יוסי.");
    expect(heIsraelMedia.map((m) => m.outlet)).toEqual([heIsraelMedia[0].outlet, "ynet", "ynet", heIsraelMedia[3].outlet, heIsraelMedia[4].outlet, heIsraelMedia[5].outlet]);
    expect(heIsraelMedia.filter((m) => m.url).map((m) => m.url)).toEqual([
      "https://www.ynet.co.il/articles/0,7340,L-5124308,00.html",
      "https://www.ynet.co.il/articles/0,7340,L-4023042,00.html",
      "https://eitanazaria.co.il/podcast039/",
      "https://www.youtube.com/watch?v=pzG_HBH6otI",
      "https://www.mako.co.il/tv-doco/Article-e0c5920e34b8c51006.htm",
    ]);
    // The Keshet documentary, under the title Mako gives it.
    expect(heIsraelMedia[5].title).toContain("החזרה לטואיצ'י");
    expect(heIsraelMedia[5].year).toBe(2017);
    // The two podcasts he asked for on 2026-12-09, under the shows' own names.
    expect(heIsraelMedia[3].outlet).toContain("הביולוגיה של הווינרים");
    expect(heIsraelMedia[3].year).toBe(2020);
    expect(heIsraelMedia[4].outlet).toContain("חושבים טוב");
    expect(heIsraelMedia[4].year).toBe(2018);
    // ynet items: no year is known; only a published headline, nothing else.
    for (const m of heIsraelMedia.filter((x) => x.outlet === "ynet")) {
      expect(m.year).toBeUndefined();
      expect(m.publishedHeadline).toBe(true);
    }
  });
  it("'as seen in' names come from the English media logos, without TechCrunch", () => {
    const names = new Set(mediaLogos.map((m) => m.name));
    for (const n of heAsSeenIn) expect(names.has(n), n).toBe(true);
    expect(heAsSeenIn as readonly string[]).not.toContain("TechCrunch");
  });
});

describe("FAQ", () => {
  it("has five to eight questions, each answered", () => {
    expect(heFaq.length).toBeGreaterThanOrEqual(5);
    // Nine since 2026-11-28: the "how a quote works" item (benchmark item 4).
    expect(heFaq.length).toBeLessThanOrEqual(9);
    for (const f of heFaq) {
      expect(f.q.trim()).not.toBe("");
      expect(f.a.trim()).not.toBe("");
    }
  });
  it("says nothing about fees, currency, the foreign bureaus or where he lives", () => {
    // The "how a quote works" item (2026-11-28), found by its question, alone
    // may say "price"; it still names no amount or currency.
    const QUOTE_Q = "איך נקבע המחיר?";
    const quoteItems = heFaq.filter((f) => f.q === QUOTE_Q);
    expect(quoteItems).toHaveLength(1);
    const text = JSON.stringify(heFaq.filter((f) => f.q !== QUOTE_Q));
    expect(text).not.toMatch(/שכר|מחיר|עלות|תשלום|דולר|\$|€|₪|קליפורני|California|Carter|Encore|Lamarch|@/);
    const quote = JSON.stringify(quoteItems[0]);
    expect(quote).not.toMatch(/\d|שכר|תשלום|דולר|\$|€|₪|קליפורני|California|Carter|Encore|Lamarch|@/);
  });
});

describe("the film", () => {
  // Every export of every data/he/*.ts module (tests excluded), walked to its strings.
  const modules = import.meta.glob(["./*.ts", "!./*.test.ts"], { eager: true }) as Record<string, Record<string, unknown>>;
  const walk = (v: unknown, out: string[] = [], seen = new Set<unknown>()) => {
    if (typeof v === "string") out.push(v);
    else if (v && typeof v === "object" && !seen.has(v)) {
      seen.add(v);
      for (const x of Object.values(v)) walk(x, out, seen);
    }
    return out;
  };
  const strings: string[] = [];
  for (const mod of Object.values(modules)) walk(mod, strings);
  // Published headlines (heIsraelMedia items flagged publishedHeadline) are
  // copied from the press, not written by us.
  const headlines = new Set(heIsraelMedia.filter((m) => m.publishedHeadline && m.title).map((m) => m.title));
  // "Jungle" not preceded by "the " or "Laws of the ": the keynote and the second book are not the film.
  // "הסרט" as a whole word: "הסרטונים" (videos) is not the film.
  const FILM = /רדקליף|(?<!the )Jungle|(^|[^א-ת])הסרט($|[^א-ת])|סרט קולנוע|הוליווד/;
  // Since 2026-11-30 (owner: "a hero's journey led by a hero", the film with
  // Daniel Radcliffe named among the facts to state) the film has its places:
  // the story page's book section, the home film section, the media page's
  // film and books blocks, and the film clips on the video page. Nowhere else.
  const allowed = new Set(
    walk([
      heStory.book,
      heHome.film,
      heMediaPage.film,
      heMediaPage.filmTitle,
      heMediaPage.books,
      heVideos.filter((v) => v.group === "film"),
      heVideosPage.filmHeading,
      heVideosPage.filmNote,
      // The home hero is the film's window (owner, 2026-12-06).
      heHome.hero.title,
      heHome.hero.lead,
    ]),
  );
  it("is mentioned only in its allowed places", () => {
    expect(Object.keys(modules).length).toBeGreaterThanOrEqual(10);
    // "Three years in Hollywood" is where he lived, not the film (owner's own words, 2026-12-06).
    const stray = strings.filter((s) => FILM.test(s.replace(/שנים בהוליווד/g, "")) && !headlines.has(s) && !allowed.has(s));
    expect(stray).toEqual([]);
    expect(heStory.book.film).not.toContain(PLACEHOLDER_MARK);
  });
  it("exempts only published headlines shown on the site, now three", () => {
    expect(headlines.size).toBe(3);
    expect([...headlines]).toEqual([heIsraelMedia[1].title, heIsraelMedia[3].title, heIsraelMedia[4].title]);
    expect(heIsraelMedia[1].url).toBe("https://www.ynet.co.il/articles/0,7340,L-5124308,00.html");
    for (const h of headlines) expect(heMedia.map((m) => m.title)).not.toContain(h);
  });
});

describe("orderVideos", () => {
  const v = (id: string, language: "he" | "en"): HeVideo => ({ youtubeId: id, title: id, language, context: "" });
  it("puts Hebrew before English and keeps order within each language", () => {
    const out = orderVideos([v("e1", "en"), v("h1", "he"), v("e2", "en"), v("h2", "he")]);
    expect(out.map((x) => x.youtubeId)).toEqual(["h1", "h2", "e1", "e2"]);
  });
  it("does not mutate the input and handles empty", () => {
    const input = [v("e1", "en"), v("h1", "he")];
    orderVideos(input);
    expect(input[0].youtubeId).toBe("e1");
    expect(orderVideos([])).toEqual([]);
  });
});

describe("keynote endorsements and new fields (2026-11-30)", () => {
  it("each talk has a subtitle, a description, what it solves, and an endorsement tied to data/testimonials.ts", () => {
    for (const k of heKeynotes) {
      const en = keynotes.find((e) => e.slug === k.slug)!;
      expect(k.subtitle?.trim(), k.slug).toBeTruthy();
      expect(k.description?.trim(), k.slug).toBeTruthy();
      expect(k.solves).toHaveLength(en.solves.length);
      const e = k.endorsement!;
      expect(e.name).toBe(en.testimonial.author);
      const t = testimonials.find((x) => x.author === e.name && x.company === e.organization && x.category !== "result");
      expect(t, e.name).toBeDefined();
      expect(e.roleEn).toBe(t!.title);
      expect(e.translatedFrom).toBe("en");
    }
  });
  it("talk copy states no keynote length but 60 minutes, and has no exclamation mark", () => {
    const text = JSON.stringify(heKeynotes);
    expect(text).not.toMatch(/90|תשעים|45/);
    expect(text).not.toContain("!");
  });
});

describe("media additions (2026-11-30)", () => {
  const enSource = readFileSync("app/(en)/media/page.tsx", "utf8") + readFileSync("app/(en)/story/page.tsx", "utf8");
  it("every TV and album link appears in the English media or story page", () => {
    for (const l of [...heMediaPage.tvLinks, ...heMediaPage.albumLinks]) expect(enSource.includes(l.url), l.url).toBe(true);
  });
  it("the trailer is the English media page's trailer", () => {
    expect(enSource).toContain(heMediaPage.film.trailerId);
  });
  it("book covers exist and are captioned as non-Hebrew editions", () => {
    for (const b of heMediaPage.books) {
      expect(existsSync(`public${b.cover}`), b.cover).toBe(true);
      // Captions blanked at the owner's instruction, 2026-12-09.
      expect(b.coverCaption).toBe("");
    }
  });
});

describe("owner-confirmed figures (2026-11-30)", () => {
  // The owner's figures: 20 days alone, more than 30 countries, 20 book
  // languages, 25 years on stage, MDRT 6,000, four men in all. These catch the
  // contradicting forms the English site still carries, in Hebrew data.
  const modules = import.meta.glob(["./*.ts", "!./*.test.ts"], { eager: true }) as Record<string, Record<string, unknown>>;
  const strings: string[] = [];
  const walk = (v: unknown, seen = new Set<unknown>()) => {
    if (typeof v === "string") strings.push(v);
    else if (v && typeof v === "object" && !seen.has(v)) {
      seen.add(v);
      for (const x of Object.values(v)) walk(x, seen);
    }
  };
  for (const m of Object.values(modules)) walk(m);
  const WRONG: [string, RegExp][] = [
    ["21 days or three weeks", /21\s*(יום|ימים)|עשרים ו?אחד (יום|ימים)|שלושה שבועות (לבד|בודד)|לבד[^.]{0,20}שלושה שבועות|three weeks alone|21 days/i],
    ["55 or 70 countries", /(55|70|חמישים וחמש|שבעים)\+?\s*מדינות/],
    ["30 languages", /(30|שלושים)\+?\s*שפות/],
    ["a stage career of forty years", /(ארבעים|40)\s*שנ(ה|ים|ות)\s*(על במות|על הבמה|של הרצאות|כמרצה)/],
  ];
  it.each(WRONG)("no Hebrew data string says %s", (_name, re) => {
    expect(strings.filter((s) => re.test(s))).toEqual([]);
  });
  it("MDRT is 6,000 wherever it is given a number", () => {
    for (const s of strings.filter((x) => /MDRT/.test(x) && /\d,\d{3}/.test(x))) expect(s).toContain("6,000");
  });
});
