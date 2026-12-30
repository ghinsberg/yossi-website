import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import ThanksBody, { thanksLine } from "./ThanksBody";
import { heThanks } from "@/data/he/thanks";
import { resolveAgent } from "@/data/he/agents";

describe("thank-you line names the chosen agency (owner, 2026-12-30)", () => {
  for (const tag of ["rafi", "gilat"]) {
    it(`names ${tag} and nobody else`, () => {
      const line = thanksLine(tag);
      expect(line).toContain(resolveAgent(tag)!.nameHe);
      const other = resolveAgent(tag === "rafi" ? "gilat" : "rafi")!.nameHe;
      expect(line).not.toContain(other);
      expect(line).not.toContain("{agent}");
    });
  }
  it("falls back to the general line for a missing or unknown tag", () => {
    expect(thanksLine(null)).toBe(heThanks.body);
    expect(thanksLine("nobody")).toBe(heThanks.body);
  });
  it("server render shows the general line until the browser reads the session", () => {
    expect(renderToStaticMarkup(<ThanksBody />)).toContain(heThanks.body);
  });
});
