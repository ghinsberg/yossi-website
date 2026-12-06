import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import HeLogoWall from "@/components/he/HeLogoWall";
import HeText from "@/components/he/HeText";
import HeVideoEmbed from "@/components/he/HeVideoEmbed";
import { EndorsementFigure } from "@/components/he/EndorsementList";
import { heHome, heProofClientNames, heExtraClients } from "@/data/he/home";
import { heKeynotes } from "@/data/he/keynotes";
import { heFeaturedEndorsement, heEndorsementsPage } from "@/data/he/endorsements";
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
      {/* Hero. The photo stands alone until a Hebrew talk film exists (hero.footagePlaceholder is empty). */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-surface/40 to-brand-bg">
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-4 md:pt-16 md:pb-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight text-brand-text">
              {h.hero.title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-text-secondary max-w-xl">{h.hero.sub}</p>
            <div className="mt-10 md:mt-8 flex flex-col sm:flex-row gap-4">
              <Button variant="gold" size="lg" href={heSite.bookingHref}>
                {h.hero.primaryCta}
              </Button>
              <Button variant="outline" size="lg" href={h.hero.secondaryHref}>
                {h.hero.secondaryCta}
              </Button>
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black">
            <Image
              src="/images/stage/carousel-4.jpg"
              alt={h.hero.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* The talk from an Israeli stage (Calcalist's tourism conference, 2018). */}
      {h.israelVideo.youtubeId ? (
        <section className="pt-6 pb-12 md:pt-8 md:pb-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{h.israelVideo.title}</h2>
            <p className="mt-3 text-lg text-brand-text-secondary">{h.israelVideo.caption}</p>
            <div className="mt-6">
              <HeVideoEmbed youtubeId={h.israelVideo.youtubeId} title={h.israelVideo.caption} />
            </div>
          </div>
        </section>
      ) : null}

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
          <EndorsementFigure e={heFeaturedEndorsement} translatedNote={heEndorsementsPage.translatedNote} />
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

      {/* The film. The clip has no dialogue (checked), so it plays here; the poster is the on-set photo. */}
      <section className="bg-brand-surface/30 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <figure>
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-black">
              <video
                controls
                playsInline
                preload="none"
                poster="/images/yossi/daniel-and-yossi.jpg"
                aria-label={h.film.videoLabel}
                className="w-full h-full object-cover"
              >
                <source src="/videos/the-ants.mp4" type="video/mp4" />
              </video>
            </div>
            <figcaption className="mt-3 text-sm text-brand-text-secondary">{h.film.caption}</figcaption>
          </figure>
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold leading-snug text-brand-text">{h.film.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-text-secondary"><HeText>{h.film.body}</HeText></p>
            <p className="mt-4 text-lg leading-relaxed text-brand-text-secondary">{h.film.festival}</p>
            <div className="mt-8">
              <Button variant="outline" href={h.film.href}>
                {h.film.cta}
              </Button>
            </div>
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

      {/* English speaker reel, the same file the English home page plays. No poster: hero-2 is already the keynotes image above, and the first frame is Yossi on stage. */}
      <section className="bg-brand-surface/30 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-text">{h.reel.title}</h2>
          <p className="mt-4 text-lg text-brand-text-secondary">
            {h.reel.caption}
            {h.reel.duration ? <> {h.reel.duration}</> : null}
          </p>
          <div className="mt-8 rounded-2xl overflow-hidden aspect-video bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              aria-label={h.reel.videoLabel}
              className="w-full h-full object-cover"
            >
              <source src="/videos/speaker-reel.mp4" type="video/mp4" />
            </video>
          </div>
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
