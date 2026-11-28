import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import LogoWall from "@/components/ui/LogoWall";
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

// Agent-tagged URLs (?a=gilat) declare the untagged address as canonical.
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
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-16 md:pt-16 md:pb-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight text-brand-text">
              {h.hero.title}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-text-secondary max-w-xl">{h.hero.sub}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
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
        <section className="py-12 md:py-16">
          <div className="max-w-5xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-brand-text">{h.israelVideo.title}</h2>
            <p className="mt-3 text-lg text-brand-text-secondary">{h.israelVideo.caption}</p>
            <div className="mt-6">
              <HeVideoEmbed youtubeId={h.israelVideo.youtubeId} title={h.israelVideo.caption} />
            </div>
          </div>
        </section>
      ) : null}

      {/* Proof strip: logos only, so the strip runs left-to-right like the English one (its marquee assumes LTR). */}
      <section className="border-y border-brand-gold/20 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-xl md:text-2xl font-heading font-bold text-brand-text mb-8 text-center">{h.proof.title}</h2>
          <div dir="ltr">
            <LogoWall items={proofClients} variant="clients" />
          </div>
          {h.proof.israelLine ? (
            <p className="mt-8 text-center text-lg text-brand-text-secondary">
              <HeText>{h.proof.israelLine}</HeText>
            </p>
          ) : null}
        </div>
      </section>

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
