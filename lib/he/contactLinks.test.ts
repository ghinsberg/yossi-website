import { describe, it, expect } from "vitest";
import { telHref, whatsappHref, withName } from "./contactLinks";
import { agents } from "@/data/he/agents";
import { heBooking } from "@/data/he/booking";

describe("telHref", () => {
  it("turns a local Israeli number into international form", () => {
    expect(telHref("052-9066775")).toBe("tel:+972529066775");
    expect(telHref("077-7140000")).toBe("tel:+972777140000");
    expect(telHref(" 03 123 4567 ")).toBe("tel:+97231234567");
  });
  it("keeps a number already in international form", () => {
    expect(telHref("+972 52-906-6775")).toBe("tel:+972529066775");
    expect(telHref("972529066775")).toBe("tel:+972529066775");
  });
});

describe("whatsappHref", () => {
  it("is wa.me/<digits>?text=<encoded line>", () => {
    const href = whatsappHref("972529066775", heBooking.agentContact.whatsappText);
    expect(href).toBe(`https://wa.me/972529066775?text=${encodeURIComponent(heBooking.agentContact.whatsappText)}`);
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=[^\s]+$/);
    expect(decodeURIComponent(href.split("?text=")[1])).toBe(heBooking.agentContact.whatsappText);
  });
  it("strips anything that is not a digit from the number", () => {
    expect(whatsappHref("+972 52-906-6775", "x")).toBe("https://wa.me/972529066775?text=x");
  });
  it("the opening line is Hebrew and short", () => {
    expect(heBooking.agentContact.whatsappText).toMatch(/[֐-׿]/);
    expect(heBooking.agentContact.whatsappText.length).toBeLessThan(80);
  });
  it("every agent with a WhatsApp number gives a valid link", () => {
    for (const a of agents) if (a.whatsapp) expect(whatsappHref(a.whatsapp, "x")).toBe(`https://wa.me/${a.whatsapp}?text=x`);
  });
});

describe("withName", () => {
  it("fills the agent's name", () => {
    expect(withName("a {name} b", "N")).toBe("a N b");
  });
});
