/**
 * The order of the two agents on the booking page (cards and form choices).
 *
 * Neither agent is always first: the order is chosen once per visitor, at
 * random, in the browser, and kept in sessionStorage for the visit. When
 * storage is unavailable the fixed order of `agents` is used.
 *
 * The stored value is a flag: "0" keeps the order of `agents`, "1" reverses it.
 * Two places read it and both use the same rule, so they always agree:
 *  - AGENT_ORDER_SCRIPT, inline in the Hebrew layout's <head>, runs before the
 *    first paint. On "1" it sets data-agent-order="reversed" on <html>, and a
 *    CSS order rule on each card and choice (agentOrderClass) shows the
 *    reversed order from the very first frame.
 *  - readOrCreateOrder, through useAgentOrder, reorders the DOM itself right
 *    after hydration, so keyboard and screen-reader order match what is seen.
 *    Same size cards and the same visual order: no layout shift.
 */
import { agents as allAgents, type Agent } from "@/data/he/agents";

export const AGENT_ORDER_KEY = "he_agent_order";
export type OrderFlag = "0" | "1";

const isFlag = (v: unknown): v is OrderFlag => v === "0" || v === "1";

/** The agents in the order the flag gives. Always every agent, once each. */
export function orderedAgents(flag: string, list: readonly Agent[] = allAgents): Agent[] {
  return flag === "1" ? [...list].reverse() : [...list];
}

type MinimalStorage = Pick<Storage, "getItem" | "setItem">;

/**
 * The stored flag; when none is stored, a random one is chosen and stored.
 * Returns "0" (the fixed order) when storage is missing or throws, or when a
 * new flag cannot be stored and read back, so the answer is stable across calls.
 */
export function readOrCreateOrder(storage: MinimalStorage | undefined, random: () => number = Math.random): OrderFlag {
  if (!storage) return "0";
  try {
    const stored = storage.getItem(AGENT_ORDER_KEY);
    if (isFlag(stored)) return stored;
    const fresh: OrderFlag = random() < 0.5 ? "0" : "1";
    storage.setItem(AGENT_ORDER_KEY, fresh);
    return storage.getItem(AGENT_ORDER_KEY) === fresh ? fresh : "0";
  } catch {
    return "0";
  }
}

/**
 * Inline, render-blocking script for the Hebrew layout's <head>. The same rule
 * as readOrCreateOrder, in plain ES5. It only ever sets one attribute on <html>.
 */
export const AGENT_ORDER_SCRIPT =
  `(function(){try{var k="${AGENT_ORDER_KEY}",s=sessionStorage,v=s.getItem(k);` +
  `if(v!=="0"&&v!=="1"){var f=Math.random()<0.5?"0":"1";s.setItem(k,f);v=s.getItem(k)===f?f:"0";}` +
  `if(v==="1")document.documentElement.setAttribute("data-agent-order","reversed");}catch(e){}})();`;

/**
 * The CSS order class for an agent's card or choice. The agent that is not
 * first in `agents` moves first while <html> says reversed. Keyed by the agent,
 * not by render position, so it stays right after React reorders the DOM.
 */
export function agentOrderClass(agent: Agent, list: readonly Agent[] = allAgents): string {
  return list.indexOf(agent) > 0 ? "[[data-agent-order=reversed]_&]:order-first" : "";
}
