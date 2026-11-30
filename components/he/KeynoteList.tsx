import Link from "next/link";
import type { HeKeynote } from "@/data/he/keynotes";
import { EndorsementFigure } from "@/components/he/EndorsementList";

export type KeynoteFacts = {
  lengthLabel: string;
  length: string;
  languagesLabel: string;
  languages: string;
  formatsLabel: string;
  formats: string;
};

/** One compact block for all talks (they share the same facts): length,
 *  language, format and the event types. A pair with an empty value renders
 *  nothing. */
export function KeynoteFactLine({ facts, eventsLabel = "", events = "" }: { facts: KeynoteFacts; eventsLabel?: string; events?: string }) {
  const pairs = [
    [facts.lengthLabel, facts.length],
    [facts.languagesLabel, facts.languages],
    [facts.formatsLabel, facts.formats],
    [eventsLabel, events],
  ].filter(([l, v]) => l && v);
  if (pairs.length === 0) return null;
  return (
    <dl data-talk-facts className="grid gap-2 rounded-2xl border border-brand-gold/20 bg-brand-surface/30 px-5 py-4 text-brand-text-secondary">
      {pairs.map(([label, value]) => (
        <div key={label} className="flex flex-wrap gap-x-1">
          <dt className="font-semibold text-brand-text">{label}:</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function KeynoteList({
  items,
  forWhomLabel,
  takeawayLabel,
  titleEnLabel,
  solvesLabel = "",
  translatedNote = "",
}: {
  items: readonly HeKeynote[];
  forWhomLabel: string;
  takeawayLabel: string;
  titleEnLabel: string;
  solvesLabel?: string;
  translatedNote?: string;
}) {
  return (
    <ul className="grid gap-8">
      {items.map((k) => (
        <li key={k.slug} className="rounded-2xl border border-brand-gold/20 bg-brand-surface/30 p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text"><bdi>{k.title}</bdi></h2>
          {/* The English name, so Yossi and the agents can match the proposal to the talk. */}
          <p className="mt-1 text-xs text-brand-text-secondary">
            {titleEnLabel} <bdi lang="en">{k.titleEn}</bdi>
          </p>
          {k.subtitle ? <p className="mt-4 text-xl font-heading font-semibold leading-snug text-brand-text">{k.subtitle}</p> : null}
          {k.description ? <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">{k.description}</p> : null}
          <dl className="mt-4 grid gap-4">
            <div>
              <dt className="font-semibold text-brand-gold">{forWhomLabel}</dt>
              <dd className="mt-1 text-brand-text-secondary">{k.forWhom}</dd>
            </div>
            <div>
              <dt className="font-semibold text-brand-gold">{takeawayLabel}</dt>
              <dd className="mt-1 text-brand-text-secondary">{k.takeaway}</dd>
            </div>
            {solvesLabel && k.solves && k.solves.some((x) => x.trim() !== "") ? (
              <div>
                <dt className="font-semibold text-brand-gold">{solvesLabel}</dt>
                <dd className="mt-1 text-brand-text-secondary">
                  <ul className="flex flex-wrap gap-2">
                    {k.solves.filter((x) => x.trim() !== "").map((x) => (
                      <li key={x} className="rounded-full border border-brand-gold/30 px-3 py-1 text-sm">{x}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>
          {k.endorsement && k.endorsement.quote.trim() !== "" ? (
            <div className="mt-6">
              <EndorsementFigure e={k.endorsement} translatedNote={translatedNote} />
            </div>
          ) : null}
          {k.link ? (
            <p className="mt-5">
              <Link href={k.link.href} className="font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-text">
                {k.link.label}
              </Link>
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
