import { describe, it, expect } from "vitest";
import { AGENT_CONTACTS_CONFIRMED, agents, resolveAgent, DEFAULT_AGENT_TAG } from "./agents";

describe("agents", () => {
  it("has exactly two agents, rafi and gilat, in that order", () => {
    expect(agents.map((a) => a.tag)).toEqual(["rafi", "gilat"]);
    expect(agents.map((a) => a.name)).toEqual(["Rafi Agiv", "Gilat Aviv"]);
  });

  it("has a Hebrew name for each", () => {
    for (const a of agents) expect(a.nameHe).toMatch(/[֐-׿]/);
  });

  it("carries each agent's own business details, unconfirmed", () => {
    expect(AGENT_CONTACTS_CONFIRMED).toBe(false);
    const rafi = resolveAgent("rafi");
    expect(rafi).toMatchObject({ phone: "077-7140000", email: "office@rafiagiv.co.il", whatsapp: null, agency: null });
    const gilat = resolveAgent("gilat");
    expect(gilat).toMatchObject({ phone: "052-9066775", email: "info@gilataviv.co.il", whatsapp: "972529066775" });
    expect(gilat.agency).toMatch(/[֐-׿]/);
  });

  it("WhatsApp numbers are digits only, in international form", () => {
    for (const a of agents) if (a.whatsapp !== null) expect(a.whatsapp).toMatch(/^972\d{8,9}$/);
  });

  it("default tag is rafi", () => {
    expect(DEFAULT_AGENT_TAG).toBe("rafi");
  });

  it("resolves known tags, ignoring case and surrounding space", () => {
    expect(resolveAgent("gilat").tag).toBe("gilat");
    expect(resolveAgent("rafi").tag).toBe("rafi");
    expect(resolveAgent("RAFI").tag).toBe("rafi");
    expect(resolveAgent(" rafi ").tag).toBe("rafi");
    expect(resolveAgent("  GiLaT\n").tag).toBe("gilat");
  });

  it.each<unknown>(["", undefined, null, 42, "<script>", "nobody", { tag: "gilat" }, ["gilat"]])(
    "resolves %j to rafi",
    (input) => {
      expect(resolveAgent(input).tag).toBe("rafi");
    },
  );
});
