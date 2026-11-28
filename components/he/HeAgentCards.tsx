"use client";

import HeAgentCard from "@/components/he/HeAgentCard";
import { heBooking } from "@/data/he/booking";
import { agentOrderClass } from "@/lib/he/agentOrder";
import { useAgentOrder } from "@/components/he/useAgentOrder";

// Both agents, always, side by side from md and stacked below it, in this
// visit's order (lib/he/agentOrder.ts). Rendered on the server too, so a
// visitor without JavaScript can read both agents' details.
export default function HeAgentCards() {
  const a = heBooking.agents;
  const list = useAgentOrder();
  return (
    <section aria-labelledby="he-agents-title" data-agents className="mb-10">
      <h2 id="he-agents-title" className="text-2xl font-heading font-bold text-brand-text">{a.title}</h2>
      {a.line ? <p className="mt-2 text-lg text-brand-text-secondary">{a.line}</p> : null}
      {/* On a phone the form is nearly two screens down: a plain anchor to it. */}
      {a.formLink ? (
        <a
          href="#tofes"
          className="mt-2 inline-flex items-center min-h-[44px] text-lg text-brand-text underline underline-offset-4 decoration-brand-gold/60 hover:text-brand-gold-light"
        >
          {a.formLink}
        </a>
      ) : null}
      <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((agent) => (
          <HeAgentCard key={agent.tag} agent={agent} className={agentOrderClass(agent)} />
        ))}
      </ul>
    </section>
  );
}
