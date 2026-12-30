"use client";

import { useEffect, useState } from "react";
import { resolveAgent } from "@/data/he/agents";
import { heThanks } from "@/data/he/thanks";

/** Session key the booking form sets just before it moves to the thank-you page. */
export const THANKS_AGENT_KEY = "he-thanks-agency";

/** The line for a stored tag: the chosen agency by name, or the general line. */
export function thanksLine(tag: unknown): string {
  const agent = resolveAgent(tag);
  return agent ? heThanks.bodyWithAgent.replace("{agent}", agent.nameHe) : heThanks.body;
}

/** The thank-you line. Names the agency the visitor chose when the form left its
 *  tag in this tab's session (owner, 2026-12-30); otherwise the general line. */
export default function ThanksBody({ className }: { className?: string }) {
  const [body, setBody] = useState(heThanks.body);
  useEffect(() => {
    try {
      setBody(thanksLine(sessionStorage.getItem(THANKS_AGENT_KEY)));
    } catch {
      // Storage blocked: keep the general line.
    }
  }, []);
  return <p className={className}>{body}</p>;
}
