import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import PageIntro from "@/components/he/PageIntro";
import HeText from "@/components/he/HeText";
import { heStory as s } from "@/data/he/story";
import { heSite } from "@/data/he/site";
import { hebrewAlternates, hebrewOpenGraph } from "@/lib/he/canonical";

export const metadata: Metadata = {
  title: s.metaTitle,
  description: s.metaDescription,
  alternates: hebrewAlternates("/hasipur"),
  ...hebrewOpenGraph("/hasipur", { title: s.metaTitle, description: s.metaDescription }),
};

const h2 = "text-2xl md:text-3xl font-heading font-bold text-brand-text";
const h3 = "mt-8 text-xl font-heading font-bold text-brand-text";
const body = "mt-4 text-lg leading-relaxed text-brand-text-secondary";
const textLink = "text-lg font-semibold text-brand-gold underline underline-offset-4 hover:text-brand-text";
const caption = "mt-3 text-sm text-center text-brand-text-secondary";
const israel = s.stage.israel.filter((line) => line.trim() !== "");

export default function Page() {
  return (
    <div className="py-16 md:py-24">
      {/* Hero: the film poster, large, beside the title and the book paragraph
          (Yossi, 2026-11-29: the Jungle poster as a big hero as the page opens). */}
      <div className="max-w-5xl mx-auto px-6 grid gap-10 md:grid-cols-[1fr_minmax(0,22rem)] md:gap-14 items-start">
        <div>
          <PageIntro title={s.title} />
          {/* The journey: the call, the ordeal, the rescue. Stages never named. */}
          <section className="mt-12">
            <h2 className={h2}>{s.journey.callTitle}</h2>
            <p className={body}><HeText>{s.journey.call}</HeText></p>
          </section>
          <section className="mt-10">
            <h2 className={h2}>{s.journey.ordealTitle}</h2>
            <p className={body}><HeText>{s.journey.ordeal}</HeText></p>
            <p className="mt-4 text-lg leading-relaxed font-medium text-brand-text"><HeText>{s.journey.rescue}</HeText></p>
          </section>
          <section className="mt-10">
            <h2 className={h2}>{s.book.title}</h2>
            <div className="mt-6">
              <p className="text-lg leading-relaxed text-brand-text-secondary"><HeText>{s.book.body}</HeText></p>
              <p className={body}><HeText>{s.book.film}</HeText></p>
            </div>
          </section>
        </div>
        <figure className="order-first md:order-none mx-auto w-full max-w-xs md:max-w-none">
          <Image
            src="/images/books/jungle-book-usa.jpg"
            alt={s.book.imageAlt}
            width={646}
            height={956}
            priority
            sizes="(min-width: 768px) 22rem, 20rem"
            className="w-full h-auto rounded-xl"
          />
          {s.book.imageCaption ? (
            <figcaption className={caption}><HeText>{s.book.imageCaption}</HeText></figcaption>
          ) : null}
        </figure>
      </div>

      <div className="max-w-3xl mx-auto px-6">

      {/* The turn, in his own words (HE4 2019). */}
      <p className="mt-16 border-s-2 border-brand-gold ps-5 text-xl md:text-2xl font-heading font-bold leading-snug text-brand-text">
        <HeText>{s.journey.turn}</HeText>
      </p>

      <section className="mt-16">
        <h2 className={h2}>{s.chalalan.name}</h2>
        <p className={body}><HeText>{s.chalalan.body}</HeText></p>
        <p className={body}><HeText>{s.chalalan.built}</HeText></p>
        <Image
          src="/images/yossi/chalalan/chalalan-lake.jpg"
          alt={s.chalalan.imageAlt}
          width={1190}
          height={793}
          sizes="(min-width: 768px) 48rem, 100vw"
          className="mt-8 w-full h-auto rounded-xl"
        />
        <p className={body}><HeText>{s.chalalan.recognition}</HeText></p>
        <p className={body}><HeText>{s.chalalan.ambassador}</HeText></p>
        {s.chalalan.more ? (
          <p className="mt-6">
            <Link href={s.chalalan.moreHref} className={textLink}>{s.chalalan.more}</Link>
          </p>
        ) : null}
      </section>

      <section className="mt-16">
        <h2 className={h2}>{s.stage.title}</h2>
        <p className={body}><HeText>{s.stage.body}</HeText></p>
        <p className={body}><HeText>{s.stage.years}</HeText></p>
        <p className={body}><HeText>{s.stage.heart}</HeText></p>
        <p className={body}><HeText>{s.stage.scale}</HeText></p>
        <p className={body}><HeText>{s.stage.programmes}</HeText></p>
        <figure className="mt-8">
          <Image
            src="/images/stage/carousel-5.jpg"
            alt={s.stage.imageAlt}
            width={1920}
            height={1080}
            sizes="(min-width: 768px) 48rem, 100vw"
            className="w-full h-auto rounded-xl"
          />
          {s.stage.imageCaption ? (
            <figcaption className={caption}><HeText>{s.stage.imageCaption}</HeText></figcaption>
          ) : null}
        </figure>
        <p className={body}><HeText>{s.stage.workshop}</HeText></p>
        {/* The Israeli list sits above the community-talk offer. A row set to ""
            (held back) renders nothing; with no rows left, no heading either. */}
        {israel.length > 0 ? (
          <>
            <h3 className={h3}>{s.stage.israelTitle}</h3>
            <ul className="mt-4 list-disc ps-6 space-y-2 text-lg leading-relaxed text-brand-text-secondary">
              {israel.map((line) => (
                <li key={line}><HeText>{line}</HeText></li>
              ))}
            </ul>
          </>
        ) : null}
        {s.stage.give ? (
          <>
            <h3 className={h3}>{s.stage.giveTitle}</h3>
            <p className={body}><HeText>{s.stage.give}</HeText></p>
          </>
        ) : null}
        {s.stage.shalva ? <p className={body}><HeText>{s.stage.shalva}</HeText></p> : null}
      </section>

      <section className="mt-16">
        <h2 className={h2}>{s.ventures.title}</h2>
        <p className={body}><HeText>{s.ventures.siliconValley}</HeText></p>
        <p className="mt-4 text-lg leading-relaxed font-medium text-brand-text"><HeText>{s.ventures.honest}</HeText></p>
        <p className={body}><HeText>{s.ventures.cita}</HeText></p>
        <p className={body}><HeText>{s.ventures.album}</HeText></p>
        <p className={body}><HeText>{s.ventures.linoCambi}</HeText></p>
      </section>

      <section className="mt-16">
        <h2 className={h2}>{s.next.title}</h2>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {s.next.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={textLink}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-col sm:flex-row gap-4">
        <Button variant="gold" size="lg" href={heSite.bookingHref}>
          {s.cta.book}
        </Button>
        <Button variant="outline" size="lg" href={s.cta.talksHref}>
          {s.cta.talks}
        </Button>
      </div>
      </div>
    </div>
  );
}
