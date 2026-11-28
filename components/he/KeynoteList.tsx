import type { HeKeynote } from "@/data/he/keynotes";

export type KeynoteFacts = {
  lengthLabel: string;
  length: string;
  languagesLabel: string;
  languages: string;
  formatsLabel: string;
  formats: string;
};

/** The compact line under each talk: length, language, format. A pair with an
 *  empty value renders nothing. */
export function KeynoteFactLine({ facts }: { facts: KeynoteFacts }) {
  const pairs = [
    [facts.lengthLabel, facts.length],
    [facts.languagesLabel, facts.languages],
    [facts.formatsLabel, facts.formats],
  ].filter(([, v]) => v);
  if (pairs.length === 0) return null;
  return (
    <dl data-talk-facts className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-text-secondary">
      {pairs.map(([label, value]) => (
        <div key={label} className="flex gap-1">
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
  facts,
  eventsLabel,
  events,
}: {
  items: readonly HeKeynote[];
  forWhomLabel: string;
  takeawayLabel: string;
  titleEnLabel: string;
  facts?: KeynoteFacts;
  eventsLabel?: string;
  events?: string;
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
          {facts ? <KeynoteFactLine facts={facts} /> : null}
          <dl className="mt-4 grid gap-4">
            <div>
              <dt className="font-semibold text-brand-gold">{forWhomLabel}</dt>
              <dd className="mt-1 text-brand-text-secondary">{k.forWhom}</dd>
            </div>
            {eventsLabel && events ? (
              <div>
                <dt className="font-semibold text-brand-gold">{eventsLabel}</dt>
                <dd className="mt-1 text-brand-text-secondary">{events}</dd>
              </div>
            ) : null}
            <div>
              <dt className="font-semibold text-brand-gold">{takeawayLabel}</dt>
              <dd className="mt-1 text-brand-text-secondary">{k.takeaway}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
