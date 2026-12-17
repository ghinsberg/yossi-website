import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import HeLogoWall from "@/components/he/HeLogoWall";
import HeReelVideo from "@/components/he/HeReelVideo";
import HeText from "@/components/he/HeText";
import { heHome, heProofClientNames, heExtraClients } from "@/data/he/home";
import { heKeynotes } from "@/data/he/keynotes";
import { heRotatingEndorsements, heEndorsementsPage } from "@/data/he/endorsements";
import EndorsementRotator from "@/components/he/EndorsementRotator";
import RiverLine from "@/components/he/RiverLine";
import { heSite } from "@/data/he/site";
import { clients } from "@/data/clients";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";
import { homeAlternates } from "@/lib/seo";
import { readSiteEnv } from "@/lib/site";

// URLs with a query string declare the plain address as canonical.
const languages = homeAlternates(readSiteEnv());
export const metadata: Metadata = {
  description: heHome.metaDescription,
  // Page-level alternates replace the layout's, so the canonical is restated with the languages.
  alternates: languages ? { ...hebrewAlternates("/"), languages } : hebrewAlternates("/"),
  ...hebrewOpenGraph("/", { description: heHome.metaDescription }),
};

// The English client list, in the order the Hebrew data names them.
const proofClients = [...heProofClientNames.map((name) => clients.find((c) => c.name === name)!), ...heExtraClients];

export default function HeHome() {
  const h = heHome;
  return (
    <>
      {/* The Tuichi, before a word is said (owner, 2026-12-17). Anchored bottom-left so the photographer's watermark always shows. */}
      <section data-river-band className="relative w-full aspect-[16/10] sm:aspect-[2/1] md:aspect-[3/1] max-h-[60vh] overflow-hidden bg-black">
        <Image
          src="/images/adventure/tuichi-sunrise-timor-raz-2016.jpg"
          alt={h.river.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[left_bottom]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-brand-bg/70" />
        <p className="absolute bottom-3 end-auto start-6 md:start-10 text-xs md:text-sm tracking-[0.14em] text-white/80">{h.river.label}</p>
      </section>

      {/* Hero. The photo stands alone until a Hebrew talk film exists (hero.footagePlaceholder is empty). */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-surface/40 to-brand-bg">
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-12 md:pt-16 md:pb-11 grid md:grid-cols-2 gap-x-10 gap-y-8 md:gap-y-10">
          <div className="md:col-start-1 md:row-start-1 flex flex-col">
            <h1 className="text-[1.6rem] md:text-[2.1rem] lg:text-[2.6rem] font-heading font-extrabold leading-tight text-brand-text md:-mt-1">
              {h.hero.title}
            </h1>
            {h.hero.lead ? (
              <p data-hero-text className="mt-5 text-lg md:text-[clamp(0.8rem,calc(2.68vw_-_7.4px),1.2rem)] leading-relaxed text-brand-text-secondary">{h.hero.lead}</p>
            ) : null}
            {/* Who he is sits in the hero, under the lead, in the same size. On wide screens it drops so its last line sits on the last caption line beside it (owner, 2026-12-09). */}
            <p data-hero-text className="mt-4 md:mt-auto md:pt-4 md:relative md:top-[calc(0.4375em_-_4.75px)] text-lg md:text-[clamp(0.8rem,calc(2.68vw_-_7.4px),1.2rem)] leading-relaxed text-brand-text-secondary">{h.hero.sub}</p>
          </div>
          {/* The two calls to action: under the text on a phone; on wide screens one centred under each column (owner, 2026-12-09). */}
          <div className="md:row-start-2 md:col-span-2 flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-10 md:mt-8">
            <div data-hero-cta className="flex flex-col md:flex-row md:justify-center">
              <Button variant="gold" size="lg" href={heSite.bookingHref}>
                {h.hero.primaryCta}
              </Button>
            </div>
            <div data-hero-cta className="flex flex-col md:flex-row md:justify-center">
              <Button variant="outline" size="lg" href={h.hero.secondaryHref}>
                {h.hero.secondaryCta}
              </Button>
            </div>
          </div>
          {/* The film in the window (owner, 2026-12-06): the clip has no dialogue; the cover is the on-set photo with Daniel Radcliffe. */}
          <figure className="md:col-start-2 md:row-start-1">
            <div className="rounded-2xl overflow-hidden aspect-video bg-black">
              <video
                controls
                playsInline
                preload="none"
                poster="/images/yossi/daniel-and-yossi.jpg"
                aria-label={h.film.videoLabel}
                className="w-full h-full object-cover object-[center_25%]"
              >
                <source src="/videos/the-ants.mp4" type="video/mp4" />
              </video>
            </div>
            <figcaption className="mt-4">
              <p className="text-lg font-semibold text-brand-text">{h.film.title}</p>
              <p className="mt-1 text-brand-text-secondary"><HeText>{h.film.body}</HeText></p>
              <p data-hero-caption className="mt-1 text-sm text-brand-text-secondary">{h.film.caption}</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* On stage: the international speaker reel, until his Hebrew stage film replaces it (owner, 2026-12-07). The film above is a different story. */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text mb-6">{h.reel.title}</h2>
          <figure>
            <HeReelVideo src="/videos/speaker-reel.mp4" poster="/images/stage/carousel_bkk_for_website.jpg" label={h.reel.videoLabel} />
            <figcaption className="mt-3 text-brand-text-secondary">
              {h.reel.caption}
              {h.reel.duration ? <> {h.reel.duration}</> : null}
            </figcaption>
          </figure>
        </div>
      </section>

      <RiverLine className="pb-10 md:pb-14" />

      {/* Proof: client logos on one light band (26 organisations, in colour). */}
      <section className="bg-brand-light-bg py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-brand-bg mb-8 md:mb-10 text-center">{h.proof.title}</h2>
          <HeLogoWall items={proofClients} />
          {h.proof.israelLine ? (
            <p className="mt-8 text-center text-lg text-brand-bg">
              <HeText>{h.proof.israelLine}</HeText>
            </p>
          ) : null}
        </div>
      </section>

      {/* Stature: one quiet fact per line (owner's tone, 2026-11-30). */}
      {h.stature.lines.some((l) => l.trim() !== "") ? (
      <section className="py-14 md:py-20 border-b border-white/10">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{h.stature.title}</h2>
          <ul className="mt-6 grid gap-3 text-lg text-brand-text-secondary">
            {h.stature.lines.filter((l) => l.trim() !== "").map((l) => (
              <li key={l} className="border-s-2 border-brand-gold/40 ps-4">
                <HeText>{l}</HeText>
              </li>
            ))}
          </ul>
        </div>
      </section>
      ) : null}

      {/* Featured endorsement */}
      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text mb-6">{h.endorsement.title}</h2>
          {/* One box: the Jeunesse endorsement is seen first, then every other endorsement takes its turn in its place (owner, 2026-12-10). */}
          <EndorsementRotator
            items={heRotatingEndorsements}
            translatedNote={heEndorsementsPage.translatedNote}
            label={heEndorsementsPage.rotationLabel}
            nextLabel={heEndorsementsPage.rotationNext}
            prevLabel={heEndorsementsPage.rotationPrev}
          />
          <div className="mt-6">
            <Button variant="outline" href={h.endorsement.href}>
              {h.endorsement.cta}
            </Button>
          </div>
        </div>
      </section>

      {/* Keynotes teaser */}
      <section className="bg-brand-surface/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text">{h.keynotes.title}</h2>
            <p className="mt-6 text-lg text-brand-text-secondary">{h.keynotes.body}</p>
            <ul className="mt-6 grid gap-3">
              {heKeynotes.map((k) => (
                <li key={k.slug} className="border-s-2 border-brand-gold ps-4">
                  <h3 className="text-xl font-heading font-bold text-brand-text">
                    <bdi>{k.title}</bdi>
                  </h3>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="outline" href={h.keynotes.href}>
                {h.keynotes.cta}
              </Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden">
            <Image
              src="/images/stage/hero-2.jpg"
              alt={h.keynotes.imageAlt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What came after */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text">{h.after.title}</h2>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-brand-text-secondary">{h.after.body}</p>
          <div className="mt-8">
            <Button variant="outline" href={h.after.href}>
              {h.after.cta}
            </Button>
          </div>
          {h.after.links.length > 0 ? (
            <div className="mt-10">
              <h3 className="text-lg font-heading font-bold text-brand-text">{h.after.linksTitle}</h3>
              <ul className="mt-3 grid gap-2">
                {h.after.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-lg text-brand-gold underline underline-offset-4 hover:text-brand-text">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* Booking call */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text">{h.booking.title}</h2>
          <p className="mt-4 text-lg text-brand-text-secondary">{h.booking.body}</p>
          <div className="mt-8">
            <Button variant="gold" size="lg" href={heSite.bookingHref}>
              {h.booking.cta}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
