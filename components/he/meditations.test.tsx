import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Page, { metadata } from "@/app/(he)/he/meditatsiot/page";
import { heMeditationDays } from "@/data/he/meditations";
import { heSite } from "@/data/he/site";

describe("meditations page (hidden)", () => {
  it("is never indexed", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it("is not in the menu or the footer, so not in the sitemap", () => {
    const links = JSON.stringify(heSite);
    expect(links).not.toContain("/meditatsiot");
  });

  it("shows coming soon until the videos exist", () => {
    expect(heMeditationDays).toHaveLength(0);
    const html = renderToStaticMarkup(<Page />);
    expect(html).toContain("data-coming-soon");
    expect(html).not.toContain("youtube");
  });

  it("keeps the copy free of em dashes and exclamation marks", () => {
    const html = renderToStaticMarkup(<Page />);
    expect(html).not.toMatch(/[—!]/);
  });
});
