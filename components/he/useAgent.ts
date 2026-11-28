"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_AGENT_TAG, resolveAgent, type Agent } from "@/data/he/agents";
import { captureAgentTag } from "@/lib/he/agentTag";

const subscribeNever = () => () => {};
const clientTag = () => captureAgentTag() || DEFAULT_AGENT_TAG;
const serverTag = () => DEFAULT_AGENT_TAG;

/**
 * The agent for this visitor. The tag lives in the URL or sessionStorage, which
 * the server cannot see, so the server (and hydration) renders the default
 * agent; right after hydration React re-renders with the browser's tag. The
 * differing server snapshot is how useSyncExternalStore avoids a hydration
 * mismatch. Unknown or missing tags resolve to the default agent.
 */
export function useAgent(): Agent {
  return resolveAgent(useSyncExternalStore(subscribeNever, clientTag, serverTag));
}
