import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { heTechniques as t } from "./techniques";
import { heKeynotes, heKeynoteNames } from "./keynotes";

const en = readFileSync("app/(en)/the-two-techniques/page.tsx", "utf8");

describe("the two techniques", () => {
  it("has the six senses and both techniques", () => {
    expect(t.one.senses).toHaveLength(6);
    for (const s of t.one.senses) {
      expect(s.name.trim()).not.toBe("");
      expect(s.detail.trim()).not.toBe("");
    }
    expect(t.two.title).toMatch(/נשימת הנחש/);
  });
  it("the lineage is the English one, in order", () => {
    const named = t.two.lineage.filter((l) => l.nameEn);
    expect(named.map((l) => l.nameEn)).toEqual(["Pattabhi Jois", "Rom Kest"]);
    for (const l of named) expect(en).toContain(l.nameEn);
    expect(t.two.lineage).toHaveLength(4);
  });
  it("names the keynote by its Hebrew title and states no keynote length", () => {
    expect(t.keynote.title).toBe(heKeynoteNames.realVsImaginary);
    expect(t.room.where).toContain(heKeynoteNames.realVsImaginary);
    expect(JSON.stringify(t)).not.toMatch(/תשעים|90 דק/);
  });
  it("has no exclamation mark", () => {
    expect(JSON.stringify(t)).not.toContain("!");
  });
  it("the stress keynote links to this page", () => {
    const k = heKeynotes.find((x) => x.slug === "real-vs-imaginary-survival")!;
    expect(k.link?.href).toBe("/shtei-hatechnikot");
  });
});
