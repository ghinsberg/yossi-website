import type { Agent } from "@/data/he/agents";
import { heBooking } from "@/data/he/booking";
import { WhatsAppIcon } from "@/components/he/ContactIcons";
import { telHref, whatsappHref } from "@/lib/he/contactLinks";

// Shows the resolved agent. Takes a resolved Agent, never a raw URL tag.
// Phone, WhatsApp and email render only when the agent has them (not null).
// Numbers and the address are isolated in <bdi dir="ltr">.
export default function HeAgentCard({ agent }: { agent: Agent }) {
  const c = heBooking.agentCard;
  const link = "underline underline-offset-4 decoration-brand-gold/60 hover:text-brand-gold-light";
  return (
    <aside
      data-agent-card
      data-agent={agent.tag}
      className="min-h-[16.5rem] rounded-2xl border border-brand-gold/30 bg-brand-surface/40 px-5 py-4"
    >
      <p className="text-sm text-brand-text-secondary">{c.title}</p>
      <p className="text-xl font-heading font-bold text-brand-text">{agent.nameHe}</p>
      {agent.agency ? <p className="text-brand-text-secondary">{agent.agency}</p> : null}
      {agent.phone ? (
        <p className="mt-3 text-brand-text-secondary">
          {c.phoneLabel}:{" "}
          <a href={telHref(agent.phone)} className={`inline-flex items-center min-h-[44px] text-brand-text ${link}`}>
            <bdi dir="ltr">{agent.phone}</bdi>
          </a>
        </p>
      ) : null}
      {agent.email ? (
        <p className="text-brand-text-secondary">
          {c.emailLabel}:{" "}
          <a href={`mailto:${agent.email}`} className={`inline-flex items-center min-h-[44px] text-brand-text ${link}`}>
            <bdi dir="ltr">{agent.email}</bdi>
          </a>
        </p>
      ) : null}
      {agent.whatsapp ? (
        <a
          href={whatsappHref(agent.whatsapp, heBooking.agentContact.whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          data-whatsapp
          className="mt-3 inline-flex items-center gap-2 min-h-[44px] rounded-full bg-brand-gold text-black font-semibold px-5 py-2 hover:bg-brand-gold-light transition"
        >
          <WhatsAppIcon className="w-5 h-5" />
          {c.whatsappLabel}
          <span className="sr-only"> ({c.newWindow})</span>
        </a>
      ) : null}
    </aside>
  );
}
