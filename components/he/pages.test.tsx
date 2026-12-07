import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ListOrNothing from "./ListOrNothing";
import HamlatzotPage from "@/app/(he)/he/hamlatzot/page";
import HartzaotPage from "@/app/(he)/he/hartzaot/page";
import VideoPage from "@/app/(he)/he/video/page";
import TikshoretPage from "@/app/(he)/he/tikshoret/page";
import SheelotPage from "@/app/(he)/he/sheelot/page";
import HasipurPage from "@/app/(he)/he/hasipur/page";
import HomePage from "@/app/(he)/he/page";
import { heHome } from "@/data/he/home";
import TodaPage, { metadata as todaMeta } from "@/app/(he)/he/toda/page";
import HeText, { splitLatin } from "./HeText";
import { displayTitleEn } from "./VideoList";
import { readFileSync } from "node:fs";
import { heKeynotes, heKeynoteNames, heKeynotesPage } from "@/data/he/keynotes";
import { heEndorsements, heEndorsementsPage } from "@/data/he/endorsements";
import { heVideos, heVideosPage } from "@/data/he/videos";
import { heFaq } from "@/data/he/faq";
import { heIsraelMedia, heMedia, heMediaPage } from "@/data/he/media";
import { heStory } from "@/data/he/story";

const count = (html: string, needle: string) => html.split(needle).length - 1;

describe("ListOrNothing", () => {
  it("renders nothing at all for an empty list: no section, no heading, no placeholder", () => {
    const html = renderToStaticMarkup(
      <ListOrNothing items={[]}>
        {() => (
          <section>
            <h2>t</h2>
            <ul data-list />
          </section>
        )}
      </ListOrNothing>,
    );
    expect(html).toBe("");
  });
  it("renders the list when there are items", () => {
    const html = renderToStaticMarkup(
      <ListOrNothing items={[1]}>
        {() => <ul data-list />}
      </ListOrNothing>,
    );
    expect(html).toContain("data-list");
  });
});

describe("pages with content", () => {
  const listPages = { hamlatzot: HamlatzotPage, hartzaot: HartzaotPage, video: VideoPage, sheelot: SheelotPage };
  for (const [name, Page] of Object.entries(listPages)) {
    it(`${name}: one h1, no Placeholder, no empty list or headings`, () => {
      const html = renderToStaticMarkup(<Page />);
      expect(count(html, "<h1")).toBe(1);
      expect(html).not.toContain("data-placeholder");
      expect(html).not.toMatch(/<ul[^>]*><\/ul>/);
      expect(html).not.toMatch(/<h[23][^>]*><\/h[23]>/);
    });
  }
  it("hartzaot renders every keynote with its English name in a Latin-isolated bdi", () => {
    const html = renderToStaticMarkup(<HartzaotPage />);
    // One card per talk (each card also lists what it solves, and the page has three format cards).
    expect(count(html, 'class="rounded-2xl border border-brand-gold/20 bg-brand-surface/30 p-6 md:p-8"')).toBe(heKeynotes.length);
    for (const k of heKeynotes) expect(html).toContain(`<bdi lang="en">${k.titleEn}</bdi>`);
  });
  it("hamlatzot renders every endorsement with the translated-from-English note", () => {
    const html = renderToStaticMarkup(<HamlatzotPage />);
    expect(count(html, "<blockquote")).toBe(heEndorsements.length);
    expect(count(html, heEndorsementsPage.translatedNote)).toBe(heEndorsements.length);
    for (const e of heEndorsements) expect(html).toContain(`<bdi>${e.organization.replace("&", "&amp;")}</bdi>`);
  });
  it("video renders one embed per clip, the Israeli group first, then the world group, then the film", () => {
    const html = renderToStaticMarkup(<VideoPage />);
    expect(count(html, "<iframe")).toBe(heVideos.length);
    expect(count(html, "<h2")).toBe(3);
    expect(html.indexOf(heVideosPage.hebrewHeading)).toBeLessThan(html.indexOf(heVideosPage.englishHeading));
    expect(html.indexOf("embed/BDGQx1V1MK0")).toBeLessThan(html.indexOf("embed/Zlztb8QXGTg"));
    expect(html.indexOf("embed/4nKdAjljNhU")).toBeLessThan(html.indexOf("embed/BDGQx1V1MK0"));
    expect(heVideosPage.hebrewHeading).not.toBe("בעברית");
  });
  it("video shows English titles with a comma where the English data has an em dash", () => {
    const html = renderToStaticMarkup(<VideoPage />);
    expect(html).not.toContain("—");
    expect(html).toContain("Once in a Lifetime, Amazon Expedition");
    expect(displayTitleEn("A — B")).toBe("A, B");
  });
  it("hamlatzot shows Chris Varelas's English title in a Latin-isolated bdi", () => {
    expect(renderToStaticMarkup(<HamlatzotPage />)).toContain('<bdi lang="en">Head of National Investment Bank</bdi>');
  });
  it("sheelot names the keynote from the keynote data, not a second literal", () => {
    const html = renderToStaticMarkup(<SheelotPage />);
    expect(html).toContain(heKeynoteNames.realVsImaginary);
    expect(readFileSync("data/he/faq.ts", "utf8")).toContain("${heKeynoteNames.realVsImaginary}");
  });
  it("tikshoret shows no em dash", () => {
    expect(renderToStaticMarkup(<TikshoretPage />)).not.toContain("—");
  });
  it("sheelot renders every question", () => {
    expect(count(renderToStaticMarkup(<SheelotPage />), "<details")).toBe(heFaq.length);
  });
  it("tikshoret shows the Israeli items first, then the international ones, and no placeholder", () => {
    const html = renderToStaticMarkup(<TikshoretPage />);
    expect(count(html, "<h1")).toBe(1);
    expect(html).not.toContain("data-placeholder");
    // Three items are kept in the data (keys and order fixed); the second ynet
    // item is blanked (held back) and renders nothing at all, not even its link.
    expect(heIsraelMedia.length).toBe(3);
    const shown = heIsraelMedia.filter((m) => m.title);
    expect(shown).toHaveLength(2);
    expect(html.indexOf(heMediaPage.israelTitle)).toBeLessThan(html.indexOf(heMediaPage.worldTitle));
    for (const m of heMedia) expect(html).toContain(`href="${m.url}"`);
    for (const m of shown) if (m.url) expect(html).toContain(`href="${m.url}"`);
    expect(html).not.toContain(heIsraelMedia[2].url!);
    expect(html).not.toMatch(/<li[^>]*>\s*<\/li>|<p[^>]*><\/p>/);
    // No link is known for the podcast, so it renders none.
    expect(count(html, heMediaPage.readCta)).toBe(heMedia.length + shown.filter((m) => m.url).length);
  });
});

describe("story and thanks", () => {
  it("story has one h1, no placeholders, the film poster at the top, and not the 1981 photo", () => {
    const html = renderToStaticMarkup(<HasipurPage />);
    expect(count(html, "<h1")).toBe(1);
    expect(html).not.toContain("data-placeholder");
    // The film sentence and the poster's alt text.
    expect(count(html, "רדקליף")).toBe(2);
    expect(html).toContain("jungle-book-usa.jpg");
    expect(html).not.toContain("rescue-1981");
    // The poster comes before the stage section.
    expect(html.indexOf("jungle-book-usa.jpg")).toBeLessThan(html.indexOf(heStory.stage.title));
  });
  it("story shows no Israeli list and no empty heading where it was (removed 2026-11-28)", () => {
    const html = renderToStaticMarkup(<HasipurPage />);
    expect(heStory.stage.israel).toHaveLength(10);
    expect(heStory.stage.israel.filter(Boolean)).toHaveLength(0);
    expect(html).not.toMatch(/<li>\s*<\/li>|<p[^>]*><\/p>|<h[23][^>]*><\/h[23]>/);
    for (const gone of ["כפר כמא", "Nataraj", "פסטורל", "INSIDERS"]) expect(html).not.toContain(gone);
    expect(html).toContain(heStory.stage.giveTitle);
    // The Shalva line is blanked and renders nothing.
    expect(heStory.stage.shalva).toBe("");
  });
  it("story isolates Latin names in bdi", () => {
    const html = renderToStaticMarkup(<HasipurPage />);
    for (const name of ["Blinq", "Headbox", "MDRT", "CITA", "Lino Cambi"]) expect(html).toContain(`<bdi>${name}`);
  });
  it("thanks has one h1 and is noindex", () => {
    expect(count(renderToStaticMarkup(<TodaPage />), "<h1")).toBe(1);
    expect(todaMeta.robots).toMatchObject({ index: false });
  });
});

describe("HeText", () => {
  it("wraps each Latin run in bdi and leaves Hebrew and numbers alone", () => {
    expect(splitLatin("ב-2008 עם Avishai Barnatan ו-Amir Paiss.")).toEqual([
      { text: "ב-2008 עם ", latin: false },
      { text: "Avishai Barnatan", latin: true },
      { text: " ו-", latin: false },
      { text: "Amir Paiss", latin: true },
      { text: ".", latin: false },
    ]);
    expect(splitLatin("שלום")).toEqual([{ text: "שלום", latin: false }]);
    expect(renderToStaticMarkup(<HeText>{"כנס ASPIRE, ICE קרקוב"}</HeText>)).toBe("כנס <bdi>ASPIRE, ICE</bdi> קרקוב");
  });
});

describe("talk facts and event types (benchmark items 2 and 3)", () => {
  const html = renderToStaticMarkup(<HartzaotPage />);
  const f = heKeynotesPage.facts;
  it("one shared block above the talks: length, language, format, event types, rendered once", () => {
    expect(count(html, "data-talk-facts")).toBe(1);
    for (const v of [f.lengthLabel, f.length, f.languagesLabel, f.languages, f.formatsLabel, f.formats, heKeynotesPage.eventsLabel, heKeynotesPage.events]) {
      expect(v).not.toBe("");
      expect(count(html, `>${v}`)).toBe(1);
    }
    expect(html.indexOf("data-talk-facts")).toBeLessThan(html.indexOf("<li"));
  });
  it("length states only what both English sources support: 60 minutes, no 45-90 range", () => {
    expect(f.length).toContain("60");
    expect(f.length).not.toMatch(/45|90/);
  });
  it("the event types name no season or holiday", () => {
    expect(heKeynotesPage.events).not.toMatch(/חג|פסח|ראש השנה|חנוכה|יום האישה|מלחמה|זיכרון|קיץ|חורף/);
  });
});

describe("FAQ: how a quote works (benchmark item 4)", () => {
  const quote = heFaq.find((f) => f.q === "איך נקבע המחיר?")!;
  it("is the last item, renders on the FAQ page, names no price and no reply time", () => {
    expect(quote.q).toMatch(/מחיר/);
    expect(renderToStaticMarkup(<SheelotPage />)).toContain(quote.a);
    expect(quote.a).not.toMatch(/\d/);
    expect(quote.a).not.toMatch(/₪|\$|שקל|שעות/);
  });
});

describe("video captions and the logo heading (benchmark items 5 and 6)", () => {
  const home = renderToStaticMarkup(<HomePage />);
  it("the English reel is the main screen on home and on the videos page, with its measured length (owner 2026-12-07, until his Hebrew film replaces it)", () => {
    const videos = renderToStaticMarkup(<VideoPage />);
    const esc = (t: string) => t.replace(/"/g, "&quot;");
    expect(videos).toContain(esc(heHome.reel.caption));
    expect(videos).toContain(heHome.reel.duration);
    expect(videos).toContain("/videos/speaker-reel.mp4");
    expect(home).toContain("/videos/speaker-reel.mp4");
    expect(home).not.toContain(heHome.israelVideo.youtubeId);
    // ffprobe on public/videos/speaker-reel.mp4: 75.32 s.
    expect(heHome.reel.duration).toBe("אורך: דקה ורבע.");
  });
  it("the videos page carries the same Calcalist 2018 caption", () => {
    const v = heVideos.find((x) => x.youtubeId === heHome.israelVideo.youtubeId)!;
    expect(v.context).toMatch(/כלכליסט.*2018/);
    expect(renderToStaticMarkup(<VideoPage />)).toContain(v.context);
  });
  it("the logo heading says abroad and carries no count", () => {
    expect(home).toContain(heHome.proof.title);
    expect(heHome.proof.title).toMatch(/העולם/);
    expect(heHome.proof.title).not.toMatch(/\d/);
  });
});
