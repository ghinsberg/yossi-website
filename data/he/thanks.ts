import { ok } from "./site";

export const heThanks = {
  metaTitle: ok("תודה"),
  metaDescription: ok("הפנייה התקבלה."),
  title: ok("תודה"),
  // Changed 2026-11-28: the agency the visitor chose replies; no time is promised.
  // DEPENDS ON AGENT_CONTACTS_CONFIRMED (data/he/agents.ts): while it is false,
  // enquiries go to the owner alone (lib/contact.ts recipientsFor), so this line
  // is true only at launch. The launch gate reports it.
  body: ok("הפנייה שלכם התקבלה. הסוכנות שבחרתם תחזור אליכם."),
  // Owner, 2026-12-30: one agency per enquiry, and the visitor is told which one
  // will be in touch. {agent} is replaced with the chosen agency's Hebrew name.
  bodyWithAgent: ok("תודה על פנייתכם. בקרוב תשמעו מ{agent}."),
  home: ok("חזרה לעמוד הראשי"),
};
