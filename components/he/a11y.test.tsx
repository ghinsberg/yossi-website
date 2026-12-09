import { describe, it, expect } from "vitest";
import { OWNER_EMAIL } from "@/lib/contact";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import HomePage from "@/app/(he)/he/page";
import HasipurPage from "@/app/(he)/he/hasipur/page";
import HartzaotPage from "@/app/(he)/he/hartzaot/page";
import VideoPage from "@/app/(he)/he/video/page";
import HamlatzotPage from "@/app/(he)/he/hamlatzot/page";
import TikshoretPage from "@/app/(he)/he/tikshoret/page";
import SheelotPage from "@/app/(he)/he/sheelot/page";
import HazmanaPage from "@/app/(he)/he/hazmana/page";
import TodaPage from "@/app/(he)/he/toda/page";
import NegishutPage, { metadata as negMeta } from "@/app/(he)/he/negishut/page";
import PratiyutPage, { metadata as priMeta } from "@/app/(he)/he/pratiyut/page";
import LawsPage from "@/app/(he)/he/hukei-hajungle/page";
import TechniquesPage from "@/app/(he)/he/shtei-hatechnikot/page";
import BeyondPage from "@/app/(he)/he/meever-labama/page";
import NotFound from "@/app/(he)/he/not-found";
import HeHeader from "./HeHeader";
import HeFooter from "./HeFooter";
import HeMobileCTA from "./HeMobileCTA";
import { AGENT_ORDER_SCRIPT } from "@/lib/he/agentOrder";
import { heBooking } from "@/data/he/booking";
import { heLegal } from "@/data/he/legal";
import { PLACEHOLDER_MARK, heSite } from "@/data/he/site";
import HeDraftBanner from "./HeDraftBanner";
import { findLaunchBlockers } from "../../scripts/check-he-launch.mjs";

const pages = {
  home: HomePage, hasipur: HasipurPage, hartzaot: HartzaotPage, video: VideoPage,
  hamlatzot: HamlatzotPage, tikshoret: TikshoretPage, sheelot: SheelotPage,
  hazmana: HazmanaPage, toda: TodaPage, negishut: NegishutPage, pratiyut: PratiyutPage, laws: LawsPage, techniques: TechniquesPage, beyond: BeyondPage, notFound: NotFound,
};
const count = (html: string, needle: string) => html.split(needle).length - 1;
const layoutSrc = readFileSync("app/(he)/he/layout.tsx", "utf8");

describe("every Hebrew page", () => {
  for (const [name, Page] of Object.entries(pages)) {
    const html = renderToStaticMarkup(<Page />);
    it(`${name}: exactly one h1, no skipped heading level, every img has alt`, () => {
      expect(count(html, "<h1")).toBe(1);
      const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
      let max = 0;
      for (const l of levels) {
        expect(l).toBeLessThanOrEqual(max + 1);
        max = Math.max(max, l);
      }
      for (const img of html.match(/<img\b[^>]*>/g) ?? []) {
        expect(img).toMatch(/\salt="[^"]+"/);
      }
    });
  }
  it("home renders its images with non-empty alt text", () => {
    const imgs = renderToStaticMarkup(<HomePage />).match(/<img\b[^>]*>/g) ?? [];
    expect(imgs.length).toBeGreaterThanOrEqual(2);
  });
});

describe("layout", () => {
  it("is lang=he dir=rtl and main is the skip-link target", () => {
    expect(layoutSrc).toContain('lang="he"');
    expect(layoutSrc).toContain('dir="rtl"');
    expect(layoutSrc).toMatch(/<main id="main" tabIndex=\{-1\}/);
  });
  it("layout no longer captures an agent tag from the link (removed 2026-11-28)", () => {
    expect(layoutSrc).not.toContain("AgentTagCapture");
  });
  it("layout loads Heebo once and binds it to both font variables", () => {
    expect(layoutSrc.match(/import "@\/app\/fonts-he\.css";/g)).toHaveLength(1);
    const fontsCss = readFileSync("app/fonts-he.css", "utf8");
    expect(fontsCss).toContain('--font-heading: "Heebo", "Heebo Fallback";');
    expect(fontsCss).toContain('--font-body: "Heebo", "Heebo Fallback";');
  });
});

describe("draft banner", () => {
  const html = renderToStaticMarkup(<HeDraftBanner />);
  it("is rendered once by the layout, before the header", () => {
    expect(layoutSrc.match(/<HeDraftBanner \/>/g)).toHaveLength(1);
    expect(layoutSrc.indexOf("<HeDraftBanner />")).toBeLessThan(layoutSrc.indexOf("<HeHeader />"));
  });
  it("is a sticky, labelled note with the draft text and stamp, and holds nothing focusable", () => {
    expect(html).toContain("data-draft-banner");
    expect(html).toContain('role="note"');
    expect(html).toContain(`aria-label="${heSite.draftBanner.label}"`);
    expect(html).toContain(heSite.draftBanner.text);
    expect(html).toContain(PLACEHOLDER_MARK);
    expect(html).toMatch(/class="sticky top-0 [^"]*h-8/);
    expect(html).not.toMatch(/<(a|button|input)\b/);
  });
  it("sits above the header, whose sticky offset is the banner height set in the layout", () => {
    expect(html).toMatch(/z-\[45\]/);
    expect(layoutSrc).toContain("[--he-banner-h:2rem]");
    expect(renderToStaticMarkup(<HeHeader />)).toContain("sticky top-[var(--he-banner-h,0px)] z-40");
  });
});

describe("header", () => {
  const html = renderToStaticMarkup(<HeHeader />);
  it("skip link is the first focusable element and targets #main", () => {
    const firstFocusable = html.match(/<(a|button)\b[^>]*>/)![0];
    expect(firstFocusable).toContain('href="#main"');
  });
  it("menu toggle names the menu it controls and the menu has that id", () => {
    expect(html).toContain('aria-controls="he-mobile-menu"');
    expect(html).toContain('id="he-mobile-menu"');
    expect(html).toContain('aria-expanded="false"');
  });
  it("closed menu is inert and hidden from assistive tech", () => {
    const menu = html.match(/<div[^>]*id="he-mobile-menu"[^>]*>/)![0];
    expect(menu).toContain('aria-hidden="true"');
    expect(menu).toContain("inert");
  });
  it("labels every nav landmark", () => {
    for (const nav of html.match(/<nav\b[^>]*>/g)!) expect(nav).toContain("aria-label=");
  });
});

describe("mobile bar: one control", () => {
  const html = renderToStaticMarkup(<HeMobileCTA />);
  it("holds exactly one control, the booking link, and no call or WhatsApp button", () => {
    expect(html.match(/<(a|button)\b/g)).toHaveLength(1);
    // Straight to the form, also on the booking page itself (where /hazmana alone would do nothing).
    expect(html).toMatch(/<a [^>]*href="\/hazmana#tofes"/);
    expect(html).toContain(heSite.bookingLabel);
    expect(html).not.toContain("tel:");
    expect(html).not.toContain("wa.me");
    expect(html).not.toContain("<svg");
  });
  it("the bar's retired accessible names are blank, the keys kept", () => {
    expect(heBooking.agentContact.callAria).toBe("");
    expect(heBooking.agentContact.whatsappAria).toBe("");
  });
});

describe("layout: the agent order script", () => {
  it("is inline in <head>, once, before anything is painted, and <html> allows the attribute it sets", () => {
    expect(layoutSrc.match(/__html: AGENT_ORDER_SCRIPT/g)).toHaveLength(1);
    expect(layoutSrc.indexOf("AGENT_ORDER_SCRIPT }}")).toBeLessThan(layoutSrc.indexOf("<body"));
    expect(layoutSrc).toMatch(/<html lang="he" dir="rtl" className="h-full" suppressHydrationWarning>/);
    expect(AGENT_ORDER_SCRIPT).toContain("data-agent-order");
  });
});

describe("footer and mobile bar", () => {
  it("footer has labelled navs and links both legal pages", () => {
    const html = renderToStaticMarkup(<HeFooter />);
    for (const nav of html.match(/<nav\b[^>]*>/g)!) expect(nav).toContain("aria-label=");
    expect(html).toContain('href="/negishut"');
    expect(html).toContain('href="/pratiyut"');
  });
  it("footer leaves room for the fixed booking bar up to the same breakpoint the bar hides at", () => {
    const footer = renderToStaticMarkup(<HeFooter />);
    const bar = renderToStaticMarkup(<HeMobileCTA />);
    expect(footer).toContain("pb-[calc(6rem+env(safe-area-inset-bottom))]");
    expect(bar).toContain("fixed bottom-0");
    // The header shows its booking button from lg, so the bar must stay until lg.
    expect(bar).toContain("lg:hidden");
    expect(bar).not.toContain("md:hidden");
    expect(footer).toContain("lg:pb-16");
    expect(footer).not.toContain("md:pb-16");
  });
  it("links the English site with hrefLang only, outside the legal nav", () => {
    const html = renderToStaticMarkup(<HeFooter />);
    const legal = html.match(/<nav aria-label="[^"]*"[^>]*>(?:(?!<\/nav>)[\s\S])*<\/nav>/g)!.pop()!;
    expect(legal).not.toContain("https://yossighinsberg.com");
    const link = html.match(/<a[^>]*href="https:\/\/yossighinsberg.com"[^>]*>/)![0];
    expect(link).toContain('hrefLang="en"');
    expect(link).not.toMatch(/\slang="en"/);
  });
});

describe("legal pages", () => {
  it("every Hebrew line is a draft the launch gate counts, with Hebrew titles in metadata", () => {
    const src = readFileSync("data/he/legal.ts", "utf8");
    const flagged = new Set(findLaunchBlockers([{ path: "data/he/legal.ts", text: src }]).map((b) => b.line));
    src.split("\n").forEach((l, i) => {
      if (/[\u0590-\u05FF]/.test(l) && !l.trim().startsWith("//")) expect(flagged.has(i + 1), `legal.ts:${i + 1}`).toBe(true);
    });
    expect(negMeta.title).toBe(heLegal.accessibility.metaTitle);
    expect(priMeta.title).toBe(heLegal.privacy.metaTitle);
  });
  it("are filled in: no empty rows, no list of things still to supply, a way to write, a date", () => {
    for (const [html, section] of [
      [renderToStaticMarkup(<NegishutPage />), heLegal.accessibility],
      [renderToStaticMarkup(<PratiyutPage />), heLegal.privacy],
    ] as const) {
      for (const li of html.match(/<li>[\s\S]*?<\/li>/g) ?? []) expect(li.replace(/<[^>]+>/g, "").trim()).not.toBe("");
      expect(html).not.toContain("data-placeholder");
      // Answered 2026-12-10 (owner): nothing is left for someone to supply.
      expect(section.missing.every((m) => m === "")).toBe(true);
      expect(html).not.toContain("data-to-complete");
      expect(html).not.toContain(section.missingTitle);
      expect(html).toContain(`href="mailto:${OWNER_EMAIL}"`);
      expect(html).toContain(section.contact);
      expect(html).toContain(section.updated);
    }
  });
  it("says what the site does, and claims no legal status it does not have", () => {
    const text = JSON.stringify(heLegal);
    // The address is the form's own (lib/contact.ts), never a second copy typed here.
    expect(text).not.toMatch(/@|tel:/);
    // Built to the international guidelines and checked by a tool: said. A formal audit or
    // conformance with the Israeli standard: not claimed.
    expect(text).toContain("WCAG 2.1");
    expect(text).not.toMatch(/5568|תקן ישראלי|עומד בדרישות|מונגש על פי חוק/);
    // Owner's choices: enquiries kept two years, requests answered within 30 days.
    expect(text).toContain("שנתיים");
    expect(text).toContain("30 יום");
    // Every outside service the Hebrew site sends something to is named.
    for (const name of ["Vercel", "Resend", "Railway", "Anthropic", "OpenAI", "Qdrant", "ElevenLabs", "YouTube"]) {
      expect(text, name).toContain(name);
    }
  });
});

describe("video embed", () => {
  it("uses the privacy-enhanced YouTube host", async () => {
    const { default: Embed } = await import("./HeVideoEmbed");
    const html = renderToStaticMarkup(<Embed youtubeId="abc" title="t" />);
    expect(html).toContain('src="https://www.youtube-nocookie.com/embed/abc"');
    expect(html).not.toContain("www.youtube.com");
  });
});
