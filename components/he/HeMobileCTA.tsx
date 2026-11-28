"use client";

import Link from "next/link";
import { heSite } from "@/data/he/site";
import { heBooking } from "@/data/he/booking";
import { PhoneIcon, WhatsAppIcon } from "@/components/he/ContactIcons";
import { useAgent } from "@/components/he/useAgent";
import type { Agent } from "@/data/he/agents";
import { telHref, whatsappHref, withName } from "@/lib/he/contactLinks";

// Fixed bar under lg: the booking link, then a call button and (when the agent
// has one) a WhatsApp button for the visitor's agent. Icon buttons carry their
// accessible names from data/he/booking.ts. On the server and the first client
// render there is no agent: the bar shows the booking link alone (same height,
// the link is min-h-[48px] like the icon buttons), then the buttons appear.
const iconButton =
  "shrink-0 inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-full border-2 border-black text-black hover:bg-black/10 focus-visible:outline-black focus-visible:outline-offset-2";

export default function HeMobileCTA() {
  return <MobileBar agent={useAgent()} />;
}

/** The bar for a resolved agent (exported for tests). */
export function MobileBar({ agent }: { agent: Agent | null }) {
  const a = heBooking.agentContact;
  return (
    <div
      data-agent-bar={agent ? agent.tag : ""}
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-brand-gold shadow-[0_-4px_20px_rgba(0,0,0,0.3)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="py-2 px-4 flex items-center gap-3">
        <Link
          href={heSite.bookingHref}
          className="flex-1 text-center text-black font-semibold py-3 min-h-[48px] flex items-center justify-center focus-visible:outline-black focus-visible:-outline-offset-4"
        >
          {heSite.bookingLabel}
        </Link>
        {agent?.phone ? (
          <a href={telHref(agent.phone)} aria-label={withName(a.callAria, agent.nameHe)} className={iconButton}>
            <PhoneIcon />
          </a>
        ) : null}
        {agent?.whatsapp ? (
          <a
            href={whatsappHref(agent.whatsapp, a.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${withName(a.whatsappAria, agent.nameHe)} (${heBooking.agentCard.newWindow})`}
            className={iconButton}
          >
            <WhatsAppIcon />
          </a>
        ) : null}
      </div>
    </div>
  );
}
