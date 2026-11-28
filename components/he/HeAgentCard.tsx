import type { Agent } from "@/data/he/agents";
import { heBooking } from "@/data/he/booking";
import { WhatsAppIcon } from "@/components/he/ContactIcons";
import { telHref, whatsappHref } from "@/lib/he/contactLinks";

// One agent's card. Both agents now have every row (name, agency line, phone,
// email, WhatsApp), in the same order and with the same classes, so the two
// cards are the same size. The min-heights keep that true if a detail is ever
// withdrawn: the row then renders empty at the same height (no number is ever
// invented, and no disabled button is shown). Numbers and the address are
// isolated in <bdi dir="ltr">. Neither card is styled as primary.
export default function HeAgentCard({ agent, className = "" }: { agent: Agent; className?: string }) {
  const c = heBooking.agentCard;
  const link = "underline underline-offset-4 decoration-brand-gold/60 hover:text-brand-gold-light";
  return (
    <li
      data-agent-card
      data-agent={agent.tag}
      className={`flex flex-col rounded-2xl border border-brand-gold/30 bg-brand-surface/40 px-5 py-4 ${className}`.trim()}
    >
      <h3 className="text-xl font-heading font-bold text-brand-text">{agent.nameHe}</h3>
      <p data-agency className="min-h-6 text-brand-text-secondary">{agent.agency ?? ""}</p>
      <p className="mt-3 min-h-[44px] text-brand-text-secondary">
        {agent.phone ? (
          <>
            {c.phoneLabel}:{" "}
            <a href={telHref(agent.phone)} className={`inline-flex items-center min-h-[44px] text-brand-text ${link}`}>
              <bdi dir="ltr">{agent.phone}</bdi>
            </a>
          </>
        ) : null}
      </p>
      <p className="min-h-[44px] text-brand-text-secondary">
        {agent.email ? (
          <>
            {c.emailLabel}:{" "}
            <a href={`mailto:${agent.email}`} className={`inline-flex items-center min-h-[44px] text-brand-text ${link}`}>
              <bdi dir="ltr">{agent.email}</bdi>
            </a>
          </>
        ) : null}
      </p>
      <div data-whatsapp-row className="mt-3 min-h-[44px]">
        {agent.whatsapp ? (
          <a
            href={whatsappHref(agent.whatsapp, heBooking.agentContact.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            data-whatsapp
            className="inline-flex items-center gap-2 min-h-[44px] rounded-full border border-brand-gold/60 text-brand-text px-5 py-2 hover:bg-brand-gold/10 transition"
          >
            <WhatsAppIcon className="w-5 h-5" />
            {c.whatsappLabel}
            <span className="sr-only"> ({c.newWindow})</span>
          </a>
        ) : null}
      </div>
    </li>
  );
}
