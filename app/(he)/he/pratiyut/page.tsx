import type { Metadata } from "next";
import PageIntro from "@/components/he/PageIntro";
import { heLegal } from "@/data/he/legal";
import { OWNER_EMAIL } from "@/lib/contact";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

const p = heLegal.privacy;

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: hebrewAlternates("/pratiyut"),
  ...hebrewOpenGraph("/pratiyut", { title: p.metaTitle, description: p.metaDescription }),
};

const shown = (l: string) => l.trim() !== "";
const h2 = "text-2xl md:text-3xl font-heading font-bold text-brand-text";
const list = "mt-4 list-disc ps-6 space-y-2 text-lg leading-relaxed text-brand-text-secondary";

export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <PageIntro title={p.title} intro={p.intro} />
      <section className="mt-12">
        <h2 className={h2}>{p.formTitle}</h2>
        <ul className={list}>
          {p.form.filter((l) => l.trim() !== "").map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
      <section className="mt-12">
        <h2 className={h2}>{p.chatTitle}</h2>
        <ul className={list}>
          {p.chat.filter(shown).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
      <section className="mt-12">
        <h2 className={h2}>{p.visitTitle}</h2>
        <ul className={list}>
          {p.visit.filter(shown).map((m) => (
            <li key={m}>{m}</li>
          ))}
          <li>{p.statsLine}</li>
        </ul>
      </section>
      <section className="mt-12">
        <h2 className={h2}>{p.providersTitle}</h2>
        <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">{p.providersIntro}</p>
        <ul className={list}>
          {p.providers.filter(shown).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">{p.providersNote}</p>
      </section>
      <section className="mt-12">
        <h2 className={h2}>{p.whoTitle}</h2>
        <ul className={list}>
          {p.who.filter(shown).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">
          {p.contact}{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="text-brand-gold underline underline-offset-4">
            <bdi dir="ltr">{OWNER_EMAIL}</bdi>
          </a>
        </p>
      </section>
      {/* Only shown while something is still to be supplied. */}
      {p.missing.some(shown) ? (
      <section className="mt-12">
        <h2 className={h2}>{p.missingTitle}</h2>
        {/* What counsel or Yossi still has to supply: a plain list, so a lawyer can read the page and fill it in. */}
        <ul data-to-complete className="mt-4 list-disc ps-6 space-y-2 text-lg leading-relaxed text-brand-text-secondary">
          {p.missing.filter(shown).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </section>
      ) : null}
      <p className="mt-12 text-sm text-brand-text-secondary">{p.updated}</p>
    </div>
  );
}
