import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { heBeyond as b } from "./beyond";

const en = readFileSync("app/(en)/yossi/page.tsx", "utf8") + readFileSync("app/(en)/story/page.tsx", "utf8");
const page = readFileSync("app/(he)/he/meever-labama/page.tsx", "utf8");
const all = JSON.stringify(b);

describe("beyond the stage", () => {
  it("states the Chalalan figures exactly as the English pages do", () => {
    expect(en).toContain("$1.25 million from the Inter-American Development Bank");
    expect(all).toContain("1.25 מיליון דולר");
    expect(en).toContain("~40 local jobs. Health services and schools for 750 people.");
    expect(all).toContain("כ-40 מקומות עבודה");
    expect(all).toContain("750 איש");
    expect(all).toContain("2002");
    expect(all).toContain("2008");
  });
  it("leaves out the land size, the celebrity guests, the timing and the influence claims", () => {
    expect(all).not.toMatch(/מ"ר|מטרים|מטר רבוע|דונם|10,000|15,000/);
    expect(all).not.toMatch(/Pitt|DiCaprio|Ford|פיט|דיקפריו|פורד|מלך שוודיה/);
    expect(all).not.toMatch(/עשר שנים אחרי|ארבעה עשורים|140|עשרות אלפי/);
  });
  it("has no exclamation mark", () => {
    expect(all).not.toContain("!");
  });
  it("every photo exists and none is the rescue photo or the appointment document", () => {
    const srcs = [...page.matchAll(/src="(\/images\/[^"]+)"/g)].map((m) => m[1]);
    expect(srcs.length).toBeGreaterThanOrEqual(5);
    for (const s of srcs) expect(existsSync(`public${s}`), s).toBe(true);
    expect(page).not.toMatch(/rescue-1981|ambassador\.jpg|yossi-rescue-beni/);
  });
  // Owner, 2026-12-07: the community work is shown, the free-talk offer is not (he is asked to volunteer all the time in Israel).
  it("shows the community work without offering a free talk", () => {
    expect(all).toContain("ארמוסיו");
    expect(all).toContain("אל סלבדור");
    expect(all).not.toContain("לתרום הרצאה");
    expect(all).not.toContain("בית אבות");
  });
});
