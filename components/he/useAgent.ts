"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_AGENT_TAG, resolveAgent, type Agent } from "@/data/he/agents";
import { captureAgentTag } from "@/lib/he/agentTag";

const subscribeNever = () => () => {};
const clientTag = () => captureAgentTag() || DEFAULT_AGENT_TAG;
const serverTag = () => null;

/**
 * The agent for this visitor, or null on the server and during hydration. The
 * tag lives in the URL or sessionStorage, which the server cannot see, so no
 * agent identity is ever in server HTML (neither agent's details may reach the
 * other's visitors). Right after hydration React re-renders with the browser's
 * tag; the differing server snapshot is how useSyncExternalStore avoids a
 * hydration mismatch. Unknown or missing tags resolve to the default agent.
 */
export function useAgent(): Agent | null {
  const tag = useSyncExternalStore(subscribeNever, clientTag, serverTag);
  return tag === null ? null : resolveAgent(tag);
}
