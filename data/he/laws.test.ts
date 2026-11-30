import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { laws } from "@/data/laws";
import { heLaws, heLawsPage } from "./laws";

describe("laws of the jungle", () => {
  it("has the nine English laws, in order", () => {
    expect(heLaws.map((l) => l.number)).toEqual(laws.map((l) => l.number));
    expect(heLaws).toHaveLength(9);
  });
  it("each law ties to data/laws.ts: English title, a real passage index, score name and file", () => {
    for (const he of heLaws) {
      const en = laws.find((l) => l.number === he.number)!;
      expect(he.titleEn).toBe(en.title);
      expect(he.passageEn).toBeGreaterThanOrEqual(0);
      expect(he.passageEn).toBeLessThan(en.passages.length);
      expect(he.musicTitle).toBe(en.musicTitle);
      expect(he.audioSrc).toBe(en.audioSrc);
      expect(existsSync(`public${he.audioSrc}`), he.audioSrc).toBe(true);
      expect(he.videoId).toBe(en.videoId);
    }
  });
  it("every law has a Hebrew label, title and passage, with no exclamation mark", () => {
    for (const l of heLaws) {
      for (const s of [l.label, l.title, l.passage]) {
        expect(s).toMatch(/[֐-׿]/);
        expect(s).not.toContain("!");
      }
    }
  });
  it("the player labels name the law", () => {
    expect(heLawsPage.playLabel).toContain("{title}");
    expect(heLawsPage.pauseLabel).toContain("{title}");
    expect(heLawsPage.videoTitle).toContain("{title}");
  });
  it("the book line names the Hebrew publisher from his own bios and carries no link", () => {
    expect(heLawsPage.book).toContain("כנרת זמורה ביתן");
    expect(heLawsPage.book).not.toMatch(/https?:/);
  });
});
