import { describe, it, expect } from "vitest";
import { AGENT_ORDER_ATTR, AGENT_ORDER_KEY, AGENT_ORDER_SCRIPT, agentOrderClass, flagFromAttribute, orderedAgents, readOrCreateOrder } from "./agentOrder";
import { agents } from "@/data/he/agents";

function memoryStorage(init: Record<string, string> = {}, opts: { throwGet?: boolean; throwSet?: boolean; dropSet?: boolean } = {}) {
  const store = { ...init };
  return {
    store,
    getItem: (k: string) => {
      if (opts.throwGet) throw new Error("denied");
      return k in store ? store[k] : null;
    },
    setItem: (k: string, v: string) => {
      if (opts.throwSet) throw new Error("quota");
      if (!opts.dropSet) store[k] = v;
    },
  };
}

const tags = (flag: string) => orderedAgents(flag).map((a) => a.tag);

describe("orderedAgents", () => {
  it("'0' keeps the data order, '1' reverses it", () => {
    expect(tags("0")).toEqual(["rafi", "gilat"]);
    expect(tags("1")).toEqual(["gilat", "rafi"]);
  });
  it("never drops or duplicates an agent, whatever the flag", () => {
    for (const f of ["0", "1", "", "2", "garbage"]) {
      const t = tags(f);
      expect(t).toHaveLength(agents.length);
      expect(new Set(t).size).toBe(agents.length);
      expect([...t].sort()).toEqual(agents.map((a) => a.tag).sort());
    }
  });
  it("does not mutate the agents list", () => {
    orderedAgents("1");
    expect(agents.map((a) => a.tag)).toEqual(["rafi", "gilat"]);
  });
});

describe("readOrCreateOrder", () => {
  it("chooses at random when nothing is stored, and stores the choice", () => {
    const low = memoryStorage();
    expect(readOrCreateOrder(low, () => 0.1)).toBe("0");
    expect(low.store[AGENT_ORDER_KEY]).toBe("0");
    const high = memoryStorage();
    expect(readOrCreateOrder(high, () => 0.9)).toBe("1");
    expect(high.store[AGENT_ORDER_KEY]).toBe("1");
  });
  it("is stable within a session: a stored flag wins over a new random draw", () => {
    const s = memoryStorage();
    const first = readOrCreateOrder(s, () => 0.9);
    for (const r of [0, 0.2, 0.49, 0.5, 0.99]) expect(readOrCreateOrder(s, () => r)).toBe(first);
  });
  it("both orders occur across fresh sessions", () => {
    const seen = new Set<string>();
    for (const r of [0.05, 0.3, 0.6, 0.95]) seen.add(readOrCreateOrder(memoryStorage(), () => r));
    expect(seen).toEqual(new Set(["0", "1"]));
  });
  it("replaces a tampered stored value", () => {
    const s = memoryStorage({ [AGENT_ORDER_KEY]: "<script>" });
    expect(readOrCreateOrder(s, () => 0.9)).toBe("1");
    expect(s.store[AGENT_ORDER_KEY]).toBe("1");
  });
  it("still draws at random when storage is missing, throws, or does not keep the value", () => {
    const broken = [
      () => undefined,
      () => memoryStorage({}, { throwGet: true }),
      () => memoryStorage({}, { throwSet: true }),
      () => memoryStorage({}, { dropSet: true }),
    ];
    for (const make of broken) {
      expect(readOrCreateOrder(make(), () => 0.1)).toBe("0");
      expect(readOrCreateOrder(make(), () => 0.9)).toBe("1");
    }
  });
});

describe("flagFromAttribute (what useAgentOrder reads on the client)", () => {
  it("'reversed' is '1'; anything else, the attribute missing included, is '0'", () => {
    expect(flagFromAttribute("reversed")).toBe("1");
    for (const v of ["natural", "", null, "1", "junk"]) expect(flagFromAttribute(v)).toBe("0");
  });
});

describe("AGENT_ORDER_SCRIPT (inline, before first paint): the single source of truth", () => {
  /** Runs the script against a fake window. `storage` may be a function that
   *  throws, which simulates a browser where reading sessionStorage itself throws. */
  function run(storage: ReturnType<typeof memoryStorage> | undefined | (() => never), random: number) {
    const attrs: Record<string, string> = {};
    const document = { documentElement: { setAttribute: (k: string, v: string) => (attrs[k] = v) } };
    const win = {};
    Object.defineProperty(win, "sessionStorage", { get: typeof storage === "function" ? storage : () => storage });
    const math = { random: () => random };
    new Function("window", "document", "Math", AGENT_ORDER_SCRIPT)(win, document, math);
    return attrs;
  }
  const denied = (): never => {
    throw new Error("SecurityError");
  };
  it("agrees with readOrCreateOrder for every stored value and draw, and the hook reads back the same flag", () => {
    for (const init of [undefined, "0", "1", "junk"]) {
      for (const r of [0.1, 0.9]) {
        const a = memoryStorage(init === undefined ? {} : { [AGENT_ORDER_KEY]: init });
        const b = memoryStorage(init === undefined ? {} : { [AGENT_ORDER_KEY]: init });
        const attrs = run(a, r);
        const flag = readOrCreateOrder(b, () => r);
        expect(a.store[AGENT_ORDER_KEY]).toBe(b.store[AGENT_ORDER_KEY]);
        expect(flagFromAttribute(attrs[AGENT_ORDER_ATTR])).toBe(flag);
      }
    }
  });
  it("always sets the attribute, so the hook never has to draw or read storage", () => {
    expect(run(memoryStorage(), 0.1)[AGENT_ORDER_ATTR]).toBe("natural");
    expect(run(memoryStorage(), 0.9)[AGENT_ORDER_ATTR]).toBe("reversed");
  });
  it("stores the draw when it can, and a later page of the same visit keeps it", () => {
    const s = memoryStorage();
    const first = run(s, 0.9)[AGENT_ORDER_ATTR];
    expect(s.store[AGENT_ORDER_KEY]).toBe("1");
    for (const r of [0, 0.3, 0.99]) expect(run(s, r)[AGENT_ORDER_ATTR]).toBe(first);
  });
  it("still varies, and never throws, when storage is unavailable", () => {
    const cases: (() => ReturnType<typeof memoryStorage> | undefined | (() => never))[] = [
      () => denied,
      () => undefined,
      () => memoryStorage({}, { throwGet: true }),
      () => memoryStorage({}, { throwSet: true }),
      () => memoryStorage({}, { dropSet: true }),
    ];
    for (const make of cases) {
      expect(run(make(), 0.1)[AGENT_ORDER_ATTR]).toBe("natural");
      expect(run(make(), 0.9)[AGENT_ORDER_ATTR]).toBe("reversed");
    }
  });
  it("touches only one attribute on <html>, with the existing name, and has no Hebrew", () => {
    expect(AGENT_ORDER_ATTR).toBe("data-agent-order");
    expect(AGENT_ORDER_SCRIPT).not.toMatch(/[֐-׿]/);
    expect(AGENT_ORDER_SCRIPT.match(/setAttribute/g)).toHaveLength(1);
  });
});

describe("agentOrderClass", () => {
  it("moves the second agent first only while <html> says reversed; the first agent has no order class", () => {
    expect(agentOrderClass(agents[0])).toBe("");
    expect(agentOrderClass(agents[1])).toBe("[[data-agent-order=reversed]_&]:order-first");
  });
});
