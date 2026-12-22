import { describe, expect, it } from "vitest";
import { allowChat, createLimiter, visitorAddress } from "./rateLimit";

describe("createLimiter", () => {
  it("lets a key through up to its limit, then holds it until the window passes", () => {
    const allow = createLimiter(3, 1000);
    const t0 = 1_000_000;
    for (let i = 0; i < 3; i++) expect(allow("a", t0 + i)).toBe(true);
    expect(allow("a", t0 + 10)).toBe(false);
    expect(allow("b", t0 + 10)).toBe(true);
    expect(allow("a", t0 + 2000)).toBe(true);
  });

  it("keeps a held key held when the list is flooded with new keys", () => {
    const allow = createLimiter(3, 60_000);
    const t0 = 2_000_000;
    for (let i = 0; i < 3; i++) allow("held", t0);
    for (let i = 0; i < 6000; i++) allow(`flood-${i}`, t0 + 1);
    expect(allow("held", t0 + 2)).toBe(false);
  });
});

describe("allowChat", () => {
  it("allows one address 20 questions in 10 minutes", () => {
    const t0 = 3_000_000;
    for (let i = 0; i < 20; i++) expect(allowChat("visitor-1", t0 + i)).toBe(true);
    expect(allowChat("visitor-1", t0 + 100)).toBe(false);
    expect(allowChat("visitor-2", t0 + 100)).toBe(true);
    expect(allowChat("visitor-1", t0 + 10 * 60 * 1000 + 1)).toBe(true);
  });

  it("stops answering anyone after 400 questions in an hour on one instance", () => {
    const t0 = 9_000_000_000;
    let allowed = 0;
    for (let i = 0; i < 500; i++) if (allowChat(`many-${i}`, t0 + i)) allowed++;
    expect(allowed).toBe(400);
    expect(allowChat("someone-new", t0 + 1000)).toBe(false);
  });
});

describe("visitorAddress", () => {
  it("prefers the host's real address, then the first forwarded one", () => {
    expect(visitorAddress(new Headers({ "x-real-ip": "1.1.1.1", "x-forwarded-for": "2.2.2.2" }))).toBe("1.1.1.1");
    expect(visitorAddress(new Headers({ "x-forwarded-for": "3.3.3.3, 4.4.4.4" }))).toBe("3.3.3.3");
    expect(visitorAddress(new Headers())).toBe("unknown");
  });
});
