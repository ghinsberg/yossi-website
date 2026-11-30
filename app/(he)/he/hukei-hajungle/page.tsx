import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import HeText from "@/components/he/HeText";
import HeLawsList from "@/components/he/HeLawsList";
import { heLaws, heLawsPage as p } from "@/data/he/laws";
import { heSite } from "@/data/he/site";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: hebrewAlternates("/hukei-hajungle"),
  ...hebrewOpenGraph("/hukei-hajungle", { title: p.metaTitle, description: p.metaDescription }),
};

// The nine laws from the English /laws page, one fixed passage each. The share
// menu of the English page is not carried over (it builds English share text).
export default function Page() {
  return (
    <div className="py-16 md:py-24">
      <header className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-sm font-semibold text-brand-gold">{p.eyebrow}</p>
        <h1 className="mt-4 text-4xl md:text-6xl font-heading font-extrabold leading-tight text-brand-text">{p.title}</h1>
        <p className="mt-6 text-lg md:text-xl leading-relaxed text-brand-text-secondary">{p.intro}</p>
        <p className="mt-6 text-sm text-brand-text-secondary">{p.hint}</p>
      </header>

      <div className="max-w-4xl mx-auto px-6 mt-12 md:mt-16">
        <HeLawsList
          laws={heLaws}
          labels={{
            musicLabel: p.musicLabel,
            playLabel: p.playLabel,
            pauseLabel: p.pauseLabel,
            videoTitle: p.videoTitle,
            videoCaption: p.videoCaption,
          }}
        />
        {p.book ? (
          <p className="mt-12 text-lg leading-relaxed text-brand-text-secondary">
            <HeText>{p.book}</HeText>
          </p>
        ) : null}
      </div>

      <section className="max-w-2xl mx-auto px-6 mt-16 md:mt-24 text-center">
        <p className="text-sm font-semibold text-brand-gold">{p.closing.eyebrow}</p>
        <h2 className="mt-4 text-3xl md:text-4xl font-heading font-bold leading-snug text-brand-text">{p.closing.title}</h2>
        <p className="mt-4 text-lg text-brand-text-secondary">{p.closing.body}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="gold" size="lg" href={heSite.bookingHref}>
            {p.closing.cta}
          </Button>
          <Button variant="outline" size="lg" href={p.closing.talksHref}>
            {p.closing.talksCta}
          </Button>
        </div>
      </section>
    </div>
  );
}
