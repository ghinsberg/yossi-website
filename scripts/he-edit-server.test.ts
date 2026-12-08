import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { AddressInfo } from "node:net";
import { createEditServer } from "./he-edit-server.mjs";

// A throwaway copy of data/he: the real files are never touched.
const ROOT = join(__dirname, "..");
const BASE = join(ROOT, ".superpowers/sdd/2026-11-23-hebrew-site-implementation/edit-test", `unit-${process.pid}-${Date.now()}`);
const DATA = join(BASE, "data/he");
const LOG = join(BASE, "edits-log.jsonl");
const ORIGIN = "http://he.localhost:3100";
let base = "";
let server: ReturnType<typeof createEditServer>;

beforeAll(async () => {
  mkdirSync(DATA, { recursive: true });
  cpSync(join(ROOT, "data/he"), DATA, { recursive: true });
  writeFileSync(join(BASE, "outside.ts"), 'export const a = draft("x");\n');
  server = createEditServer({ dataDir: DATA, logPath: LOG });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", () => r()));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterAll(() => {
  server.close();
  rmSync(BASE, { recursive: true, force: true });
});

const call = async (path: string, body?: unknown, origin: string | null = ORIGIN) => {
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (origin !== null) headers.origin = origin;
  const r = await fetch(base + path, { method: body ? "POST" : "GET", headers, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, body: await r.json(), cors: r.headers.get("access-control-allow-origin") };
};
const ID = "data/he/home.ts:heHome.hero.title";

describe("he-edit-server", () => {
  it("refuses other origins and no origin", async () => {
    expect((await call("/strings", undefined, null)).status).toBe(403);
    expect((await call("/strings", undefined, "http://localhost:3100")).status).toBe(403);
    const ok = await call("/strings");
    expect(ok.status).toBe(200);
    expect(ok.cors).toBe(ORIGIN);
  });
  it("lists strings with id, file, path, text and status; skips tests", async () => {
    const { body } = await call("/strings");
    const s = body.strings.find((x: { id: string }) => x.id === ID);
    // The headline's status follows the owner's review: draft until he approves it, approved after.
    expect(s).toMatchObject({ file: "data/he/home.ts", path: "heHome.hero.title" });
    expect(["draft", "approved"]).toContain(s.status);
    expect(body.strings.some((x: { file: string }) => x.file.endsWith(".test.ts"))).toBe(false);
    expect(body.strings.find((x: { id: string }) => x.id === "data/he/home.ts:heHome.proof.title").status).toBe("approved");
    expect(body.strings.find((x: { id: string }) => x.id === "data/he/home.ts:heHome.proof.israelLine").status).toBe("plain");
  });
  it("saves, logs, returns 409 on a stale before, and undoes", async () => {
    const { body } = await call("/strings");
    const before = body.strings.find((x: { id: string }) => x.id === ID).text;
    const src0 = readFileSync(join(DATA, "home.ts"), "utf8");
    const r = await call("/save", { id: ID, before, after: "כותרת חדשה" });
    expect(r.status).toBe(200);
    expect(r.body.status).toBe("saved");
    const src1 = readFileSync(join(DATA, "home.ts"), "utf8");
    expect(src1).toContain('title: ok("כותרת חדשה"),');
    // The old headline is gone from the file, whatever wrapper and escaping it had.
    expect(src1).not.toContain(before.slice(1, 20));
    const stale = await call("/save", { id: ID, before, after: "אחר" });
    expect(stale.status).toBe(409);
    expect(stale.body.current).toBe("כותרת חדשה");
    const log = readFileSync(LOG, "utf8").trim().split("\n").map((l) => JSON.parse(l));
    expect(log.at(-1)).toMatchObject({ file: "data/he/home.ts", path: "heHome.hero.title", before, after: "כותרת חדשה", status: "saved" });
    const undo = await call("/revert", { id: ID });
    expect(undo.status).toBe(200);
    // Undo puts the old words back as a draft, so compare with the wrappers set aside.
    const unwrapped = (x: string) => x.replace(/\b(?:draft|ok)\(/g, "w(").replace(/^import \{[^}]*\} from "\.\/site";$/m, "import site;");
    expect(unwrapped(readFileSync(join(DATA, "home.ts"), "utf8"))).toBe(unwrapped(src0));
    expect((await call("/revert", { id: ID })).status).toBe(404);
  });
  it("rejects bad files, stamps and bad bodies", async () => {
    expect((await call("/save", { id: "data/he/../outside.ts:a", before: "x", after: "y" })).status).toBe(400);
    expect((await call("/save", { id: "data/he/site.test.ts:a", before: "x", after: "y" })).status).toBe(400);
    expect((await call("/save", { id: "data/he/glossary.md:a", before: "x", after: "y" })).status).toBe(400);
    const { body } = await call("/strings");
    const before = body.strings.find((x: { id: string }) => x.id === ID).text;
    expect((await call("/save", { id: ID, before, after: "⟦x" })).status).toBe(400);
    expect((await call("/save", { id: ID, before })).status).toBe(400);
    expect(readFileSync(join(BASE, "outside.ts"), "utf8")).toBe('export const a = draft("x");\n');
  });
  it("removes text with an empty save", async () => {
    const id = "data/he/home.ts:heHome.reel.duration";
    const { body } = await call("/strings");
    const before = body.strings.find((x: { id: string }) => x.id === id).text;
    const r = await call("/save", { id, before, after: "  " });
    expect(r.body.status).toBe("removed");
    expect(readFileSync(join(DATA, "home.ts"), "utf8")).toContain('duration: "",');
  });
});
