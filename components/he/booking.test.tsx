import { afterEach, describe, it, expect, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import HeAgentCard from "./HeAgentCard";
import HeAgentCards from "./HeAgentCards";
import HeBookingForm, { AgentChoice, ErrorSummary, FieldError, errorSummaryFor, errorSummaryText, validateHeForm, waitForMinimumFill } from "./HeBookingForm";
import { HE_MIN_FILL_MS, isHebrewSpam } from "@/lib/contact";
import BookingPage, { metadata } from "@/app/(he)/he/hazmana/page";
import { agents, resolveAgent } from "@/data/he/agents";
import { heBooking } from "@/data/he/booking";
import { heLegal } from "@/data/he/legal";
import HomePage from "@/app/(he)/he/page";

const rafi = resolveAgent("rafi")!;
const gilat = resolveAgent("gilat")!;
const card = (a: typeof rafi) => renderToStaticMarkup(<ul><HeAgentCard agent={a} /></ul>);

/** The card's skeleton: every tag with its classes, content and attributes
 *  that carry content (href, dir aside) stripped. */
const skeleton = (html: string) =>
  [...html.matchAll(/<([a-z0-9]+)\b([^>]*)>/g)].map(([, tag, attrs]) => {
    const cls = attrs.match(/class="([^"]*)"/)?.[1] ?? "";
    return `${tag}.${cls}`;
  });

describe("HeAgentCard", () => {
  const r = card(rafi);
  const g = card(gilat);
  it("shows each agent's Hebrew name as a heading, and nothing of the other", () => {
    expect(r).toContain(`<h3 class="text-xl font-heading font-bold text-brand-text">${rafi.nameHe}</h3>`);
    expect(g).toContain(`<h3 class="text-xl font-heading font-bold text-brand-text">${gilat.nameHe}</h3>`);
    for (const v of [gilat.nameHe, gilat.phone!, gilat.email!, gilat.whatsapp!]) expect(r).not.toContain(v);
    for (const v of [rafi.nameHe, rafi.phone!, rafi.email!]) expect(g).not.toContain(v);
  });
  it("both cards have exactly the same structure and the same rows (owner, 2026-11-28: the same format for both)", () => {
    expect(skeleton(r)).toEqual(skeleton(g));
    for (const h of [r, g]) {
      expect(h).toMatch(/<div data-whatsapp-row="[^"]*" class="mt-3 min-h-\[44px\]">/);
      expect(count1(h, "data-whatsapp=")).toBe(1);
      expect(count1(h, 'href="tel:')).toBe(1);
      expect(count1(h, 'href="mailto:')).toBe(1);
    }
  });
  it("both cards carry the same agency line", () => {
    expect(rafi.agency).toBe(gilat.agency);
    expect(rafi.agency).not.toBe("");
    for (const h of [r, g]) expect(h).toContain(gilat.agency!);
  });
  it("neither card is styled as primary: same card classes, and the WhatsApp button is an outline, not a gold fill", () => {
    const cls = (h: string) => h.match(/<li[^>]*class="([^"]*)"/)![1];
    expect(cls(r)).toBe(cls(g));
    const wa = g.match(/<a[^>]*data-whatsapp[^>]*>/)![0];
    expect(wa).not.toMatch(/[\s"]bg-brand-gold[\s"]/);
    expect(r + g).not.toMatch(/primary|aria-current|data-primary/);
  });
  it("renders no phone or email while they are null", () => {
    const html = card({ ...rafi, phone: null, email: null, whatsapp: null });
    expect(html).not.toContain("tel:");
    expect(html).not.toContain("@");
    expect(html).not.toContain(heBooking.agentCard.phoneLabel);
    expect(html).not.toContain(heBooking.agentCard.emailLabel);
  });
  it("the retired card title is not rendered", () => {
    expect(heBooking.agentCard.title).toBe("");
  });
});

describe("HeAgentCard contact links", () => {
  const r = card(rafi);
  const g = card(gilat);
  it("rafi: tel link, WhatsApp button with the encoded opening line, email", () => {
    expect(r).toContain('href="tel:+972777140000"');
    expect(r).toContain('<bdi dir="ltr">077-7140000</bdi>');
    expect(r).toContain('href="mailto:office@rafiagiv.co.il"');
    expect(r).toContain('<bdi dir="ltr">office@rafiagiv.co.il</bdi>');
    const wa = `https://wa.me/972544583408?text=${encodeURIComponent(heBooking.agentContact.whatsappText)}`;
    expect(r).toContain(`href="${wa}"`);
    expect(r).not.toMatch(/disabled|aria-disabled/);
  });
  it("gilat: tel link, WhatsApp button with the encoded opening line, email, agency", () => {
    expect(g).toContain('href="tel:+972529066775"');
    expect(g).toContain('<bdi dir="ltr">052-9066775</bdi>');
    expect(heBooking.agentContact.whatsappText).toBe("שלום, אשמח לבדוק זמינות להרצאה של יוסי גינסברג.");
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
});

const count1 = (h: string, n: string) => h.split(n).length - 1;

describe("both agents on the booking page (server render)", () => {
  const html = renderToStaticMarkup(<BookingPage />);
  it("renders both cards on the server, once each, in the fixed order before the browser applies the visit's order", () => {
    expect(count1(html, "data-agent-card")).toBe(2);
    const order = [...html.matchAll(/data-agent-card="[^"]*" data-agent="([a-z]+)"/g)].map((m) => m[1]);
    expect(order).toEqual(["rafi", "gilat"]);
    for (const a of agents) {
      expect(count1(html, `<h3 class="text-xl font-heading font-bold text-brand-text">${a.nameHe}</h3>`)).toBe(1);
      expect(html).toContain(`<bdi dir="ltr">${a.phone}</bdi>`);
      expect(html).toContain(`<bdi dir="ltr">${a.email}</bdi>`);
    }
  });
  it("has a heading, no repeated line under it (the intro says it), and the cards sit in one list: a row from md, stacked below", () => {
    expect(heBooking.agents.title).not.toBe("");
    // Retired 2026-11-28: the intro already says it; the FAQ carries the sentence.
    expect(heBooking.agents.line).toBe("");
    const section = html.slice(html.indexOf("data-agents"), html.indexOf("</section>"));
    expect(section).toContain(`>${heBooking.agents.title}</h2>`);
    expect(section).not.toMatch(/<p class="mt-2 text-lg/);
    expect(section).toMatch(/<ul class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">/);
  });
  it("reads: h1, intro, the heading, the link to the form, the two cards", () => {
    const at = (s: string) => html.indexOf(s);
    expect(at("<h1")).toBeGreaterThan(-1);
    expect(at("<h1")).toBeLessThan(at(heBooking.intro));
    expect(at(heBooking.intro)).toBeLessThan(at(`>${heBooking.agents.title}</h2>`));
    expect(at(`>${heBooking.agents.title}</h2>`)).toBeLessThan(at('href="#tofes"'));
    expect(at('href="#tofes"')).toBeLessThan(at("data-agent-card"));
  });
  it("links from under the heading to the form: a real anchor to #tofes, text from data, 44px tall", () => {
    expect(heBooking.agents.formLink).not.toBe("");
    expect(count1(html, 'href="#tofes"')).toBe(1);
    const a = html.match(/<a [^>]*href="#tofes"[^>]*>([^<]*)<\/a>/)!;
    expect(a[1]).toBe(heBooking.agents.formLink);
    expect(a[0]).toContain("min-h-[44px]");
    expect(a[0]).not.toMatch(/tabindex="-1"|role=/);
  });
  it("the form's wrapper is #tofes, once, and its scroll margin clears the sticky banner and header", () => {
    expect(count1(html, 'id="tofes"')).toBe(1);
    const wrap = html.match(/<div [^>]*id="tofes"[^>]*>/)![0];
    expect(wrap).toContain("scroll-mt-[calc(var(--he-banner-h,0px)+70px+1rem)]");
    expect(html.indexOf('id="tofes"')).toBeLessThan(html.indexOf("<form"));
    expect(html.indexOf('id="tofes"')).toBeGreaterThan(html.lastIndexOf("data-agent-card"));
  });
  it("only the second agent in the data carries the CSS order rule (applied before first paint by the head script)", () => {
    const li = (tag: string) => html.match(new RegExp(`<li data-agent-card="[^"]*" data-agent="${tag}" class="([^"]*)"`))![1];
    // Rendered HTML escapes the & of the variant.
    expect(li("rafi")).not.toContain("order-first");
    expect(li("gilat")).toContain("[[data-agent-order=reversed]_&amp;]:order-first");
  });
  it("cards, then the form; the quote note shows only when it has text (owner removed it, 2026-12-06)", () => {
    expect(html.lastIndexOf("data-agent-card")).toBeLessThan(html.indexOf("<form"));
    if (heBooking.quoteNote) {
      expect(count1(html, "data-quote-note")).toBe(1);
      expect(html.lastIndexOf("data-agent-card")).toBeLessThan(html.indexOf("data-quote-note"));
      expect(html.indexOf("data-quote-note")).toBeLessThan(html.indexOf("<form"));
    } else {
      expect(html).not.toContain("data-quote-note");
    }
  });
  it("the reserved slot and the 'JavaScript to see the agent' line are gone; the noscript note is only about the form and points at the details above", () => {
    expect(html).not.toContain("data-agent-slot");
    expect(html).not.toContain("min-h-[16.5rem]");
    expect(count1(html, "<noscript>")).toBe(1);
    const ns = html.slice(html.indexOf("<noscript>"), html.indexOf("</noscript>"));
    expect(ns).toContain(heBooking.noscript);
    expect(ns).not.toContain("<style>");
    expect(html.indexOf("<noscript>")).toBeLessThan(html.indexOf("<form"));
  });
  it("promises no reply time", () => {
    expect(heBooking.quoteNote).not.toMatch(/\d+\s*שעות|24|48/);
  });
  it("HeAgentCards on its own renders both agents", () => {
    const h = renderToStaticMarkup(<HeAgentCards />);
    for (const a of agents) expect(h).toContain(a.nameHe);
  });
});

describe("the form's choice of agent", () => {
  const html = renderToStaticMarkup(<HeBookingForm />);
  const radios = () => html.match(/<input[^>]*type="radio"[^>]*>/g) ?? [];
  it("is a fieldset with a legend from data, at the top of the form, with one radio per agent in the cards' order", () => {
    const fs = html.match(/<fieldset[^>]*data-agent-choice[^>]*>/)![0];
    expect(fs).toBeTruthy();
    expect(html).toContain(heBooking.form.agentChoice.legend);
    expect(html.indexOf("<fieldset")).toBeLessThan(html.indexOf('id="name"'));
    expect(radios().map((r) => r.match(/value="([a-z]+)"/)![1])).toEqual(["rafi", "gilat"]);
    for (const a of agents) expect(html).toContain(a.nameHe);
    for (const r of radios()) expect(r).toContain('name="agentTag"');
  });
  it("has no default: nothing is checked on the server", () => {
    expect(radios()).toHaveLength(2);
    for (const r of radios()) expect(r).not.toMatch(/checked/);
  });
  it("has no default whatever the address: a ?a= query is ignored, nothing is checked and nothing is stored", () => {
    // The form never looks at the URL; even with a tag in the address, the
    // server render and the client's first state are the same: no selection.
    const src = readFileSync("components/he/HeBookingForm.tsx", "utf8");
    expect(src).toContain("useState<string | null>(null)");
    expect(src).not.toMatch(/useAgentTag|arrivedWith|selectedAgentTag|searchParams|location\.search/);
    const h = renderToStaticMarkup(<HeBookingForm />);
    for (const r of h.match(/<input[^>]*type="radio"[^>]*>/g)!) expect(r).not.toMatch(/checked/);
  });
  it("AgentChoice checks only the visitor's own pick", () => {
    const h = renderToStaticMarkup(<AgentChoice list={[rafi, gilat]} selected="gilat" onSelect={() => {}} />);
    const checked = (h.match(/<input[^>]*>/g) ?? []).filter((r) => /checked/.test(r));
    expect(checked).toHaveLength(1);
    expect(checked[0]).toContain('value="gilat"');
  });
  it("an error ties to the group and to each radio by aria-describedby", () => {
    const h = renderToStaticMarkup(<AgentChoice list={[rafi, gilat]} selected="" error={heBooking.form.agentChoice.error} onSelect={() => {}} />);
    expect(h).toMatch(/<fieldset[^>]*aria-describedby="agent-choice-error"/);
    expect(h).toContain(`id="agent-choice-error"`);
    expect(h).toContain(heBooking.form.agentChoice.error);
    for (const r of h.match(/<input[^>]*>/g)!) {
      expect(r).toContain('aria-describedby="agent-choice-error"');
      expect(r).not.toContain("aria-invalid");
    }
    expect(renderToStaticMarkup(<AgentChoice list={[rafi, gilat]} selected="" onSelect={() => {}} />)).not.toContain("aria-describedby");
  });
  it("the fieldset is a required radiogroup, invalid only while it has an error; the radios stay natively required", () => {
    const fs = (error?: string) =>
      renderToStaticMarkup(<AgentChoice list={[rafi, gilat]} selected="" error={error} onSelect={() => {}} />).match(/<fieldset[^>]*>/)![0];
    for (const f of [fs(), fs(heBooking.form.agentChoice.error)]) {
      expect(f).toContain('role="radiogroup"');
      expect(f).toContain('aria-required="true"');
    }
    expect(fs()).not.toContain("aria-invalid");
    expect(fs(heBooking.form.agentChoice.error)).toContain('aria-invalid="true"');
    for (const r of radios()) expect(r).toContain("required");
  });
  it("each option is a 44px target with logical utilities, and carries the same order rule as its card", () => {
    const labels = html.match(/<label[^>]*data-agent-option[^>]*>/g)!;
    expect(labels).toHaveLength(2);
    for (const l of labels) expect(l).toContain("min-h-[44px]");
    expect(labels[0]).not.toContain("order-first");
    expect(labels[1]).toContain("[[data-agent-order=reversed]_&amp;]:order-first");
  });
  it("on a failed submit focus goes to the first radio, and the submit body carries the chosen tag", () => {
    const src = readFileSync("components/he/HeBookingForm.tsx", "utf8");
    expect(src).toContain('const focusName = first === "agent" ? AGENT_FIELD : first;');
    expect(src).toMatch(/const ORDER: ErrorKey\[\] = \["agent",/);
    expect(src).toContain("[AGENT_FIELD]: agentTag,");
  });
});

describe("HeBookingForm (server render)", () => {
  const html = renderToStaticMarkup(<HeBookingForm />);
  it("has the eight fields and no budget field", () => {
    for (const n of ["name", "organisation", "phone", "email", "eventDate", "eventLocation", "audienceSize", "message"]) {
      expect(html).toContain(`id="${n}"`);
      expect(html).toContain(`for="${n}"`);
    }
    expect(html).not.toMatch(/budget/i);
  });
  it("marks name, organisation, phone, email and the agent choice as required", () => {
    // Owner, 2026-12-08: email is required.
    // Four text fields plus the two radios of one required group.
    expect(html.split(" required=").length - 1).toBe(6);
    // Four text fields plus the agent radiogroup itself.
    expect(html.split('aria-required="true"').length - 1).toBe(5);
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
  it("the POST body carries no utm_, referrer or landing_path data", () => {
    expect(readFileSync("components/he/HeBookingForm.tsx", "utf8")).not.toMatch(/utm_|lib\/utm|captureAndGetUTM|landing_path|referrer:|document\.referrer/);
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
  const base = { name: "a", organisation: "b", phone: "1", email: "d@e.co", eventDate: "", eventLocation: "", audienceSize: "", message: "" };
  it("passes with the four required fields and a chosen agent", () => {
    expect(validateHeForm(base, "rafi")).toEqual({});
    expect(validateHeForm(base, "gilat")).toEqual({});
  });
  it("no agent chosen (or an unknown one) is an error the summary counts", () => {
    for (const t of ["", "nobody"]) {
      const e = validateHeForm(base, t);
      expect(e).toEqual({ agent: heBooking.form.agentChoice.error });
      expect(errorSummaryText(Object.keys(e).length)).toBe(heBooking.form.errors.summaryOne);
    }
    expect(Object.keys(validateHeForm({ ...base, name: "" }, "")).sort()).toEqual(["agent", "name"]);
  });
  it("flags each missing required field with the Hebrew message from data", () => {
    const e = validateHeForm({ ...base, name: " ", organisation: "", phone: "", email: "" }, "rafi");
    // Owner, 2026-12-08: email is required.
    expect(Object.keys(e).sort()).toEqual(["email", "name", "organisation", "phone"]);
    expect(e.email).toBe(heBooking.form.errors.required);
    expect(e.name).toBe(heBooking.form.errors.required);
  });
  it("validates the email format", () => {
    expect(validateHeForm({ ...base, email: "x" }, "rafi").email).toBe(heBooking.form.errors.invalidEmail);
    expect(validateHeForm({ ...base, email: "x@y.co" }, "rafi").email).toBeUndefined();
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
    "app/(he)/he/layout.tsx",
    "components/he/HeMobileCTA.tsx",
    "components/he/useAgentOrder.ts",
    "components/he/HeAgentCards.tsx",
    "lib/he/agentOrder.ts",
    "components/he/ContactIcons.tsx",
    "lib/he/contactLinks.ts",
    "app/(he)/he/hazmana/page.tsx",
    "lib/contact.ts",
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

describe("no link tags (owner, 2026-11-28: the visitor chooses once on the site)", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
  const prod = ["components/he", "app/(he)", "lib/he"].flatMap(walk).filter((f) => /\.(ts|tsx)$/.test(f) && !/\.test\.tsx?$/.test(f));
  it("the privacy page says only the display order is kept for the visit, and nothing about a tag", () => {
    const visit = heLegal.privacy.visit.join(" ");
    expect(visit).not.toContain("תג");
    expect(heLegal.privacy.visit[1]).toBe("כדי להציג את שתי הסוכנויות בסדר הוגן, הסדר נקבע באקראי ונשמר בדפדפן למשך הביקור בלבד (אחסון הפעלה).");
  });
  it("the capture and its storage are gone", () => {
    expect(existsSync("components/he/AgentTagCapture.tsx")).toBe(false);
    expect(existsSync("lib/he/agentTag.ts")).toBe(false);
  });
  for (const f of prod) {
    it(`${f}: reads neither location.search nor the old tag key`, () => {
      const src = readFileSync(f, "utf8");
      expect(src).not.toMatch(/location\.search|useSearchParams|searchParams/);
      expect(src).not.toMatch(/["'`]he_agent["'`]/);
      expect(src).not.toMatch(/AgentTagCapture|captureAgentTag|useAgentTag/);
    });
  }
});

describe("agent names stay off the home page", () => {
  it("home names neither agent and its booking buttons lead to the booking page", () => {
    const html = renderToStaticMarkup(<HomePage />);
    for (const a of agents) {
      expect(html).not.toContain(a.nameHe);
      expect(html).not.toContain(a.name);
      if (a.phone) expect(html).not.toContain(a.phone);
      if (a.email) expect(html).not.toContain(a.email);
    }
    expect(html).toContain('href="/hazmana"');
  });
});
