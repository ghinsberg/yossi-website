import { describe, expect, it } from "vitest";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { findMarker, MARKER } from "@/scripts/check-he-edit-absent.mjs";

const ROOT = join(__dirname, "..", "..", "..");
const DEV = __dirname;
const HEBREW = /[֐-׿יִ-ﭏ]/;

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)],
  );
}

describe("components/he/dev (development-only copy editor)", () => {
  it("holds no Hebrew characters outside its tests", () => {
    for (const f of files(DEV).filter((f) => !/\.test\.tsx?$/.test(f))) {
      expect(HEBREW.test(readFileSync(f, "utf8")), f).toBe(false);
    }
  });
  it("the overlay carries the marker the production check greps for", () => {
    expect(readFileSync(join(DEV, "HeEditOverlay.tsx"), "utf8")).toContain(MARKER);
    expect(readFileSync(join(DEV, "HeEditSlot.tsx"), "utf8")).not.toContain(MARKER);
  });
  it("is reached only through HeEditSlot, behind the development and flag check", () => {
    const slot = readFileSync(join(DEV, "HeEditSlot.tsx"), "utf8");
    const guard = slot.indexOf('if (process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_HE_EDIT === "1") {');
    const imp = slot.indexOf('await import("./HeEditOverlay")');
    expect(guard).toBeGreaterThan(-1);
    expect(imp).toBeGreaterThan(guard);
    expect(slot).not.toMatch(/^import .*HeEditOverlay/m);
    const users = ["app", "components", "lib"]
      .flatMap((d) => files(join(ROOT, d)))
      .filter((f) => /\.(ts|tsx)$/.test(f) && !f.startsWith(DEV))
      .filter((f) => /HeEditOverlay/.test(readFileSync(f, "utf8")));
    expect(users).toEqual([]);
    const layout = readFileSync(join(ROOT, "app/(he)/he/layout.tsx"), "utf8");
    expect(layout).toContain('import HeEditSlot from "@/components/he/dev/HeEditSlot";');
  });
  it("renders nothing outside development", async () => {
    const { default: Slot } = await import("./HeEditSlot");
    // vitest runs with NODE_ENV "test".
    expect(await Slot()).toBeNull();
  });
});

describe("check-he-edit-absent", () => {
  it("finds the marker in a file and reports none when absent", () => {
    const dir = join(ROOT, ".superpowers/sdd/2026-11-23-hebrew-site-implementation/edit-test", `absent-${process.pid}`);
    mkdirSync(join(dir, "a/b"), { recursive: true });
    writeFileSync(join(dir, "a/clean.js"), "nothing here");
    expect(findMarker([dir])).toEqual([]);
    writeFileSync(join(dir, "a/b/chunk.js"), `x="${MARKER}"`);
    expect(findMarker([dir])).toEqual([join(dir, "a/b/chunk.js")]);
    rmSync(dir, { recursive: true, force: true });
  });
});
