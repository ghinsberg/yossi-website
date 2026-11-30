import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import HeText from "@/components/he/HeText";
import { heTechniques as t } from "@/data/he/techniques";
import { heSite } from "@/data/he/site";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: hebrewAlternates("/shtei-hatechnikot"),
  ...hebrewOpenGraph("/shtei-hatechnikot", { title: t.metaTitle, description: t.metaDescription }),
};

const h2 = "text-2xl md:text-3xl font-heading font-bold text-brand-text";
const body = "mt-4 text-lg leading-relaxed text-brand-text-secondary";
const strong = "mt-4 text-lg leading-relaxed font-medium text-brand-text";

function Chevron() {
  // Points to the reading direction (leftward in right-to-left text).
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-brand-gold/50" fill="none" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export default function Page() {
  const lineage = t.two.lineage.filter((l) => l.name.trim() !== "");
  return (
    <div className="py-16 md:py-24">
      <header className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-sm font-semibold text-brand-gold">{t.eyebrow}</p>
        <h1 className="mt-4 text-3xl md:text-5xl font-heading font-extrabold leading-tight text-brand-text">{t.title}</h1>
      </header>

      <div className="max-w-3xl mx-auto px-6">
        <section className="mt-16">
          <h2 className={h2}>{t.bug.title}</h2>
          {t.bug.body.map((p) => (
            <p key={p} className={body}>{p}</p>
          ))}
          <p className={strong}>{t.bug.result}</p>
        </section>

        <section className="mt-16 rounded-2xl border border-brand-gold/20 bg-brand-surface/30 p-6 md:p-10">
          <h2 className={h2}>{t.wrong.quote}</h2>
          {t.wrong.body.map((p) => (
            <p key={p} className={body}>{p}</p>
          ))}
          <p className={strong}>{t.wrong.close}</p>
        </section>

        <section className="mt-16">
          <p className="text-sm font-semibold text-brand-gold">{t.one.label}</p>
          <h2 className={`mt-2 ${h2}`}>{t.one.title}</h2>
          {t.one.body.map((p) => (
            <p key={p} className={body}>{p}</p>
          ))}
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {t.one.senses.map((s, i) => (
              <li key={s.name} className="rounded-xl border border-brand-gold/20 p-5">
                <h3 className="flex items-baseline gap-2 text-lg font-heading font-bold text-brand-text">
                  <span className="text-brand-gold">{i + 1}.</span>
                  {s.name}
                </h3>
                <p className="mt-2 leading-relaxed text-brand-text-secondary">{s.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-s-2 border-brand-gold ps-5 text-lg leading-relaxed text-brand-text">{t.one.close}</p>
        </section>

        <section className="mt-16">
          <p className="text-sm font-semibold text-brand-gold">{t.two.label}</p>
          <h2 className={`mt-2 ${h2}`}>{t.two.title}</h2>
          <p className="mt-6 text-xl font-heading font-bold leading-snug text-brand-text">{t.two.lead}</p>
          <p className={body}>{t.two.fromTo}</p>
          <p className={body}>{t.two.body}</p>

          <div className="mt-8 rounded-xl border border-brand-gold/20 p-5">
            <h3 className="text-sm font-semibold text-brand-gold">{t.two.lineageTitle}</h3>
            <ol aria-label={t.two.lineageAria} className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
              {lineage.map((l, i) => (
                <li key={l.name} className="flex items-center gap-3">
                  <span>
                    <span className="font-semibold text-brand-text">{l.name}</span>
                    {l.nameEn ? (
                      <span className="text-sm text-brand-text-secondary"> (<bdi lang="en">{l.nameEn}</bdi>)</span>
                    ) : null}
                    {l.role ? <span className="block text-sm text-brand-text-secondary">{l.role}</span> : null}
                  </span>
                  {i < lineage.length - 1 ? <Chevron /> : null}
                </li>
              ))}
            </ol>
          </div>

          <p aria-hidden="true" className="mt-10 overflow-hidden text-center font-heading font-bold tracking-[0.3em] text-4xl md:text-6xl text-brand-gold/70 select-none">
            {t.two.sound}
          </p>

          <div className="mt-10 rounded-2xl border border-brand-gold/20 bg-brand-surface/30 p-6 md:p-10">
            <h3 className="text-xl font-heading font-bold text-brand-text">{t.two.whyTitle}</h3>
            {t.two.why.map((p) => (
              <p key={p} className={body}>{p}</p>
            ))}
            <p className={strong}>{t.two.whyClose}</p>
          </div>
        </section>

        <section className="mt-16">
          <h2 className={h2}>{t.room.title}</h2>
          {t.room.body.map((p) => (
            <p key={p} className={body}>{p}</p>
          ))}
          <p className={strong}><HeText>{t.room.where}</HeText></p>
        </section>

        <section className="mt-16 border-t border-white/10 pt-12 text-center">
          <p className="text-sm font-semibold text-brand-gold">{t.keynote.eyebrow}</p>
          <h2 className={`mt-3 ${h2}`}>{t.keynote.title}</h2>
          <p className={body}>{t.keynote.body}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="lg" href={heSite.bookingHref}>
              {t.keynote.bookCta}
            </Button>
            <Button variant="outline" size="lg" href={t.keynote.talkHref}>
              {t.keynote.talkCta}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
