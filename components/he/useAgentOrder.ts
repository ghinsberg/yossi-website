"use client";

import { useSyncExternalStore } from "react";
import type { Agent } from "@/data/he/agents";
import { captureAgentTag } from "@/lib/he/agentTag";
import { orderedAgents, readOrCreateOrder } from "@/lib/he/agentOrder";

const subscribeNever = () => () => {};
const sessionStore = () => {
  try {
    return window.sessionStorage;
  } catch {
    return undefined;
  }
};
const clientOrder = () => readOrCreateOrder(sessionStore());
const serverOrder = () => "0";

/**
 * Both agents, in this visit's order. On the server and during hydration the
 * fixed order of `agents` (so server and first client render match); right
 * after hydration the visit's order from sessionStorage, which reorders the
 * DOM so keyboard and screen-reader order match the order the inline head
 * script already showed with CSS (see lib/he/agentOrder.ts). Never drops or
 * duplicates an agent.
 */
export function useAgentOrder(): Agent[] {
  return orderedAgents(useSyncExternalStore(subscribeNever, clientOrder, serverOrder));
}

const clientTag = () => captureAgentTag();
const serverTag = () => "";

/** The agent tag the visitor arrived with ("" when none, and always "" on the
 *  server). Its only use is to preselect that agent in the booking form. */
export function useAgentTag(): string {
  return useSyncExternalStore(subscribeNever, clientTag, serverTag);
}
