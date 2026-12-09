import { draft, ok } from "./site";

export type Agent = {
  /** Lowercase tag: the value of the form's agency choice, read by the server. */
  tag: string;
  /** Latin spelling, used in the owner-facing subject line. */
  name: string;
  /** Hebrew spelling, shown on the page. */
  nameHe: string;
  agency: string | null;
  email: string | null;
  /** As the agent writes it, local Israeli form (e.g. 052-1234567). */
  phone: string | null;
  /** WhatsApp number in international form, digits only, no plus sign. */
  whatsapp: string | null;
  /**
   * One line for the chat only (lib/he/chat.ts), never shown on a page. Built
   * from the agent's own website, read 2026-12-09. Keep the two the same length
   * and kind of fact, so the chat leans toward neither. No founding years
   * (owner, 2026-12-09, "take years out"): they let visitors rank the two.
   */
  about: string;
};

/**
 * False until each agent confirms the contact details below. While false:
 * the launch gate (scripts/check-he-launch.mjs) reports a blocker, and booking
 * enquiries go to the owner alone (lib/contact.ts recipientsFor). The details
 * are DRAFT, taken from each agent's own public business details; see the
 * source map, "Claims for Yossi to confirm".
 */
// Owner, 2026-12-08: details fine, and enquiries go to the chosen agent as well as to him ("Yes, to agents too").
export const AGENT_CONTACTS_CONFIRMED: boolean = true;

export const agents: Agent[] = [
  {
    tag: "rafi",
    name: "Rafi Agiv",
    // Spelled with ayin: Yossi, 2026-11-28 ("Agiv is spelled עגיב").
    nameHe: ok("רפי עגיב"),
    // Same line as the other agent's card, so the two cards have one format
    // (Yossi, 2026-11-28: "do the same format for both agents").
    agency: ok("סוכנות מרצים"),
    // Email and office phone from his business email signature. WhatsApp number
    // given by Yossi on 2026-11-28 (054-4583408).
    email: "office@rafiagiv.co.il",
    phone: "077-7140000",
    whatsapp: "972544583408",
    // rafiagiv.co.il: "סוכן טאלנטים ומנהל מרצים", "מאז 2000". The year was
    // confirmed by the owner on 2026-12-09 ("Yes, 2000").
    about: draft("סוכן טאלנטים ומנהל מרצים. מייצג מרצים לצד ספורטאים, שחקנים ויוצרי תוכן."),
  },
  {
    tag: "gilat",
    name: "Gilat Aviv",
    nameHe: ok("גילת אביב"),
    // From her agency's public website contact details. Shown under her name,
    // so without repeating it (was "גילת אביב, סוכנות מרצים" until 2026-11-28).
    agency: ok("סוכנות מרצים"),
    email: "info@gilataviv.co.il",
    phone: "052-9066775",
    whatsapp: "972529066775",
    // gilataviv.co.il/about: founded 1999. Her "5,000 organisations" figure is
    // left out on purpose: the other agent has no matching number.
    about: draft("סוכנות מרצים. מחברת בין ארגונים למרצים: הרצאות, סדנאות, מופעים והנחיית כנסים."),
  },
];

// There is no default agent (removed 2026-11-28, owner's instruction): both
// agents are shown equally and the visitor chooses one in the booking form.

/** Normalises a tag (trim, lowercase). Returns "" for anything that is not a string. */
export function normaliseTag(tag: unknown): string {
  return typeof tag === "string" ? tag.trim().toLowerCase() : "";
}

/** The agent for a tag, after normalising; null for anything unknown, malformed or missing. */
export function resolveAgent(tag: unknown): Agent | null {
  const t = normaliseTag(tag);
  return agents.find((a) => a.tag === t) ?? null;
}
