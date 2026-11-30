import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import {
  applyEdit,
  cleanText,
  dropUnusedImport,
  ensureImport,
  enumerateStrings,
  findRevert,
  isAllowedFile,
  originAllowed,
  parseId,
  quote,
} from "./he-edit-core.mjs";

const SRC = `import { draft } from "./site";

// a comment that must survive
export const heX = {
  title: draft("שלום עולם"),
  body: draft(
    "יצאנו לג'ונגל, וטסנו לחו\\"ל עם קו נטוי \\\\ באמצע",
  ),
  done: ok("מאושר"),
  empty: "",
  href: "/video",
  list: [
    { label: draft("ראשון") },
    { label: draft(\`שני "במרכאות"\`) },
  ] as { label: string }[],
  nested: { deep: { er: draft("עמוק") } },
};

export const heY = [draft("אחד"), draft("שתיים")];
`;

const at = (src: string, path: string) => enumerateStrings(src, "data/he/x.ts").find((s) => s.path === path);

describe("enumerateStrings", () => {
  it("finds wrapped strings with key paths, status and text", () => {
    const all = enumerateStrings(SRC, "data/he/x.ts");
    expect(all.map((s) => [s.path, s.status])).toEqual([
      ["heX.title", "draft"],
      ["heX.body", "draft"],
      ["heX.done", "approved"],
      ["heX.empty", "plain"],
      ["heX.list[0].label", "draft"],
      ["heX.list[1].label", "draft"],
      ["heX.nested.deep.er", "draft"],
      ["heY[0]", "draft"],
      ["heY[1]", "draft"],
    ]);
  });
  it("decodes quotes, apostrophes and backslashes in multi-line calls", () => {
    expect(at(SRC, "heX.body")?.text).toBe('יצאנו לג\'ונגל, וטסנו לחו"ל עם קו נטוי \\ באמצע');
    expect(at(SRC, "heX.list[1].label")?.text).toBe('שני "במרכאות"');
  });
  it("skips draft() around a reference and non-Hebrew bare strings", () => {
    const r = enumerateStrings('export const a = { t: draft(b.c), h: "/x" };', "data/he/x.ts");
    expect(r).toEqual([]);
  });
  it("matches the real data files' paths with the export script's shape", () => {
    const dir = join(__dirname, "..", "data", "he");
    const files = readdirSync(dir).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts"));
    const paths = files.flatMap((f) =>
      enumerateStrings(readFileSync(join(dir, f), "utf8"), f).map((s) => `${f}:${s.path}`),
    );
    expect(paths).toContain("home.ts:heHome.hero.title");
    expect(paths).toContain("site.ts:heSite.nav[0].label");
    expect(paths).toContain("faq.ts:heFaq[0].q");
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe("applyEdit", () => {
  it("changes only the target call and turns draft into ok", () => {
    const r = applyEdit(SRC, "data/he/x.ts", "heX.title", "שלום עולם", "שלום לכולם");
    expect(r.ok).toBe(true);
    const out = r.source!;
    const t = SRC.indexOf('draft("שלום עולם")');
    expect(out.slice(0, t + ", ok".length)).toBe(SRC.slice(0, t).replace("{ draft }", "{ draft, ok }"));
    expect(out).toContain('title: ok("שלום לכולם"),');
    // Everything after the call is byte-identical.
    expect(out.slice(out.indexOf('ok("שלום לכולם")') + 'ok("שלום לכולם")'.length)).toBe(
      SRC.slice(t + 'draft("שלום עולם")'.length),
    );
    expect(out).toContain("// a comment that must survive");
    expect(r.status).toBe("saved");
  });
  it("rewrites a multi-line call and round-trips tricky characters", () => {
    const after = 'ציטוט "כפול", גרש \' וקו נטוי \\ ו-\\n מילולי';
    const r = applyEdit(SRC, "data/he/x.ts", "heX.body", at(SRC, "heX.body")!.text, after);
    expect(r.ok).toBe(true);
    expect(at(r.source!, "heX.body")).toMatchObject({ text: after, status: "approved" });
    expect(enumerateStrings(r.source!, "x.ts")).toHaveLength(9);
  });
  it("approves as is: same text, draft becomes ok", () => {
    const r = applyEdit(SRC, "data/he/x.ts", "heY[1]", "שתיים", "שתיים");
    expect(r.status).toBe("approved");
    expect(r.source).toContain('[draft("אחד"), ok("שתיים")]');
  });
  it("returns a conflict when the file no longer holds `before`", () => {
    const r = applyEdit(SRC, "data/he/x.ts", "heX.title", "ישן", "חדש");
    expect(r).toEqual({ conflict: true, current: "שלום עולם" });
  });
  it("writes a bare empty string for empty text", () => {
    const r = applyEdit(SRC, "data/he/x.ts", "heX.title", "שלום עולם", "   ");
    expect(r.status).toBe("removed");
    expect(r.source).toContain('title: "",');
    expect(r.source).toContain('import { draft } from "./site";');
  });
  it("can fill an empty slot", () => {
    const r = applyEdit(SRC, "data/he/x.ts", "heX.empty", "", "חדש");
    expect(r.source).toContain('empty: ok("חדש"),');
  });
  it("converts typed line breaks to a space", () => {
    const r = applyEdit(SRC, "data/he/x.ts", "heX.title", "שלום עולם", "שורה\nשנייה\r\n  שלישית");
    expect(at(r.source!, "heX.title")?.text).toBe("שורה שנייה שלישית");
  });
  it("rejects the stamp brackets and unknown paths", () => {
    expect(applyEdit(SRC, "data/he/x.ts", "heX.title", "שלום עולם", "⟦x⟧").error).toBeTruthy();
    expect(applyEdit(SRC, "data/he/x.ts", "heX.nope", "a", "b").error).toBeTruthy();
    expect(applyEdit(SRC, "data/he/x.ts", "heX.title", "שלום עולם", "a\u0007b").error).toBeTruthy();
  });
  it("undo writes draft() and adds the import", () => {
    const src = 'import { ok } from "./site";\nexport const a = { t: ok("חדש") };\n';
    const r = applyEdit(src, "data/he/x.ts", "a.t", "חדש", "ישן", "draft");
    expect(r.status).toBe("reverted");
    // ok is no longer used, so it leaves the import.
    expect(r.source).toBe('import { draft } from "./site";\nexport const a = { t: draft("ישן") };\n');
  });
  it("save then undo gives back the original file byte for byte", () => {
    const saved = applyEdit(SRC, "data/he/x.ts", "heX.title", "שלום עולם", "חדש").source!;
    const back = applyEdit(saved, "data/he/x.ts", "heX.title", "חדש", "שלום עולם", "draft").source!;
    expect(back).toBe(SRC.replace('import { draft } from "./site";', 'import { draft, ok } from "./site";'));
  });
  it("approves draft(<path>) references to the saved value in the same file", () => {
    const src = 'import { draft } from "./site";\nexport const n = { m: draft("מפה") };\nexport const k = [{ title: draft(n.m) }];\n';
    const r = applyEdit(src, "data/he/x.ts", "n.m", "מפה", "המפה");
    expect(r.source).toContain("title: ok(n.m)");
    expect(r.source).toContain('m: ok("המפה")');
  });
});

describe("dropUnusedImport", () => {
  it("drops an unused wrapper, keeps used ones", () => {
    expect(dropUnusedImport('import { draft, ok } from "./site";\nconst a = draft("x");\n', "ok", "data/he/x.ts")).toBe(
      'import { draft } from "./site";\nconst a = draft("x");\n',
    );
    expect(dropUnusedImport('import { ok, draft } from "./site";\nconst a = draft("x");\n', "ok", "data/he/x.ts")).toBe(
      'import { draft } from "./site";\nconst a = draft("x");\n',
    );
    const used = 'import { draft, ok } from "./site";\nconst a = ok("x");\n';
    expect(dropUnusedImport(used, "ok", "data/he/x.ts")).toBe(used);
  });
});

describe("ensureImport", () => {
  it("adds a missing import line", () => {
    expect(ensureImport("export const a = 1;\n", "ok", "data/he/x.ts")).toBe('import { ok } from "./site";\nexport const a = 1;\n');
  });
  it("extends the @/data/he/site import", () => {
    expect(ensureImport('import { draft, heSite } from "@/data/he/site";\n', "ok", "data/he/seo.ts")).toBe(
      'import { draft, heSite, ok } from "@/data/he/site";\n',
    );
  });
  it("leaves site.ts and existing imports alone", () => {
    expect(ensureImport("x", "ok", "data/he/site.ts")).toBe("x");
    const s = 'import { draft, ok } from "./site";\n';
    expect(ensureImport(s, "ok", "data/he/x.ts")).toBe(s);
  });
});

describe("guards", () => {
  it("quote produces a literal that parses back", () => {
    for (const t of ['a"b', "a\\b", "ג'ונגל", 'חו"ל', "\u2028"]) {
      expect(enumerateStrings(`export const a = ok(${quote(t)});`, "x.ts")[0].text).toBe(t);
    }
  });
  it("cleanText refuses non-strings", () => {
    expect(cleanText(5).error).toBeTruthy();
  });
  it("only allows data/he/*.ts, not tests, not other folders", () => {
    expect(isAllowedFile("data/he/home.ts")).toBe(true);
    for (const f of ["data/he/site.test.ts", "data/he/glossary.md", "data/home.ts", "data/he/../x.ts", "/etc/x.ts", "data/he/sub/x.ts"]) {
      expect(isAllowedFile(f)).toBe(false);
    }
    expect(parseId("data/he/home.ts:heHome.hero.title")).toEqual({ file: "data/he/home.ts", path: "heHome.hero.title" });
    expect(parseId("lib/x.ts:a")).toBeNull();
    expect(parseId("data/he/home.ts:")).toBeNull();
  });
  it("accepts exactly one origin", () => {
    expect(originAllowed("http://he.localhost:3100")).toBe(true);
    for (const o of [undefined, "", "http://localhost:3100", "http://he.localhost:3100/", "https://he.localhost:3100", "http://evil.com"]) {
      expect(originAllowed(o)).toBe(false);
    }
  });
});

describe("findRevert", () => {
  const e = (path: string, before: string, after: string, status = "saved") => ({ time: "", file: "data/he/x.ts", path, before, after, status });
  it("walks back through successive undos", () => {
    const log = [e("a", "A", "B"), e("a", "B", "C")];
    expect(findRevert(log, "data/he/x.ts:a", "C")?.before).toBe("B");
    log.push(e("a", "C", "B", "reverted"));
    expect(findRevert(log, "data/he/x.ts:a", "B")?.before).toBe("A");
    log.push(e("a", "B", "A", "reverted"));
    expect(findRevert(log, "data/he/x.ts:a", "A")).toBeNull();
  });
  it("ignores other ids", () => {
    expect(findRevert([e("b", "A", "B")], "data/he/x.ts:a", "B")).toBeNull();
  });
});
