/**
 * The order of the two agents on the booking page (cards and form choices).
 *
 * Neither agent is always first: the order is drawn once per visitor, at
 * random, in the browser, and kept in sessionStorage for the visit when the
 * browser allows it. When storage is unavailable it is still drawn at random
 * (it just is not kept for the next page).
 *
 * One place decides: AGENT_ORDER_SCRIPT, inline in the Hebrew layout's <head>,
 * runs before the first paint. It reads the stored flag ("0" keeps the order
 * of `agents`, "1" reverses it), or draws one and stores it when it can, and
 * always sets data-agent-order on <html> ("reversed" or "natural"). Then:
 *  - a CSS order rule on each card and choice (agentOrderClass) shows the
 *    reversed order from the very first frame;
 *  - useAgentOrder reads that attribute (flagFromAttribute), never storage and
 *    never a second draw, and reorders the DOM right after hydration so
 *    keyboard and screen-reader order match what is seen. The two paths read
 *    one value, so they cannot disagree. Same size cards and the same visual
 *    order: no layout shift.
 * readOrCreateOrder is the same rule in TypeScript, kept so the rule is unit
 * tested; the tests check the script against it.
 * With JavaScript off, the server's fixed order of `agents` is shown.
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

/** The attribute the head script sets on <html>, and its two values. */
export const AGENT_ORDER_ATTR = "data-agent-order";
const REVERSED = "reversed";
const NATURAL = "natural";

/**
 * The stored flag; when none is stored, a random one is drawn and stored if
 * storage allows. A missing or throwing storage never fixes the order: the
 * draw is returned anyway.
 */
export function readOrCreateOrder(storage: MinimalStorage | undefined, random: () => number = Math.random): OrderFlag {
  let stored: unknown = null;
  try {
    stored = storage?.getItem(AGENT_ORDER_KEY) ?? null;
  } catch {
    stored = null;
  }
  if (isFlag(stored)) return stored;
  const fresh: OrderFlag = random() < 0.5 ? "0" : "1";
  try {
    storage?.setItem(AGENT_ORDER_KEY, fresh);
  } catch {
    // Not kept for the next page; this page still uses the draw.
  }
  return fresh;
}

/** The flag the head script left on <html>: "1" for reversed, else "0" (which
 *  is also what the CSS shows when the attribute is missing). */
export function flagFromAttribute(value: string | null | undefined): OrderFlag {
  return value === REVERSED ? "1" : "0";
}

/**
 * Inline, render-blocking script for the Hebrew layout's <head>: the same rule
 * as readOrCreateOrder, in plain ES5. Reading window.sessionStorage can itself
 * throw (blocked site data), so every storage step has its own try. It only
 * ever sets one attribute on <html>.
 */
// Built from plain quoted pieces, not template literals: the production
// compiler folded an earlier template-literal version and dropped its middle
// (found 2026-11-28 in the built HTML). Check the built page after any change.
export const AGENT_ORDER_SCRIPT = [
  '(function(){var k="' + AGENT_ORDER_KEY + '",s=null,v=null;',
  "try{s=window.sessionStorage;v=s.getItem(k);}catch(e){v=null;}",
  'if(v!=="0"&&v!=="1"){v=Math.random()<0.5?"0":"1";try{s.setItem(k,v);}catch(e){}}',
  'try{document.documentElement.setAttribute("' + AGENT_ORDER_ATTR + '",v==="1"?"' + REVERSED + '":"' + NATURAL + '");}catch(e){}})();',
].join("");

/**
 * The CSS order class for an agent's card or choice. The agent that is not
 * first in `agents` moves first while <html> says reversed. Keyed by the agent,
 * not by render position, so it stays right after React reorders the DOM.
 */
export function agentOrderClass(agent: Agent, list: readonly Agent[] = allAgents): string {
  return list.indexOf(agent) > 0 ? "[[data-agent-order=reversed]_&]:order-first" : "";
}
