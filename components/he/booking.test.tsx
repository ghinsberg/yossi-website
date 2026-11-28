import { afterEach, describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import HeAgentCard from "./HeAgentCard";
import HeBookingForm, { enquiryAgentTag, ErrorSummary, FieldError, errorSummaryFor, errorSummaryText, validateHeForm, waitForMinimumFill } from "./HeBookingForm";
import { HE_MIN_FILL_MS, isHebrewSpam } from "@/lib/contact";
import BookingPage, { metadata } from "@/app/(he)/he/hazmana/page";
import { agents, resolveAgent } from "@/data/he/agents";
import { heBooking } from "@/data/he/booking";
import HeMobileCTA from "./HeMobileCTA";
import HebrewRootLayout from "@/app/(he)/he/layout";
import HomePage from "@/app/(he)/he/page";
import HasipurPage from "@/app/(he)/he/hasipur/page";
import HartzaotPage from "@/app/(he)/he/hartzaot/page";
import VideoPage from "@/app/(he)/he/video/page";
import HamlatzotPage from "@/app/(he)/he/hamlatzot/page";
import TikshoretPage from "@/app/(he)/he/tikshoret/page";
import SheelotPage from "@/app/(he)/he/sheelot/page";
import TodaPage from "@/app/(he)/he/toda/page";
import NegishutPage from "@/app/(he)/he/negishut/page";
import PratiyutPage from "@/app/(he)/he/pratiyut/page";
import HeNotFound from "@/app/(he)/he/not-found";

describe("HeAgentCard", () => {
  it("shows each agent's Hebrew name and nothing of the other", () => {
    const [rafi, gilat] = agents;
    const r = renderToStaticMarkup(<HeAgentCard agent={rafi} />);
    const g = renderToStaticMarkup(<HeAgentCard agent={gilat} />);
    expect(r).toContain(rafi.nameHe);
    expect(r).not.toContain(gilat.nameHe);
    expect(g).toContain(gilat.nameHe);
    expect(g).not.toContain(rafi.nameHe);
  });
  it("renders no phone or email while they are null", () => {
    const html = renderToStaticMarkup(<HeAgentCard agent={{ ...agents[0], phone: null, email: null, whatsapp: null }} />);
    expect(html).not.toContain("tel:");
    expect(html).not.toContain("@");
    expect(html).not.toContain(heBooking.agentCard.phoneLabel);
    expect(html).not.toContain(heBooking.agentCard.emailLabel);
  });
  it("renders phone and email once they are set", () => {
    const html = renderToStaticMarkup(<HeAgentCard agent={{ ...agents[0], phone: "050-111", email: "a@b.co" }} />);
    expect(html).toContain("050-111");
    expect(html).toContain("a@b.co");
  });
  it("never shows a raw tag: hostile input resolves to a known agent first", () => {
    const html = renderToStaticMarkup(<HeAgentCard agent={resolveAgent("<script>alert(1)</script>")} />);
    expect(html).not.toContain("script");
    expect(html).toContain(agents[0].nameHe);
  });
});

describe("HeAgentCard contact links", () => {
  const rafi = resolveAgent("rafi");
  const gilat = resolveAgent("gilat");
  const r = renderToStaticMarkup(<HeAgentCard agent={rafi} />);
  const g = renderToStaticMarkup(<HeAgentCard agent={gilat} />);
  it("rafi: tel link and email, LTR in bdi; no WhatsApp button", () => {
    expect(r).toContain('href="tel:+972777140000"');
    expect(r).toContain('<bdi dir="ltr">077-7140000</bdi>');
    expect(r).toContain('href="mailto:office@rafiagiv.co.il"');
    expect(r).toContain('<bdi dir="ltr">office@rafiagiv.co.il</bdi>');
    expect(r).not.toContain("wa.me");
    expect(r).not.toContain("data-whatsapp");
    expect(r).not.toContain(heBooking.agentCard.whatsappLabel);
  });
  it("gilat: tel link, WhatsApp button with the encoded opening line, email, agency", () => {
    expect(g).toContain('href="tel:+972529066775"');
    expect(g).toContain('<bdi dir="ltr">052-9066775</bdi>');
    const wa = `https://wa.me/972529066775?text=${encodeURIComponent(heBooking.agentContact.whatsappText)}`;
    expect(g).toContain(`href="${wa}"`);
    expect(g).toContain(heBooking.agentCard.whatsappLabel);
    expect(g).toContain('rel="noopener noreferrer"');
    expect(g).toContain(heBooking.agentCard.newWindow);
    expect(g).toContain('href="mailto:info@gilataviv.co.il"');
    expect(g).toContain(gilat.agency!);
  });
  it("the agency line does not repeat the agent's name", () => {
    for (const a of agents) if (a.agency) expect(a.agency.startsWith(a.nameHe)).toBe(false);
  });
  it("neither agent's details appear in the other's card", () => {
    for (const v of [gilat.phone!, gilat.email!, gilat.whatsapp!]) expect(r).not.toContain(v);
    for (const v of [rafi.phone!, rafi.email!]) expect(g).not.toContain(v);
  });
});

const count1 = (h: string, n: string) => h.split(n).length - 1;

describe("booking page quote note", () => {
  const html = renderToStaticMarkup(<BookingPage />);
  it("shows what the fee depends on, between the agent card's slot and the form", () => {
    expect(heBooking.quoteNote).not.toBe("");
    expect(html).toContain(heBooking.quoteNote);
    expect(count1(html, "data-quote-note")).toBe(1);
    expect(html.indexOf("data-agent-slot")).toBeLessThan(html.indexOf("data-quote-note"));
    expect(html.indexOf("data-quote-note")).toBeLessThan(html.indexOf("<form"));
  });
  it("tells visitors without JavaScript how to see the agent and send the form, inside the slot, and drops the reserved height there", () => {
    expect(heBooking.noscript).toMatch(/JavaScript/);
    const slot = html.slice(html.indexOf("data-agent-slot"), html.indexOf("data-quote-note"));
    expect(slot).toContain("<noscript>");
    expect(slot).toContain(heBooking.noscript);
    expect(slot).toMatch(/<style>\[data-agent-slot\]\{min-height:0\}<\/style>/);
  });
  it("promises no reply time", () => {
    expect(heBooking.quoteNote).not.toMatch(/\d+\s*שעות|24|48/);
  });
});

describe("HeBookingForm (server render)", () => {
  const html = renderToStaticMarkup(<HeBookingForm />);
  it("renders no agent on the server (the tag is only known in the browser), but reserves the card's space", () => {
    expect(html).not.toContain("data-agent-card");
    for (const a of agents) expect(html).not.toContain(a.nameHe);
    expect(html).toMatch(/<div data-agent-slot="[^"]*" class="[^"]*min-h-\[16\.5rem\]/);
  });
  it("has the eight fields and no budget field", () => {
    for (const n of ["name", "organisation", "phone", "email", "eventDate", "eventLocation", "audienceSize", "message"]) {
      expect(html).toContain(`id="${n}"`);
      expect(html).toContain(`for="${n}"`);
    }
    expect(html).not.toMatch(/budget/i);
  });
  it("marks exactly name, organisation, phone as required", () => {
    expect(html.split(" required=").length - 1).toBe(3);
    expect(html.split('aria-required="true"').length - 1).toBe(3);
  });
  it("phone and email are ltr and end-aligned", () => {
    for (const n of ["phone", "email"]) {
      const tag = html.match(new RegExp(`<input[^>]*id="${n}"[^>]*>`))![0];
      expect(tag).toContain('dir="ltr"');
      expect(tag).toContain("text-end");
    }
  });
  it("has a honeypot: off-screen with a logical inset, out of tab order, hidden from assistive tech", () => {
    const wrap = html.match(/<div[^>]*data-honeypot[^>]*>/)![0];
    expect(wrap).toContain('aria-hidden="true"');
    expect(wrap).toMatch(/-start-\[10000px\]/);
    // Not display:none (the "hidden" utility) and no inline style hiding it.
    const classes = wrap.match(/class="([^"]*)"/)![1].split(/\s+/);
    expect(classes).not.toContain("hidden");
    expect(wrap).not.toMatch(/display:\s*none/);
    const input = html.match(/<input[^>]*name="hp_x"[^>]*>/)![0];
    expect(input).toContain('tabindex="-1"');
    expect(input).toContain('autoComplete="off"');
    expect(input).not.toContain("required");
  });
  it("submit is enabled before sending and has no error alert yet", () => {
    expect(html).not.toContain('disabled=');
    expect(html).not.toContain('role="alert"');
  });
  it("posts, so a submit before hydration can never put name and phone in the URL", () => {
    const form = html.match(/<form[^>]*>/)![0];
    expect(form).toContain('method="post"');
    expect(form).not.toMatch(/method="get"/i);
  });
});

describe("the 3-second minimum, on the client", () => {
  afterEach(() => vi.useRealTimers());
  it("waits out the remainder before sending, so a quick person is never under the server's threshold", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(1_000_000);
    const renderedAt = Date.now();
    vi.setSystemTime(1_001_000); // the person submits one second in
    let done = false;
    const p = waitForMinimumFill(renderedAt).then(() => {
      done = true;
    });
    await vi.advanceTimersByTimeAsync(HE_MIN_FILL_MS - 1000 - 1);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await p;
    expect(done).toBe(true);
    // The body is built after the wait, so the server sees a person, not a bot.
    expect(isHebrewSpam({ site: "he", hp_x: "", formRenderedAt: renderedAt, formSubmittedAt: Date.now() })).toBe(false);
  });
  it("does not wait once the minimum has passed", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(2_000_000);
    const late = waitForMinimumFill(2_000_000 - HE_MIN_FILL_MS);
    expect(vi.getTimerCount()).toBe(0);
    await late;
  });
  it("with no render time known yet, waits the whole minimum", async () => {
    vi.useFakeTimers();
    let done = false;
    const p = waitForMinimumFill(null).then(() => {
      done = true;
    });
    await vi.advanceTimersByTimeAsync(HE_MIN_FILL_MS - 1);
    expect(done).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await p;
    expect(done).toBe(true);
  });
  it("the button shows its sending state during the wait: status is set before the wait, the fetch comes after", () => {
    const src = readFileSync("components/he/HeBookingForm.tsx", "utf8");
    const body = src.slice(src.indexOf("async function onSubmit"));
    const sending = body.indexOf('setStatus("submitting")');
    const wait = body.indexOf("await waitForMinimumFill(renderedAt.current)");
    const send = body.indexOf('fetch("/api/contact"');
    expect(sending).toBeGreaterThan(-1);
    expect(wait).toBeGreaterThan(sending);
    expect(send).toBeGreaterThan(wait);
    expect(body.indexOf("formSubmittedAt: Date.now()")).toBeGreaterThan(wait);
  });
});

describe("error summary", () => {
  it("one line with the count, from data, announced once as an alert", () => {
    expect(errorSummaryText(1)).toBe(heBooking.form.errors.summaryOne);
    expect(errorSummaryText(3)).toBe(heBooking.form.errors.summaryMany.replace("{count}", "3"));
    const s = renderToStaticMarkup(<ErrorSummary count={3} />);
    expect(s.match(/role="alert"/g)).toHaveLength(1);
    expect(s).toContain("3");
  });
  it("a second failed submit with the same count announces again: each attempt remounts the summary", () => {
    const first = errorSummaryFor(1, 2)!;
    const second = errorSummaryFor(2, 2)!;
    // A new key makes React unmount the old alert node and mount a fresh one,
    // which screen readers announce even though the text is the same.
    expect(first.key).not.toBeNull();
    expect(second.key).not.toBe(first.key);
    expect(renderToStaticMarkup(first)).toBe(renderToStaticMarkup(second));
    expect(errorSummaryFor(3, 0)).toBeNull();
    const src = readFileSync("components/he/HeBookingForm.tsx", "utf8");
    expect(src).toContain("errorSummaryFor(attempt, summaryCount)");
    expect(src).toMatch(/setAttempt\(\(a\) => a \+ 1\)/);
  });
  it("field messages carry an id for aria-describedby and are not alerts of their own", () => {
    const e = renderToStaticMarkup(<FieldError id="name-error">x</FieldError>);
    expect(e).toContain('id="name-error"');
    expect(e).not.toContain("role=");
  });
  it("the form wires each field to its message by aria-describedby, and the old per-field alert is gone", () => {
    const src = readFileSync("components/he/HeBookingForm.tsx", "utf8");
    expect(src).toContain('"aria-describedby": err ? errId : undefined');
    expect(src.match(/<p\b[^>]*role="alert"/g)).toHaveLength(2); // the summary and the send-failure line
  });
});

describe("validateHeForm", () => {
  const base = { name: "a", organisation: "b", phone: "1", email: "", eventDate: "", eventLocation: "", audienceSize: "", message: "" };
  it("passes with the three required fields", () => expect(validateHeForm(base)).toEqual({}));
  it("flags each missing required field with the Hebrew message from data", () => {
    const e = validateHeForm({ ...base, name: " ", organisation: "", phone: "" });
    expect(Object.keys(e).sort()).toEqual(["name", "organisation", "phone"]);
    expect(e.name).toBe(heBooking.form.errors.required);
  });
  it("validates email only when present", () => {
    expect(validateHeForm({ ...base, email: "x" }).email).toBe(heBooking.form.errors.invalidEmail);
    expect(validateHeForm({ ...base, email: "x@y.co" }).email).toBeUndefined();
  });
});

describe("booking page", () => {
  it("has one h1 and the form", () => {
    const html = renderToStaticMarkup(<BookingPage />);
    expect(html.split("<h1").length - 1).toBe(1);
    expect(html).toContain("<form");
  });
  it("metadata never puts a query in the canonical", () => {
    const c = metadata.alternates?.canonical;
    if (c !== undefined) expect(String(c)).not.toContain("?");
  });
});

describe("source hygiene for the new Hebrew UI files", () => {
  const files = [
    "components/he/HeBookingForm.tsx",
    "components/he/HeAgentCard.tsx",
    "components/he/AgentTagCapture.tsx",
    "components/he/HeMobileCTA.tsx",
    "components/he/useAgent.ts",
    "components/he/ContactIcons.tsx",
    "lib/he/contactLinks.ts",
    "app/(he)/he/hazmana/page.tsx",
    "lib/contact.ts",
    "lib/he/agentTag.ts",
    "lib/he/canonical.ts",
    "app/api/contact/route.ts",
  ];
  for (const f of files) {
    const src = readFileSync(f, "utf8");
    it(`${f}: no Hebrew characters`, () => expect(src).not.toMatch(/[֐-׿]/));
    if (f.startsWith("components/he") || f.startsWith("app/(he)")) {
      it(`${f}: logical utilities only, no tracking`, () => {
        expect(src).not.toMatch(/(^|[\s"'`:])(ml-|mr-|pl-|pr-|left-|right-|text-left|text-right|tracking-)/);
      });
    }
  }
});

describe("no agent identity in server-rendered HTML", () => {
  // Every form of each agent's identity: Hebrew name, phone in any format, WhatsApp, email.
  const forbidden: string[] = [];
  for (const a of agents) {
    forbidden.push(a.nameHe, a.name);
    if (a.email) forbidden.push(a.email);
    if (a.agency) forbidden.push(a.agency);
    for (const n of [a.phone, a.whatsapp]) {
      if (!n) continue;
      const d = n.replace(/\D/g, "");
      const local = d.startsWith("972") ? `0${d.slice(3)}` : d;
      forbidden.push(n, d, local, local.slice(1), `972${local.slice(1)}`, `${local.slice(0, 3)}-${local.slice(3)}`);
    }
  }
  forbidden.push("wa.me", "tel:");
  const check = (html: string) => {
    for (const f of forbidden) expect(html, f).not.toContain(f);
  };
  it("booking page", () => check(renderToStaticMarkup(<BookingPage />)));
  it("mobile bar: the booking link alone", () => {
    const html = renderToStaticMarkup(<HeMobileCTA />);
    check(html);
    expect(html).toContain('href="/hazmana"');
  });
  const allPages = {
    home: HomePage, hasipur: HasipurPage, hartzaot: HartzaotPage, video: VideoPage,
    hamlatzot: HamlatzotPage, tikshoret: TikshoretPage, sheelot: SheelotPage,
    hazmana: BookingPage, toda: TodaPage, negishut: NegishutPage, pratiyut: PratiyutPage, notFound: HeNotFound,
  };
  for (const [name, Page] of Object.entries(allPages)) {
    it(`${name}, inside the whole Hebrew layout`, () => {
      check(renderToStaticMarkup(<HebrewRootLayout><Page /></HebrewRootLayout>));
    });
  }
});

describe("the enquiry carries the agent the visitor saw", () => {
  afterEach(() => vi.unstubAllGlobals());
  const stubStorage = (search: string, store: Record<string, string>) =>
    vi.stubGlobal("window", {
      location: { search },
      sessionStorage: { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => (store[k] = v) },
    });
  it("card showed Gilat, storage then changed to rafi: the submit sends gilat", () => {
    const store: Record<string, string> = { he_agent: "gilat" };
    stubStorage("", store);
    const shown = resolveAgent("gilat");
    store.he_agent = "rafi";
    expect(enquiryAgentTag(shown)).toBe("gilat");
  });
  it("before the card resolves (null) it falls back to the captured tag", () => {
    stubStorage("", { he_agent: "rafi" });
    expect(enquiryAgentTag(null)).toBe("rafi");
  });
  it("the submit body uses enquiryAgentTag(agent)", () => {
    const src = readFileSync("components/he/HeBookingForm.tsx", "utf8");
    expect(src).toContain("agentTag: enquiryAgentTag(agent)");
  });
});
