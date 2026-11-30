import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import PageIntro from "@/components/he/PageIntro";
import ListOrNothing from "@/components/he/ListOrNothing";
import KeynoteList, { KeynoteFactLine } from "@/components/he/KeynoteList";
import { heKeynotes, heKeynotesPage as p } from "@/data/he/keynotes";
import { heSite } from "@/data/he/site";
import { heEndorsementsPage } from "@/data/he/endorsements";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: hebrewAlternates("/hartzaot"),
  ...hebrewOpenGraph("/hartzaot", { title: p.metaTitle, description: p.metaDescription }),
};

export default function Page() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 md:py-24">
      <PageIntro title={p.title} intro={p.intro} />
      <ListOrNothing items={heKeynotes}>
        {(items) => (
          <section className="mt-12">
            {/* Shared by all three talks, so shown once above them. */}
            <div className="mb-8">
              <KeynoteFactLine facts={p.facts} eventsLabel={p.eventsLabel} events={p.events} />
            </div>
            <KeynoteList
              items={items}
              forWhomLabel={p.forWhomLabel}
              takeawayLabel={p.takeawayLabel}
              titleEnLabel={p.titleEnLabel}
              solvesLabel={p.solvesLabel}
              translatedNote={heEndorsementsPage.translatedNote}
            />
          </section>
        )}
      </ListOrNothing>
      {p.formats.length > 0 ? (
        <section className="mt-16">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{p.formatsTitle}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {p.formats.map((f) => (
              <li key={f.name} className="rounded-2xl border border-brand-gold/20 bg-brand-surface/30 p-5">
                <h3 className="text-lg font-heading font-bold text-brand-text">{f.name}</h3>
                <p className="mt-2 leading-relaxed text-brand-text-secondary">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {p.workshopTitle ? (
        <section className="mt-16">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{p.workshopTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">{p.workshopBody}</p>
          <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">{p.workshopFit}</p>
        </section>
      ) : null}
      <div className="mt-12">
        <Button variant="gold" size="lg" href={heSite.bookingHref}>
          {p.bookCta}
        </Button>
      </div>
    </div>
  );
}
