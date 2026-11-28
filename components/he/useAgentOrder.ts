"use client";

import { useSyncExternalStore } from "react";
import type { Agent } from "@/data/he/agents";
import { AGENT_ORDER_ATTR, flagFromAttribute, orderedAgents } from "@/lib/he/agentOrder";

const subscribeNever = () => () => {};
// The head script has already decided this visit's order and left it on <html>
// (lib/he/agentOrder.ts). Read it; never draw again or read storage here.
const clientOrder = () => flagFromAttribute(document.documentElement.getAttribute(AGENT_ORDER_ATTR));
const serverOrder = () => "0";

/**
 * Both agents, in this visit's order. On the server and during hydration the
 * fixed order of `agents` (so server and first client render match); right
 * after hydration the order the inline head script chose, which reorders the
 * DOM so keyboard and screen-reader order match the order it already showed
 * with CSS. Never drops or duplicates an agent.
 */
export function useAgentOrder(): Agent[] {
  return orderedAgents(useSyncExternalStore(subscribeNever, clientOrder, serverOrder));
}
